import type { APIRequestContext, APIResponse } from '@playwright/test';
import { Logger, redactSensitive } from '../utils/logger.js';

export interface RequestOptions {
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>;
  data?: unknown;
}

export class BaseApiClient {
  protected readonly logger: Logger;
  protected authToken?: string;

  constructor(
    protected readonly request: APIRequestContext,
    protected readonly baseUrl: string,
    clientName = 'BaseApiClient'
  ) {
    this.logger = new Logger(clientName);
  }

  setAuthToken(token: string | undefined): void {
    this.authToken = token;
  }

  private buildHeaders(custom?: Record<string, string>): Record<string, string> {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      ...custom,
    };
    if (this.authToken && !headers['Authorization']) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }
    return headers;
  }

  private resolveUrl(path: string): string {
    if (path.startsWith('http://') || path.startsWith('https://')) {
      return path;
    }
    const normalizedBase = this.baseUrl.replace(/\/+$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    if (normalizedBase.endsWith('/api/v1') && normalizedPath.startsWith('/api/v1/')) {
      return `${normalizedBase}${normalizedPath.slice('/api/v1'.length)}`;
    }
    return `${normalizedBase}${normalizedPath}`;
  }

  async get(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.send('GET', path, options);
  }

  async post(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.send('POST', path, options);
  }

  async put(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.send('PUT', path, options);
  }

  async patch(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.send('PATCH', path, options);
  }

  async delete(path: string, options: RequestOptions = {}): Promise<APIResponse> {
    return this.send('DELETE', path, options);
  }

  private async send(
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
    path: string,
    options: RequestOptions
  ): Promise<APIResponse> {
    const url = this.resolveUrl(path);
    const headers = this.buildHeaders(options.headers);
    this.logger.info(`${method} ${url}`, {
      params: options.params,
      body: redactSensitive(options.data),
    });

    const response = await this.request.fetch(url, {
      method,
      headers,
      params: options.params,
      data: options.data,
    });

    this.logger.info(`Response ${response.status()} ${method} ${url}`);
    return response;
  }
}
