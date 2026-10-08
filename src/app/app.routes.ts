import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent, title: 'Home - Sherif Andrews' },
  { path: '', redirectTo: 'home', title: 'Home - Sherif Andrews' ,pathMatch:'full'},
];
