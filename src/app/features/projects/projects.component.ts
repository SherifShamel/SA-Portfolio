import { Component } from '@angular/core';
import { NativeProjectsComponent } from './native-projects/native-projects.component';
import { RouterLink, RouterOutlet } from '@angular/router';
import { FrameworkProjectsComponent } from './framework-projects/framework-projects.component';
import { WordpressProjectsComponent } from './wordpress-projects/wordpress-projects.component';

@Component({
  selector: 'app-projects',
  imports: [FrameworkProjectsComponent, NativeProjectsComponent, WordpressProjectsComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {}
