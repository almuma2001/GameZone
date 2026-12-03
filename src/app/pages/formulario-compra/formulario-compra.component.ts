import { Component, inject } from '@angular/core';
// FormsModule activa ngModel; NgForm describe el formulario y permite comprobarlo y reiniciarlo.
import { FormsModule, NgForm } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CarritoService } from '../../services/carrito.service';
@Component({
  selector: 'app-formulario-compra', standalone: true, imports: [FormsModule, CurrencyPipe, RouterLink],
  templateUrl: './formulario-compra.component.html', styleUrl: './formulario-compra.component.css'
})
export class FormularioCompraComponent {
  readonly cesta = inject(CarritoService);
  mensajeCompra = '';
  // ngModel mantiene estas variables sincronizadas con los campos del formulario.
  nombre = '';
  correo = '';
  prefijoTelefono = '+34';

  // Recibe el formulario de Angular para comprobar su validez y limpiar los campos.
  finalizarCompra(formulario: NgForm): void {
    // Repetimos la comprobación aquí para que tampoco se envíe al pulsar Intro con datos inválidos.
    if (formulario.invalid || this.cesta.carrito.length === 0 || this.nombre.trim() === '') {
      formulario.control.markAllAsTouched(); // Permite ver los errores de los campos pendientes.
      return;
    }
    const nombre = this.nombre.trim();
    this.cesta.completarCompra();
    this.mensajeCompra = '¡Gracias por tu pedido, ' + nombre + '!';
    formulario.resetForm({ nombre: '', correo: '', prefijoTelefono: '+34' });
  }
}
