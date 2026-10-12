import { Component, inject, OnInit } from '@angular/core';
import { ExperiencesService } from '../../shared/services/experiences/experiences.service';
import { Iexperiences } from '../../core/interfaces/iexperiences.interface';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent implements OnInit {
  private readonly _getExperience = inject(ExperiencesService);

  experiences: Iexperiences[] = [];

  ngOnInit(): void {
    this._getExperience.getExperiences().subscribe({
      next: (e) => {
        this.experiences = e.record.experiences;
        console.log(this.experiences);
      },
    });
  }
}
