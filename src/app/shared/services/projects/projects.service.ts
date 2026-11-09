import { HttpClient } from '@angular/common/http';
import { inject, Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  private readonly _httpClient = inject(HttpClient);

  // getAllProjects(): Observable<any> {
  //   return this._httpClient.get(`${environment.baseUrl}/69c3ac1daa77b81da9196585`);
  // }

  getSingleProject(): Observable<any> {
    return this._httpClient.get(`${environment.baseUrl}/69c3ac1daa77b81da9196585`);
  }

  getNativeProjects(): Observable<any> {
    return this._httpClient.get(`${environment.baseUrl}/69c3ac1daa77b81da9196585`);
  }

  getFrameworkProjects(): Observable<any> {
    return this._httpClient.get(`${environment.baseUrl}/697f5dfcae596e708f092f67`);
  }
  getWordpressProjects(): Observable<any> {
    return this._httpClient.get(`${environment.baseUrl}/697f2db2ae596e708f08e4ef`);
  }
}
