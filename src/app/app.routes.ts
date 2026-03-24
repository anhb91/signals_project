import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/characters',
        pathMatch: 'full', 
    },
    {
        path: 'characters',
        loadComponent: () => import('./main-container/main-container').then(
            (m) => m.MainContainer,
        )
    },
    {
        path: 'characters/:id',
        loadComponent: () => import('./main-container/components/character-add-edit/character-add-edit').then(
            (m) => m.CharacterAddEdit,
        )
    },
  {
    path: 'add-edit-character/:id',
    loadComponent: () =>
      import(
        './main-container/components/character-add-edit/character-add-edit'
      ).then((m) => m.CharacterAddEdit),
  },
];
