import { Component, inject, OnInit } from '@angular/core';
import { ProjectsService } from '../../../shared/services/projects/projects.service';
import { IProjects } from '../../../core/interfaces/iprojects.interface';

@Component({
  selector: 'app-framework-projects',
  imports: [],
  templateUrl: './framework-projects.component.html',
  styleUrl: './framework-projects.component.css',
})
export class FrameworkProjectsComponent implements OnInit {
  private readonly _projects = inject(ProjectsService);

  projects: IProjects[] = [];
    isLoading:boolean = true;

  ngOnInit(): void {
    this._projects.getFrameworkProjects().subscribe({
      next: (e) => {
        this.projects = e.record;
        this.isLoading = false
        console.log(e.record);
      },
    });
  }
}
