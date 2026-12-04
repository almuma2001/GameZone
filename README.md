# GameZone - Tienda de videojuegos (Angular)

## 🌐 Web publicada

**https://game-zone-coral-zeta.vercel.app**

Desplegada en Vercel: se actualiza automáticamente con cada `git push` a `main`.

## Autores

- **Álvaro Muñoz Martínez**
- **Juan Diego Borrego Ramos**

## Tema y qué hace la web

**GameZone** es una tienda ficticia de videojuegos.

- Muestra un catálogo con portadas, plataformas y precios. Permite buscar por nombre y filtrar por plataforma.
- Permite añadir y quitar juegos del carrito, cambiar cantidades y ver el total. El carrito se conserva al recargar la página.
- Simula una compra con un formulario que valida el nombre y el correo electrónico.

## Cómo arrancarla en local

1. Clona el repositorio y entra en la carpeta del proyecto (con Node.js 24 y npm instalados):
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd GameZone
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   También puedes usar `ng serve` o `npm start`.
4. Abre en el navegador `http://localhost:4200`.

## Captura de pantalla

![Captura de GameZone](./captura.jpeg)
