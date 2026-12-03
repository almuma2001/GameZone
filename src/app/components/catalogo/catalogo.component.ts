// Importamos la definición de componente y las herramientas para recibir y emitir datos.
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Videojuego } from '../../models/videojuego';
// Importamos la tarjeta para poder escribir su etiqueta en esta plantilla.
import { TarjetaVideojuegoComponent } from '../tarjeta-videojuego/tarjeta-videojuego.component';
// Este componente organiza las tarjetas; no guarda una segunda copia del carrito.
@Component({
  selector: 'app-catalogo', standalone: true, imports: [TarjetaVideojuegoComponent],
  templateUrl: './catalogo.component.html', styleUrl: './catalogo.component.css'
})
export class CatalogoComponent {
  // Recibe solo los juegos que cumplen los filtros del padre.
  @Input() videojuegos: Videojuego[] = [];
  // Reenvía al componente raíz el juego que una tarjeta quiere añadir.
  @Output() agregar = new EventEmitter<Videojuego>();
}
