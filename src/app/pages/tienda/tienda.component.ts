import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Videojuego } from '../../models/videojuego';
import { VIDEOJUEGOS } from '../../data/videojuegos';
import { BuscadorComponent } from '../../components/buscador/buscador.component';
import { CatalogoComponent } from '../../components/catalogo/catalogo.component';
import { CarritoComponent } from '../../components/carrito/carrito.component';
import { CarritoService } from '../../services/carrito.service';

@Component({
  selector: 'app-tienda',
  imports: [BuscadorComponent, CatalogoComponent, CarritoComponent, RouterLink],
  templateUrl: './tienda.component.html',
  styleUrl: './tienda.component.css'
})
export class TiendaComponent {
  readonly cesta = inject(CarritoService);
  readonly videojuegos = VIDEOJUEGOS;
  busqueda = '';
  plataforma = '';

  get plataformas(): string[] {
    const plataformas: string[] = [];
    for (const videojuego of this.videojuegos) {
      if (!plataformas.includes(videojuego.plataforma)) plataformas.push(videojuego.plataforma);
    }
    return plataformas;
  }

  get videojuegosFiltrados(): Videojuego[] {
    const texto = this.busqueda.trim().toLowerCase();
    return this.videojuegos.filter(videojuego =>
      videojuego.nombre.toLowerCase().includes(texto) &&
      (this.plataforma === '' || videojuego.plataforma === this.plataforma)
    );
  }
}
