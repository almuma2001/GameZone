// Component crea el componente; Input recibe datos; Output y EventEmitter envían avisos.
import { Component, EventEmitter, Input, Output } from '@angular/core';
// FormsModule permite usar ngModel para conectar campos HTML con variables.
import { FormsModule } from '@angular/forms';
// standalone permite utilizar este componente sin crear un módulo propio.
@Component({
  selector: 'app-buscador', standalone: true, imports: [FormsModule],
  templateUrl: './buscador.component.html', styleUrl: './buscador.component.css'
})
export class BuscadorComponent {
  // El padre proporciona las plataformas disponibles en el catálogo.
  @Input() plataformas: string[] = [];
  // Cada Output avisa al padre del nuevo texto o de la plataforma seleccionada.
  @Output() busquedaCambiada = new EventEmitter<string>();
  @Output() plataformaCambiada = new EventEmitter<string>();
  busqueda = '';
  plataforma = '';
}
