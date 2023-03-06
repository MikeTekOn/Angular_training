import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Gato } from 'src/shared/model/gato.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GatoServiceService {

  apiUrl = "https://catfact.ninja/fact"

  HttpOptions = {
    Headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private httpClient: HttpClient) { }

  public getDados(): Observable<Gato>
  {
    return this.httpClient.get<Gato>(this.apiUrl);
  }
}
