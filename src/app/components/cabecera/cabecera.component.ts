// Component define una pieza de pantalla; Input recibe datos del componente padre.
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
// El decorador @Component indica la etiqueta HTML y los archivos de este componente.
@Component({
  selector: 'app-cabecera', standalone: true, imports: [RouterLink],
  templateUrl: './cabecera.component.html', styleUrl: './cabecera.component.css'
})
export class CabeceraComponent {
  // El padre envía el número de unidades con [cantidadTotal]="cantidadTotal".
  @Input() cantidadTotal = 0;
}
