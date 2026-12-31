import { Routes } from '@angular/router';
import { BaseRoute } from './api/routes/base.route.enum';
import { HomeComponent } from './modules/home/home.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: `/${BaseRoute.HOME}`,
        pathMatch: 'full'
    },
    {
        path: BaseRoute.HOME,
        component: HomeComponent, // Lazy load all components except "home" page.
        data: {
            title: BaseRoute.HOME,
            showInNavbar: true,
            showInFooter: false,
            icon: 'icon-home icon-base'
        }
    },
    {
        path: BaseRoute.ABOUT,
        loadComponent: () => import('./modules/about/about.component').then(module => module.AboutComponent),
        data: {title: BaseRoute.ABOUT, showInNavbar: true, showInFooter: false, icon: 'icon-about icon-base'}
    },
    {
        path: BaseRoute.SERVICE,
        data: {title: BaseRoute.SERVICE, showInNavbar: true, showInFooter: false, icon: 'icon-service icon-base'},
        loadChildren: () => import('./modules/service/service.routes').then(feature => feature.serviceRoutes)
    },
    {
        path: BaseRoute.IMPRINT,
        loadComponent: () => import('./modules/imprint/imprint.component').then(module => module.ImprintComponent),
        data: {title: BaseRoute.IMPRINT, showInNavbar: false, showInFooter: true, icon: 'icon-imprint'}
    },
    {
        path: BaseRoute.SAMPLES,
        loadComponent: () => import('./modules/samples/samples.component').then(module => module.SamplesComponent),
        data: {title: BaseRoute.SAMPLES, showInNavbar: true, showInFooter: false, icon: 'icon-samples icon-base'}
    },
    {
        path: BaseRoute.PRIVACY,
        loadComponent: () => import('./modules/privacy/privacy.component').then(module => module.PrivacyComponent),
        data: {title: BaseRoute.PRIVACY, showInNavbar: false, showInFooter: true, icon: 'icon-privacy'}
    },
    {
        path: BaseRoute.SUPPORT,
        loadComponent: () => import('./modules/support/support.component').then(module => module.SupportComponent),
        data: {title: BaseRoute.SUPPORT, showInNavbar: false, showInFooter: true, icon: 'icon-support'}
    },
    {
        path: '**',
        redirectTo: '/home',
    }
];
