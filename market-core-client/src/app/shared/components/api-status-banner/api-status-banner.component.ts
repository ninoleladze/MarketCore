import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ApiStatusService } from '../../../core/services/api-status.service';

@Component({
  selector: 'app-api-status-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @switch (apiStatus.status()) {
      @case ('waking') {
        <div class="banner banner-waking" role="status" aria-live="polite">
          <span class="dot-spinner" aria-hidden="true"></span>
          <span>
            <strong>Waking up the server…</strong>
            The API runs on free hosting and sleeps when idle — the first load can take up to a minute.
          </span>
        </div>
      }
      @case ('offline') {
        <div class="banner banner-offline" role="alert">
          <span aria-hidden="true">⚠</span>
          <span>
            <strong>Can't reach the server.</strong>
            Products and your account will appear as soon as it's back.
          </span>
          <button type="button" class="banner-btn" (click)="reload()">Retry</button>
        </div>
      }
    }
  `,
  styles: [`
    .banner {
      position: fixed;
      left: 50%;
      bottom: 1.25rem;
      transform: translateX(-50%);
      z-index: 9000;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      max-width: min(680px, calc(100vw - 2rem));
      padding: 0.8rem 1.1rem;
      border-radius: var(--radius);
      font-size: 0.875rem;
      line-height: 1.45;
      color: var(--color-text);
      background: var(--navy-800);
      box-shadow: var(--shadow);
      animation: slide-up 0.3s ease;
    }
    .banner strong { margin-right: 0.25rem; }
    .banner-waking  { border: 1px solid var(--color-border-red); }
    .banner-offline { border: 1px solid rgba(239, 83, 80, 0.45); }
    .banner-btn {
      flex-shrink: 0;
      padding: 0.4rem 0.95rem;
      border: none;
      border-radius: 999px;
      font-weight: 600;
      color: #fff;
      background: linear-gradient(135deg, var(--orange-700), var(--orange-500));
      cursor: pointer;
    }
    .dot-spinner {
      flex-shrink: 0;
      width: 16px;
      height: 16px;
      border: 2px solid var(--color-border);
      border-top-color: var(--color-primary);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes slide-up {
      from { opacity: 0; transform: translate(-50%, 12px); }
      to   { opacity: 1; transform: translate(-50%, 0); }
    }
  `]
})
export class ApiStatusBannerComponent {
  readonly apiStatus = inject(ApiStatusService);

  reload(): void {
    window.location.reload();
  }
}
