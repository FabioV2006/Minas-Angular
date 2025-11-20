import { Routes } from '@angular/router';
import { PerezListarComponent } from './component/perez-listar/perez-listar.component';
import { PerezCrearComponent } from './component/perez-crear/perez-crear.component';

export const routes: Routes = [
    {path: '', redirectTo: 'rosas/minas', pathMatch: 'full'},
    {path: 'rosas/minas', component: PerezListarComponent},
    {path: 'rosas/nuevo', component: PerezCrearComponent}
];
