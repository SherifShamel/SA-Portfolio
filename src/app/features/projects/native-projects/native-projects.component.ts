import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit } from '@angular/core';
import { IProjects } from '../../../core/interfaces/iprojects.interface';
import { ProjectsService } from '../../../shared/services/projects/projects.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-native-projects',
  imports: [RouterLink],
  templateUrl: './native-projects.component.html',
  styleUrl: './native-projects.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class NativeProjectsComponent implements OnInit {
  private readonly _projects = inject(ProjectsService);

  projects: IProjects[] = [];
  isLoading: boolean = true;
  ngOnInit(): void {
    this._projects.getNativeProjects().subscribe({
      next: (e) => {
        this.projects = e.record;
        this.isLoading = false;
        console.log(e.record);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
