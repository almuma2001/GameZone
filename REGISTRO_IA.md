# Registro de uso de IA - GameZone (Angular)

## 1. Herramienta utilizada

- **ChatGPT.** Lo hemos usado como apoyo durante el proyecto para entender cómo funciona Angular, resolver dudas sobre cada parte de la web y añadir comentarios claros con los que estudiar el código. También nos ha ayudado a implementar y comprobar algunas funciones.

---

## 2. Para qué la hemos usado

Fuimos consultando a ChatGPT a medida que trabajábamos en las distintas partes de la web.

- **Estructura y componentes.** Entender cómo dividir la tienda en cabecera, buscador, catálogo, tarjetas, carrito y formulario, y cómo comunicar los componentes con `@Input` y `@Output`.
- **Catálogo, búsqueda y filtros.** Organizar los juegos en un catálogo local y entender cómo combinar la búsqueda por nombre con el filtro por plataforma.
- **Carrito y persistencia.** Trabajar la lógica para añadir y quitar juegos, cambiar cantidades, calcular el total y conservar el carrito en `localStorage` al recargar la página.
- **Navegación entre páginas.** Entender cómo configurar **Angular Router** y usar `routerLink` para pasar del catálogo (`/`) a la página de compra (`/finalizar-compra`).
- **Formulario de compra.** Usar `FormsModule` y `ngModel` para recoger los datos de contacto y envío y validar los campos antes de confirmar la compra simulada.
- **Comentarios y guía de estudio.** Pedir explicaciones sencillas de las partes de Angular para poder seguir el código y preparar la exposición.

---

## 3. Qué tuvimos que corregir o ajustar durante el desarrollo

- **Aviso de TypeScript.** El editor subrayaba `outDir` en `tsconfig.app.json`. Consultamos el aviso y se añadió `"rootDir": "./src"` para indicar la carpeta del código fuente.
- **Portadas del catálogo.** Al cambiar las portadas provisionales por las JPG, hubo que actualizar las rutas del catálogo para que apuntaran a los archivos nuevos.
- **Navegación al finalizar la compra.** Al principio el formulario estaba debajo del carrito. Lo pasamos a una página propia y usamos un servicio compartido para que el pedido se mantuviera al cambiar de ruta.
- **Datos del formulario.** El formulario inicial pedía nombre y correo. Lo ampliamos con los datos de envío y un teléfono con selector de prefijo, y comprobamos que solo se pudiera confirmar con los campos obligatorios válidos.
