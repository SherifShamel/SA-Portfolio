import { Component, inject, OnInit } from '@angular/core';
import { ProjectsService } from '../../shared/services/projects/projects.service';
import { IProjects } from '../../core/interfaces/iprojects.interface';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent implements OnInit {
  private readonly _projects = inject(ProjectsService);

  projects: IProjects[] = [];
  ngOnInit(): void {
    this._projects.getProjects().subscribe({
      next: (e) => {
        this.projects = e.record
        console.log(e.record);
      },
    });
  }
}
