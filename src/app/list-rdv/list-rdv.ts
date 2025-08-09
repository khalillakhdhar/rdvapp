import { Component } from '@angular/core';
import { RendezVousModel } from '../shared/interfaces/rendez-vous-model';
import { RevdezVousService } from '../shared/services/revdez-vous-service';

@Component({
  selector: 'app-list-rdv',
  standalone: false,
  templateUrl: './list-rdv.html',
  styleUrl: './list-rdv.scss'
})
export class ListRdv {
  rendezvousList:RendezVousModel[] = [];
  searchTerm: string = '';
  newRendezVous: RendezVousModel = {} as RendezVousModel;
  constructor(private rendezVousService: RevdezVousService  ) {
  }
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.loadData();
  }


  loadData() {
    this.rendezVousService.getAll().subscribe(
      (data)=>{
        this.rendezvousList = data;
        console.log("rendezvousList",this.rendezvousList);
      }
    )
  }
  addRendezVous() {
  this.rendezVousService.create(this.newRendezVous).subscribe({
    next: (data) => {
      console.log('Rendez-vous added:', data);
      this.loadData();
      this.newRendezVous = {} as RendezVousModel; // Reset the form
    },
    error: (error) => {
      console.error('Error adding rendez-vous:', error);
    }
  });
  }
  filteredList() {
return  this.rendezvousList.filter(rdv =>
    rdv.titre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
    rdv.date.includes(this.searchTerm) ||
    rdv.type.includes(this.searchTerm)
  );
}
deleteRendezVous(id: number) {
  if (!confirm('êtes vous sûr de vouloir supprimer ce rendez-vous ?')) {
    return;
  }
  this.rendezVousService.delete(id).subscribe({
    next: () => {
      console.log('Rendez-vous deleted:', id);
      this.loadData();
    },
    error: (error) => {
      console.error('Error deleting rendez-vous:', error);
    }
  });
}
}
