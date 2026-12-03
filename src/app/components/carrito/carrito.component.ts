// Component crea la pieza; Input recibe el carrito; Output y EventEmitter avisan de las acciones.
import { Component, EventEmitter, Input, Output } from '@angular/core';
// CurrencyPipe presenta los importes con el símbolo de euro.
import { CurrencyPipe } from '@angular/common';
import { ProductoCarrito } from '../../models/producto-carrito';
// El carrito muestra datos y comunica acciones; el padre es quien cambia el estado.
@Component({
  selector: 'app-carrito', standalone: true, imports: [CurrencyPipe],
  templateUrl: './carrito.component.html', styleUrl: './carrito.component.css'
})
export class CarritoComponent {
  // Estos tres datos llegan calculados desde el componente principal.
  @Input() productos: ProductoCarrito[] = [];
  @Input() cantidadTotal = 0;
  @Input() precioTotal = 0;
  @Input() aviso = '';
  // Cada acción envía el id del juego al padre; vaciar no necesita enviar datos (void).
  @Output() aumentar = new EventEmitter<number>();
  @Output() disminuir = new EventEmitter<number>();
  @Output() eliminar = new EventEmitter<number>();
  @Output() vaciar = new EventEmitter<void>();
}
