import { Routes } from '@angular/router';
import { Nav } from './shared/components/nav/nav';
import { Messages } from './features/messages/messages';
import { Login } from './features/login/login';

export const routes: Routes = [
    {path:"",component:Messages},
    {path:"login", component:Login},
];
