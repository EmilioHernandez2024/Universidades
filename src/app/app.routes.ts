import { Routes } from '@angular/router';
import { Universidad1 } from './universidad-1/universidad-1';
import { Universidad2 } from './universidad-2/universidad-2';
import { Universidad3 } from './universidad-3/universidad-3';
import { Universidad4 } from './universidad-4/universidad-4';
import { Login } from './login/login';
import { Inicio } from './inicio/inicio';
import { LoginGuardian } from './login/login-guardian';


export const routes: Routes = [
    { path: "", component: Inicio },
    { path: "Universidad1", component: Universidad1, canActivate: [LoginGuardian] },
    { path: "Universidad2", component: Universidad2, canActivate: [LoginGuardian] },
    { path: "Universidad3", component: Universidad3, canActivate: [LoginGuardian] },
    {path: 'Universidad4', component: Universidad4, canActivate: [LoginGuardian]},
    {path: 'login', component: Login},
];
