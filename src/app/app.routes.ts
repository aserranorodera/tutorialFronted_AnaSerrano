import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: '/games', pathMatch: 'full'},
    { path: 'categories', loadComponent: () => import('./category/category-list/category-list').then(m => m.CategoryListComponent)},
    { path: 'authors', loadComponent: () => import('./author/author-list/author-list').then(m => m.AuthorListComponent)},
    { path: 'games', loadComponent: () => import('./game/game-list/game-list').then(m => m.GameListComponent)},
    { path: 'clients', loadComponent: () => import('./clients/clients-list/clients-list').then(m => m.ClientsListComponent)},
    { path: 'loans', loadComponent: () => import('./loan/loan-list/loan-list').then(m => m.LoanListComponent)},
];