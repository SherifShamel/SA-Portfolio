import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ExperiencesService {
  private readonly _HttpClient = inject(HttpClient);

  getExperiences():Observable<any>{
    return this._HttpClient.get(`${environment.baseUrl}/6962520fd0ea881f40621007`)
  }
}
