import axios from 'axios'
import type { AxiosError, AxiosRequestConfig, AxiosInstance } from 'axios'
import type { ZodType, ZodTypeDef } from 'zod'
import { i18n } from '@/shared/config/i18n'

/** Forme unique d'erreur dans toute l'application. */
export class AppError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly fieldErrors?: Record<string, string>,
  ) {
    super(message)
    this.name = 'AppError'
  }
}

type UnauthorizedHandler = (context: { returnTo: string }) => void

let onUnauthorized: UnauthorizedHandler = ({ returnTo }) => {
  window.location.assign(`/auth/login?returnTo=${encodeURIComponent(returnTo)}`)
}

/** Permet au routeur de rediriger sans rechargement complet. */
export function setOnUnauthorized(handler: UnauthorizedHandler): void {
  onUnauthorized = handler
}

/**
 * Pont vers la session. FSD : la couche `shared` ne connaît pas l'entité
 * `session` — c'est la session qui se branche ici au démarrage (voir
 * entities/session/model/connectHttp). Par défaut, aucune session : le client
 * fonctionne, sans jeton ni rafraîchissement, ce qui le rend testable seul.
 */
export interface SessionBridge {
  /** Jeton courant à joindre en Bearer, ou null. */
  getToken: () => string | null
  /** Tente un rafraîchissement ; renvoie true si un nouveau jeton a été obtenu. */
  refresh: () => Promise<boolean>
  /** Termine la session (déconnexion). */
  clearSession: () => void
}

let session: SessionBridge = {
  getToken: () => null,
  refresh: async () => false,
  clearSession: () => {},
}

export function configureHttpSession(bridge: SessionBridge): void {
  session = bridge
}

interface RetriableConfig extends AxiosRequestConfig {
  _retried?: boolean
}

const client: AxiosInstance = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
})

client.interceptors.request.use((config) => {
  const token = session.getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

interface ErrorBody {
  message?: string
  code?: string
  fieldErrors?: Record<string, string>
}

function toAppError(error: AxiosError<ErrorBody>): AppError {
  if (!error.response) {
    return new AppError(0, 'NETWORK', i18n.t('error.network'))
  }
  const { status, data } = error.response
  return new AppError(
    status,
    data?.code ?? `HTTP_${status}`,
    data?.message ?? i18n.t('error.generic'),
    data?.fieldErrors,
  )
}

client.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ErrorBody>) => {
    const config = error.config as RetriableConfig | undefined
    const isRefreshCall = config?.url?.includes('/auth/refresh') ?? false

    if (error.response?.status === 401 && config && !config._retried && !isRefreshCall) {
      config._retried = true
      if (await session.refresh()) return client(config)

      // Le rafraîchissement a échoué : on sort proprement en mémorisant la page.
      if (session.getToken()) {
        session.clearSession()
        onUnauthorized({ returnTo: window.location.pathname })
      }
    }
    throw toAppError(error)
  },
)

async function request<T>(config: AxiosRequestConfig, schema?: ZodType<T, ZodTypeDef, unknown>): Promise<T> {
  const reqConfig = { ...config }
  if (reqConfig.data instanceof FormData) {
    // Deleting the key here is not enough: this instance's defaults set
    // Content-Type: application/json, and axios re-merges that default back
    // in for any per-request headers object that doesn't explicitly name the
    // key. Axios's default transformRequest then sees a JSON content-type on
    // a FormData body and JSON-stringifies it (dropping the file entirely),
    // which silently turned every multipart upload into `{"file":{}}`.
    // Explicitly overriding with `undefined` is what actually suppresses the
    // merged-in default, so the browser can set its own multipart boundary.
    reqConfig.headers = {
      ...(reqConfig.headers as Record<string, string | undefined> | undefined),
      'Content-Type': undefined,
    }
  }
  const { data } = await client.request<unknown>(reqConfig)
  if (!schema) return data as T
  const parsed = schema.safeParse(data)
  if (!parsed.success) {
    throw new AppError(
      200,
      'SCHEMA_MISMATCH',
      i18n.t('error.schemaMismatch', { url: config.url ?? (i18n.language.startsWith('fr') ? 'la requête' : 'the request') }),
    )
  }
  return parsed.data
}

export const get = <T>(url: string, config?: AxiosRequestConfig, schema?: ZodType<T, ZodTypeDef, unknown>) =>
  request<T>({ ...config, url, method: 'GET' }, schema)

export const post = <T>(url: string, data?: unknown, schema?: ZodType<T, ZodTypeDef, unknown>, config?: AxiosRequestConfig) =>
  request<T>({ ...config, url, method: 'POST', data }, schema)

export const put = <T>(url: string, data?: unknown, schema?: ZodType<T, ZodTypeDef, unknown>, config?: AxiosRequestConfig) =>
  request<T>({ ...config, url, method: 'PUT', data }, schema)

export const patch = <T>(url: string, data?: unknown, schema?: ZodType<T, ZodTypeDef, unknown>, config?: AxiosRequestConfig) =>
  request<T>({ ...config, url, method: 'PATCH', data }, schema)

export const del = <T>(url: string, config?: AxiosRequestConfig, schema?: ZodType<T, ZodTypeDef, unknown>) =>
  request<T>({ ...config, url, method: 'DELETE' }, schema)
