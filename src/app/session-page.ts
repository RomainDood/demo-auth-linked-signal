import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from './auth';

@Component({
  imports: [RouterLink],
  template: `
    <main class="shell">
      <p class="eyebrow">Angular signal experiment</p>
      <h1>Route-scoped, non-null user</h1>
      <p>The demo starts authenticated. Open the profile, then log out. Navigation waits 1.5 seconds: the profile remains renderable because its route token keeps the last valid <code>User</code> with <code>linkedSignal</code>.</p>
      <a class="button navigation" routerLink="/profile">Open profile page →</a>
      <section class="card">
        <strong>Session: {{ auth.isAuthenticated() ? 'authenticated' : 'anonymous' }}</strong>
        <div class="actions">
          <button (click)="auth.setCustomer()">Set customer</button>
          <button (click)="auth.setAdmin()">Set admin</button>
          <button class="secondary" (click)="auth.setAnonymous()">Set null</button>
        </div>
      </section>
    </main>
  `,
})
export class SessionPage {
  protected readonly auth = inject(Auth);
}
