import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjectsService } from '../../shared/services/projects/projects.service';
import { IProjects } from '../../core/interfaces/iprojects.interface';

@Component({
  selector: 'app-case-study',
  imports: [],
  templateUrl: './case-study.component.html',
  styleUrl: './case-study.component.css',
})
export class CaseStudyComponent implements OnInit {
  private readonly _route = inject(ActivatedRoute);
  private readonly _projectService = inject(ProjectsService);
  projectId: string | null = null;

  project: IProjects | null = null;

  ngOnInit(): void {
    this.projectId = this._route.snapshot.paramMap.get('id');
    this._projectService.getSingleProject().subscribe({
      next: (e) => {
        this.project = e.record[this.projectId!];
        // this.isLoading = false;
        // console.log(e.record);
        console.log(this.project);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
