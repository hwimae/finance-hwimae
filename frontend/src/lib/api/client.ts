const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

class APIError extends Error {
  constructor(
    public status: number,
    public message: string,
    public errorCode?: string
  ) {
    super(message)
    this.name = 'APIError'
  }
}

class APIClient {
  private baseURL: string

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL.replace(/\/$/, '')
  }

  private getHeaders(token?: string, contentType: string = 'application/json'): HeadersInit {
    const headers: HeadersInit = {}

    if (contentType) {
      headers['Content-Type'] = contentType
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    return headers
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (response.status === 204) {
      return undefined as T
    }

    const payload = await response.json().catch(() => null)

    if (!response.ok) {
      const issues = Array.isArray(payload?.issues)
        ? payload.issues.map((issue: { message?: string }) => issue.message).filter(Boolean).join(', ')
        : ''

      const errorMessage = payload?.message || issues || 'Đã xảy ra lỗi khi gọi API'

      throw new APIError(response.status, errorMessage, payload?.errorCode)
    }

    return payload as T
  }

  async get<T>(endpoint: string, token?: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'GET',
      headers: this.getHeaders(token),
      ...options,
      cache: options?.cache || 'no-store',
    })

    return this.handleResponse<T>(response)
  }

  async post<T>(endpoint: string, data: unknown, token?: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: this.getHeaders(token),
      body: JSON.stringify(data),
      ...options,
      cache: options?.cache || 'no-store',
    })

    return this.handleResponse<T>(response)
  }

  async put<T>(endpoint: string, data: unknown, token?: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'PUT',
      headers: this.getHeaders(token),
      body: JSON.stringify(data),
      ...options,
      cache: options?.cache || 'no-store',
    })

    return this.handleResponse<T>(response)
  }

  async delete<T>(endpoint: string, token?: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'DELETE',
      headers: this.getHeaders(token),
      ...options,
      cache: options?.cache || 'no-store',
    })

    return this.handleResponse<T>(response)
  }
}

export const apiClient = new APIClient()
export { APIError }
