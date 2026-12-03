import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CabeceraComponent } from './components/cabecera/cabecera.component';
import { CarritoService } from './services/carrito.service';

@Component({
  selector: 'app-root',
  imports: [CabeceraComponent, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  readonly cesta = inject(CarritoService);
}
