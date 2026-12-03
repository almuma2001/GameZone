import { Injectable } from '@angular/core';
import { Videojuego } from '../models/videojuego';
import { ProductoCarrito } from '../models/producto-carrito';
import { VIDEOJUEGOS } from '../data/videojuegos';

// El servicio comparte el mismo carrito entre la tienda y la página de compra.
@Injectable({ providedIn: 'root' })
export class CarritoService {
  carrito: ProductoCarrito[] = [];
  mensajeCarrito = '';
  mensajeAlmacenamiento = '';
  private readonly claveCarrito = 'gamezone-carrito';

  constructor() {
    this.recuperarCarrito();
  }

  get cantidadTotal(): number {
    let cantidad = 0;
    for (const producto of this.carrito) cantidad += producto.cantidad;
    return cantidad;
  }

  get precioTotal(): number {
    let totalCentimos = 0;
    for (const producto of this.carrito) {
      totalCentimos += Math.round(producto.videojuego.precio * 100) * producto.cantidad;
    }
    return totalCentimos / 100;
  }

  // Recibe el juego emitido por la tarjeta, pasando antes por el catálogo.
  agregarAlCarrito(videojuego: Videojuego): void {
    const producto = this.carrito.find(producto => producto.videojuego.id === videojuego.id);
    if (producto) {
      producto.cantidad += 1;
    } else {
      this.carrito.push({ videojuego, cantidad: 1 });
    }
    this.mensajeCarrito = videojuego.nombre + ' añadido al carrito.';
    this.guardarCarrito();
  }

  aumentarCantidad(id: number): void {
    const producto = this.carrito.find(producto => producto.videojuego.id === id);
    if (producto) {
      producto.cantidad += 1;
      this.mensajeCarrito = 'Cantidad actualizada.';
      this.guardarCarrito();
    }
  }

  disminuirCantidad(id: number): void {
    const producto = this.carrito.find(producto => producto.videojuego.id === id);
    if (!producto) return;
    if (producto.cantidad === 1) {
      this.eliminarProducto(id);
    } else {
      producto.cantidad -= 1;
      this.mensajeCarrito = 'Cantidad actualizada.';
      this.guardarCarrito();
    }
  }

  eliminarProducto(id: number): void {
    this.carrito = this.carrito.filter(producto => producto.videojuego.id !== id);
    this.mensajeCarrito = 'Videojuego eliminado del carrito.';
    this.guardarCarrito();
  }

  vaciarCarrito(): void {
    this.carrito = [];
    this.mensajeCarrito = 'Carrito vaciado.';
    this.guardarCarrito();
  }

  completarCompra(): void {
    this.carrito = [];
    this.mensajeCarrito = '';
    this.guardarCarrito();
  }

  private guardarCarrito(): void {
    try {
      const datos = this.carrito.map(producto => ({ id: producto.videojuego.id, cantidad: producto.cantidad }));
      localStorage.setItem(this.claveCarrito, JSON.stringify(datos));
      this.mensajeAlmacenamiento = '';
    } catch {
      this.mensajeAlmacenamiento = 'No se ha podido guardar el carrito. Los cambios pueden perderse al recargar.';
    }
  }

  private recuperarCarrito(): void {
    try {
      const texto = localStorage.getItem(this.claveCarrito);
      if (texto === null) return;
      const datos: unknown = JSON.parse(texto);
      if (!Array.isArray(datos)) throw new Error('El carrito no es una lista.');
      const recuperado: ProductoCarrito[] = [];
      for (const dato of datos) {
        if (typeof dato !== 'object' || dato === null ||
            !Number.isInteger(dato.id) || !Number.isSafeInteger(dato.cantidad) || dato.cantidad < 1) {
          throw new Error('Hay un producto inválido.');
        }
        const videojuego = VIDEOJUEGOS.find(videojuego => videojuego.id === dato.id);
        if (!videojuego || recuperado.some(producto => producto.videojuego.id === dato.id)) {
          throw new Error('El juego no existe o está repetido.');
        }
        recuperado.push({ videojuego, cantidad: dato.cantidad });
      }
      this.carrito = recuperado;
    } catch {
      this.carrito = [];
      this.mensajeAlmacenamiento = 'No se ha podido recuperar el carrito guardado. Puedes empezar uno nuevo.';
    }
  }
}
