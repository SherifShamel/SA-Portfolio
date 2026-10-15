import { Component, inject, OnInit } from '@angular/core';
import { IProjects } from '../../../core/interfaces/iprojects.interface';
import { ProjectsService } from '../../../shared/services/projects/projects.service';

@Component({
  selector: 'app-wordpress-projects',
  imports: [],
  templateUrl: './wordpress-projects.component.html',
  styleUrl: './wordpress-projects.component.css',
})
export class WordpressProjectsComponent implements OnInit {
  private readonly _projects = inject(ProjectsService);

  projects: IProjects[] = [];
  isLoading: boolean = true;
  ngOnInit(): void {
    this._projects.getWordpressProjects().subscribe({
      next: (e) => {
        this.projects = e.record;
        this.isLoading = false;
        console.log(e.record);
      },
    });
  }
}
