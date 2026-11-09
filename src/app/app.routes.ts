import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { AboutComponent } from './features/about/about.component';
import { ProjectsComponent } from './features/projects/projects.component';
import { SkillsComponent } from './features/skills/skills.component';
import { NativeProjectsComponent } from './features/projects/native-projects/native-projects.component';
import { FrameworkProjectsComponent } from './features/projects/framework-projects/framework-projects.component';
import { ContactComponent } from './features/contact/contact.component';
import { CaseStudyComponent } from './features/case-study/case-study.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent, title: 'Home - Sherif Andrews' },
  { path: 'about', component: AboutComponent, title: 'About Me - Sherif Andrews' },
  {
    path: 'projects',
    component: ProjectsComponent,
    title: 'My Projects - Sherif Andrews',
  },
  { path: 'skills', component: SkillsComponent, title: 'My Skills - Sherif Andrews' },
  { path: 'case-study/:id', component: CaseStudyComponent, title: 'Case Study - Sherif Andrews' },
  { path: 'contact', component: ContactComponent, title: 'Contact - Sherif Andrews' },

  { path: '', redirectTo: 'home', title: 'Home - Sherif Andrews', pathMatch: 'full' },
];
