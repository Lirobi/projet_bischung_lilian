import { ChangeDetectionStrategy, Component, Injectable, inject, signal } from '@angular/core';

const DURATION_MS = 2500;

/** Notification brève en bas de l'écran. Un nouveau message remplace le précédent. */
@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly message = signal<string | null>(null);
  private timer?: ReturnType<typeof setTimeout>;

  show(message: string): void {
    clearTimeout(this.timer);
    this.message.set(message);
    this.timer = setTimeout(() => this.message.set(null), DURATION_MS);
  }
}

@Component({
  selector: 'app-toast',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="zone" role="status">
      @if (toast.message(); as message) {
        <p>{{ message }}</p>
      }
    </div>
  `,
  styles: `
    .zone {
      position: fixed;
      inset: auto 0 1.5rem;
      z-index: 20;
      display: flex;
      justify-content: center;
      padding: 0 1rem;
      pointer-events: none;
    }
    p {
      margin: 0;
      padding: 0.6rem 1rem;
      border-radius: var(--radius-md);
      background: var(--foreground);
      color: var(--accent-contrast);
      box-shadow: var(--shadow-lift);
      font-size: 0.875rem;
      animation: fade-in 0.2s ease-out;
    }
    @keyframes fade-in {
      from {
        opacity: 0;
      }
    }
  `,
})
export class Toast {
  protected readonly toast = inject(ToastService);
}
