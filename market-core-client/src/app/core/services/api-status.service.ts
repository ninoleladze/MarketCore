import { Injectable, signal } from '@angular/core';

/**
 * Tracks whether the backend is reachable.
 *
 * The API runs on a free hosting plan that sleeps when idle, so the first request
 * after a quiet period can take up to a minute. Instead of showing an empty page,
 * the UI shows a "waking up" banner while requests are slow or being retried, and
 * an "offline" banner with a Retry button if the API never answers.
 */
export type ApiStatus = 'ok' | 'waking' | 'offline';

@Injectable({ providedIn: 'root' })
export class ApiStatusService {
  private readonly _status = signal<ApiStatus>('ok');
  readonly status = this._status.asReadonly();

  markSlow(): void {
    if (this._status() !== 'offline') this._status.set('waking');
  }

  markReachable(): void {
    this._status.set('ok');
  }

  markUnreachable(): void {
    this._status.set('offline');
  }
}

/** HTTP statuses that mean "the server is not there (yet)", not "your request was wrong". */
export function isUnreachable(status: number): boolean {
  return status === 0 || status === 502 || status === 503 || status === 504;
}
