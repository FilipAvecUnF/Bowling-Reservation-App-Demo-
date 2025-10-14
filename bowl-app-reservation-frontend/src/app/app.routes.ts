import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page-component/home-page-component';
import { AdminPageComponent } from './pages/admin-page-component/admin-page-component';
import { LanesPageComponent } from './pages/lanes-page-component/lanes-page-component';
import { ReservationsPageComponent } from './pages/reservations-page-component/reservations-page-component';
import { LoginPageComponent } from './pages/login-page-component/login-page-component';

export const routes: Routes = [
    {
        path: '',
        component: HomePageComponent,
    },
    {
        path: 'home',
        component: HomePageComponent,
    },
    //add guard
    {
        path: 'admin',
        component: AdminPageComponent,
    },
    {
        path: 'lanes',
        component: LanesPageComponent,
    },
    //add guard
    {
        path: 'reservations',
        component: ReservationsPageComponent,
    },
    {
        path: 'login',
        component: LoginPageComponent,
    },
];
