import { Routes } from '@angular/router';
import { HomeComponent } from './component/home-component/home-component';
import { ListComponent } from './component/list-component/list-component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
   
    { path: 'home', component: HomeComponent },
    { path: 'list', component: ListComponent },
    { path: '**', redirectTo: '/home', pathMatch: 'full' },
    {path: 'dashboard', component: DashboardComponent}
];
