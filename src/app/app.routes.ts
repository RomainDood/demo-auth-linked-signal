import { Routes } from '@angular/router';
import { authGuard, loggedInUserFactory, LoggedInUserToken } from './auth';
import { ProfilePage } from './profile-page';
import { SessionPage } from './session-page';

export const routes: Routes = [
  { path: '', component: SessionPage },
  {
    path: 'profile',
    canMatch: [authGuard],
    providers: [{ provide: LoggedInUserToken, useFactory: loggedInUserFactory }],
    component: ProfilePage,
    title: 'My Profile',
  },
  { path: '**', redirectTo: '' },
];
