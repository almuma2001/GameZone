// Estas herramientas crean el componente y su comunicación con el padre.
import { Component, EventEmitter, Input, Output } from '@angular/core';
// CurrencyPipe convierte un número en un precio legible, por ejemplo 14,99 €.
import { CurrencyPipe } from '@angular/common';
import { Videojuego } from '../../models/videojuego';
// imports permite utilizar CurrencyPipe dentro del HTML de esta tarjeta.
@Component({
  selector: 'app-tarjeta-videojuego', standalone: true, imports: [CurrencyPipe],
  templateUrl: './tarjeta-videojuego.component.html', styleUrl: './tarjeta-videojuego.component.css'
})
export class TarjetaVideojuegoComponent {
  // Input recibe el juego del catálogo. required exige enviarlo; ! indica que Angular lo asignará.
  @Input({ required: true }) videojuego!: Videojuego;
  // El aviso transporta el juego elegido, pero la tarjeta no modifica el carrito.
  @Output() agregar = new EventEmitter<Videojuego>();

  // No recibe parámetros: envía al padre el videojuego de esta tarjeta.
  agregarAlCarrito(): void {
    this.agregar.emit(this.videojuego);
  }
}
