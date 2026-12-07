import { Routes } from '@angular/router';
import { About } from './about/about';
import { Contacts } from './contacts/contacts';

export const routes: Routes = [
  { path: 'about', component: About },
  { path: 'contacts', component: Contacts }
];
