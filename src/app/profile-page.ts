import { Component, inject } from '@angular/core';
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
      <div class="actions">
        <button (click)="setCustomer()">Set customer</button>
        <button (click)="setAdmin()">Set admin</button>
        <button class="secondary" (click)="setAnonymous()">Set null</button>
      </div>
      @if (!auth.user()) {
        <p class="notice">Auth.user is now null. The route token retains {{ user().email }}. Redirecting in 1.5 seconds… Set a user before then to cancel the redirect.</p>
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
  protected setCustomer(): void {
    this.auth.setCustomer();
  }

  protected setAdmin(): void {
    this.auth.setAdmin();
  }

  protected setAnonymous(): void {
    this.auth.setAnonymous();
  }
}
