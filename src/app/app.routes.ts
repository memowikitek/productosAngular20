import { Routes } from '@angular/router';
import { Inicio } from './screen/inicio/inicio';
import { Productos } from './screen/productos/productos';
import { Clientes } from './screen/clientes/clientes';
import { Pagos } from './screen/clientes/pages/pagos/pagos';

export const routes: Routes = [
  {
    path: '',
    component: Inicio,
    title: 'Inicio'
  },
  {
    path: 'productos',
    component: Productos,
    title: 'Catálogo de productos'
  },
  {
    path: 'clientes',
    component: Clientes,
    title: 'Catálogo de clientes'
  },
  {
    path: 'clientes/pagos',
    component: Pagos,
    title: 'Pagos'
  }
];

