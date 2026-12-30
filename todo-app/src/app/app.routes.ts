import { Routes } from '@angular/router';
import { Login } from './login/login';

export const routes: Routes = [
  // An empty path matches the app's base URL, so login is the default page.
  { path: '', component: Login },
];
