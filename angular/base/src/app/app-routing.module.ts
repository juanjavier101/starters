import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'character-profile', pathMatch: 'full' },
  {
    path: 'character-profile',
    loadChildren: () => import('./character-profile/character-profile.module').then(m => m.CharacterProfilePageModule)
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
