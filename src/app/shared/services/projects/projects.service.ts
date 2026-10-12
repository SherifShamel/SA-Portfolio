import { HttpClient } from '@angular/common/http';
import { inject, Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  private readonly _httpClient = inject(HttpClient);

  getProjects(): Observable<any> {
    return this._httpClient.get(`${environment.baseUrl}/69c3ac1daa77b81da9196585`);
  }
}
