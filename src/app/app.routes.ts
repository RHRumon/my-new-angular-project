import { Routes } from '@angular/router';
import { DashboardComponent } from './screens/dashboard/dashboard';

import { Settings } from './screens/settings/settings';
import { PageComponent } from './screens/page/page';
import { NotFoundComponent } from './screens/not-found/not-found';
import { ProfileComponent } from './components/profile/profile';


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'  , 
    },
    {
        path: 'dashboard',
        component: DashboardComponent
    },
    {
        path: 'products',
        loadComponent: () => import('./screens/products/products').then((c) => c.ProductsComponent) 
    },
    {
        path: 'settings',
        component: Settings,
        children: [
            {
                path: 'profile',
                component: ProfileComponent
            }
        ]
    },
    {
        path: 'pages/:pageId',
        component: PageComponent
    },
    {
        path: '**',
        component: NotFoundComponent
    }
];
