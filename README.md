# Angular linkedSignal auth route demo

This experiment shows how a route-scoped injection token can expose a non-null `Signal<User>` while an asynchronous redirect is pending. `linkedSignal` retains the last valid user after the authentication source becomes `null`.

- Angular: 22.0.3
- Standalone application, CSS, no SSR, no tests
- Local in-memory auth simulation; no private API or secrets

## Observe the behavior

1. Use **Set customer**, **Set admin**, and **Set null** to control the auth signal explicitly.
2. Open **Profile** with either authenticated user, then select **Set null**.
3. For 1.5 seconds, `Auth.user` is `null`, while the route token still contains the last valid `User` and the profile renders safely.
4. Set a user again during the delay to cancel the redirect, or wait to return to the session page.

The unsafe alternative is only a TypeScript cast: `auth.user.asReadonly() as Signal<User>`. It still returns `null` at runtime during the redirect.

## Run

```bash
pnpm install
pnpm start
pnpm build
```

Angular APIs: [linkedSignal](https://angular.dev/guide/signals/linked-signal), [route providers](https://angular.dev/api/router/Route#providers).

StackBlitz: https://stackblitz.com/github/RomainDood/demo-auth-linked-signal
