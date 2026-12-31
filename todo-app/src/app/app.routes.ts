import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';

export const routes: Routes = [
  // An empty path matches the app's base URL, so login is the default page.
  { path: '', component: Login },
  { path: 'home', component: Home }
];
