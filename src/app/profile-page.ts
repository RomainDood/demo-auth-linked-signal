import { Component, inject, signal } from '@angular/core';
import { Auth, LoggedInUserToken } from './auth';

@Component({
  template: `
    <main class="shell">
      <p class="eyebrow">Protected profile route</p>
      <h1>{{ user().email }}</h1>
      <section class="card">
        <div><span>Role</span><strong>{{ user().role }}</strong></div>
        <div><span>Auth source</span><strong>{{ auth.user() ? 'User' : 'null' }}</strong></div>
        <div><span>Route token</span><strong>{{ user().email }}</strong></div>
      </section>
      @if (isLoggingOut()) {
        <p class="notice">Auth.user is now null. Redirecting in 1.5 seconds…</p>
      } @else {
        <button (click)="logout()">Log out and observe</button>
      }
      <details>
        <summary>What would fail?</summary>
        <p>Casting <code>auth.user.asReadonly() as Signal&lt;User&gt;</code> only changes the TypeScript type. During this delay, calling it still returns null and the template would crash when reading <code>email</code>.</p>
      </details>
    </main>
  `,
})
export class ProfilePage {
  protected readonly auth = inject(Auth);
  protected readonly user = inject(LoggedInUserToken);
  protected readonly isLoggingOut = signal(false);

  protected logout(): void {
    this.isLoggingOut.set(true);
    this.auth.logout();
  }
}
