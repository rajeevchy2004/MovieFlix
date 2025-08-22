import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'movies', loadComponent: () => import('./pages/movies/movies').then(m => m.Movies) },
  { path: 'tv-shows', loadComponent: () => import('./pages/tv-shows/tv-shows').then(m => m.TvShows) },
  { path: 'trending', loadComponent: () => import('./pages/trending/trending').then(m => m.Trending) },
  { path: 'genres', loadComponent: () => import('./pages/genres/genres').then(m => m.GenresComponent) },
  { path: 'login', loadComponent: () => import('./pages/auth/login').then(m => m.Login) },
  { path: 'signup', loadComponent: () => import('./pages/auth/signup').then(m => m.Signup) },
  { path: '**', redirectTo: '' }
];
