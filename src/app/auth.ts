import { computed, effect, inject, InjectionToken, linkedSignal, signal, Signal } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';

export interface User {
  id: number;
  email: string;
  role: 'CUSTOMER' | 'PIZZERIA_ADMIN';
}

export class Auth {
  readonly user = signal<User | null>({ id: 1, email: 'admin@pizzeria.test', role: 'PIZZERIA_ADMIN' });
  readonly isAuthenticated = computed(() => this.user() !== null);
  readonly isCustomer = computed(() => this.user()?.role === 'CUSTOMER');
  readonly isAdmin = computed(() => this.user()?.role === 'PIZZERIA_ADMIN');

  login(): void {
    this.user.set({ id: 1, email: 'admin@pizzeria.test', role: 'PIZZERIA_ADMIN' });
  }

  logout(): void {
    this.user.set(null);
  }
}

export const authGuard: CanMatchFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);
  return auth.isAuthenticated() || router.createUrlTree(['/']);
};

export const LoggedInUserToken = new InjectionToken<Signal<User>>('Utilisateur connecté');

export function loggedInUserFactory(): Signal<User> {
    const auth = inject(Auth);
    const router = inject(Router);
    const loggedInUser = linkedSignal<User | null, User>({
      source: auth.user,
      computation: (user, previous) => {
        if (user) return user;
        if (previous) return previous.value;
        throw new Error('The auth guard must establish an initial user.');
      },
    });

    effect(() => {
      if (!auth.user()) window.setTimeout(() => void router.navigateByUrl('/'), 1500);
    });
  return loggedInUser;
}
