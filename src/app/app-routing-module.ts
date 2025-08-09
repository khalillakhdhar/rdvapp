import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListRdv } from './list-rdv/list-rdv';
import { UpdateRdv } from './update-rdv/update-rdv';

const routes: Routes = [
{path:'',redirectTo:'accueil',pathMatch:'full'},
{
  path:'accueil',component:ListRdv
},
{path:'edit/:id',component:UpdateRdv}
// localhost:4200/edit/3 = > { id: 3 }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
