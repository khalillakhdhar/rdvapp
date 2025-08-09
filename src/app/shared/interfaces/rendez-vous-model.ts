export interface RendezVousModel {
  id?:number;
  titre:string;
  date:string;
  type: 'Urgent' | 'Normal'| 'information';
}
