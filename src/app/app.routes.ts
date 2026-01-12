import {Routes} from '@angular/router';

export const routes: Routes = [

    {
        path: "",
        loadComponent: () => import("./layouts/auth-layout/auth-layout").then(c => c.AuthLayout),
        children: [
            {
                path: '',
                loadComponent: () => import('./features/auth/login/login').then(c => c.Login)
            },

            {
                path: 'register',
                loadComponent: () => import('./features/auth/register/register').then(c => c.Register)
            }
        ]
    },

    {
        path: "panel",
        loadComponent: () => import("./features/panel-control/panel-control").then(c => c.PanelControl),
    },

    {
        path: "productos",
        loadComponent: () => import("./features/auth/home/home").then(c => c.Home)
    }

];
