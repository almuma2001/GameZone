import { Routes } from '@angular/router';
import { FormularioCompraComponent } from './pages/formulario-compra/formulario-compra.component';
import { TiendaComponent } from './pages/tienda/tienda.component';

export const rutas: Routes = [
  { path: '', pathMatch: 'full', component: TiendaComponent, title: 'GameZone · Catálogo' },
  { path: 'finalizar-compra', component: FormularioCompraComponent, title: 'GameZone · Finalizar compra' },
  { path: '**', redirectTo: '' }
];
