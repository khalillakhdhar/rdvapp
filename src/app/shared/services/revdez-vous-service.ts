import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RendezVousModel } from '../interfaces/rendez-vous-model';

@Injectable({
  providedIn: 'root'
})
export class RevdezVousService {
  private apiUrl="https://662e208ca7dda1fa378c2077.mockapi.io/redezvous";
  constructor(private http:HttpClient){

  }
  getAll()
  {
    return this.http.get<RendezVousModel[]>(this.apiUrl);
  }
  getById(id:number)
  {
    return this.http.get<RendezVousModel>(`${this.apiUrl}/${id}`);
  }
  create(data:RendezVousModel)
  {
    return this.http.post<RendezVousModel>(this.apiUrl, data);
  }
  update(id:number, data:RendezVousModel)
  {
    return this.http.put<RendezVousModel>(`${this.apiUrl}/${id}`, data);
  }
  delete(id:number)
  {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}
