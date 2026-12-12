import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

/** Shown in place of a list when it could not be loaded, so the page is never silently empty. */
@Component({
  selector: 'app-error-state',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="error-state" role="alert">
      <div class="error-icon" aria-hidden="true">⚠</div>
      <h3>{{ title() }}</h3>
      <p>{{ message() }}</p>
      <button type="button" class="retry-btn" (click)="retry.emit()">Try again</button>
    </div>
  `,
  styles: [`
    .error-state {
      text-align: center;
      padding: 4.5rem 2rem;
      color: var(--color-text-muted);
    }
    .error-icon { font-size: 2.75rem; margin-bottom: 0.75rem; color: var(--color-primary); opacity: 0.8; }
    h3 { margin: 0 0 0.5rem; color: var(--color-text); font-size: 1.2rem; }
    p  { margin: 0 auto 1.5rem; max-width: 420px; font-size: 0.9rem; }
    .retry-btn {
      padding: 0.65rem 1.5rem;
      border: none;
      border-radius: 999px;
      font-weight: 600;
      color: #fff;
      background: linear-gradient(135deg, var(--orange-700), var(--orange-500));
      box-shadow: var(--shadow-red);
      cursor: pointer;
    }
  `]
})
export class ErrorStateComponent {
  readonly title   = input('Couldn’t load this');
  readonly message = input('The server didn’t respond. It may be waking up — give it a moment and try again.');
  readonly retry   = output<void>();
}
