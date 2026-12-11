import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize, retry, tap, throwError, timer } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiStatusService, isUnreachable } from '../services/api-status.service';

/** After this long without an answer the "server is waking up" banner appears. */
const SLOW_AFTER_MS = 3500;
/** GETs are retried while the server boots: 3s, 6s, 9s, 12s, 15s, 15s, 15s ≈ 75s in total. */
const MAX_RETRIES = 7;

export const apiStatusInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(environment.apiUrl)) {
    return next(req);
  }

  const apiStatus = inject(ApiStatusService);
  const slowTimer = setTimeout(() => apiStatus.markSlow(), SLOW_AFTER_MS);

  // Only idempotent requests are retried automatically; a POST (checkout, register…)
  // must never be sent twice.
  const retryable = req.method === 'GET';

  return next(req).pipe(
    retry({
      count: retryable ? MAX_RETRIES : 0,
      delay: (error: unknown, attempt: number) => {
        if (error instanceof HttpErrorResponse && isUnreachable(error.status)) {
          apiStatus.markSlow();
          return timer(Math.min(attempt * 3000, 15000));
        }
        return throwError(() => error);
      }
    }),
    tap({
      next: event => {
        if (event instanceof HttpResponse) apiStatus.markReachable();
      },
      error: (error: unknown) => {
        if (error instanceof HttpErrorResponse && isUnreachable(error.status)) {
          apiStatus.markUnreachable();
        } else {
          // 4xx / 500 — the server answered, so it is reachable.
          apiStatus.markReachable();
        }
      }
    }),
    finalize(() => {
      clearTimeout(slowTimer);
    })
  );
};
