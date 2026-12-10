# TRABAJO HUGO – Tienda online de material de boxeo

## 1. Descripción del proyecto

TRABAJO HUGO es una aplicación web de comercio electrónico dedicada a la venta de material y equipamiento de boxeo.

La aplicación permite visualizar productos, filtrarlos por categorías, añadirlos al carrito, modificar cantidades, eliminar productos y simular la realización de una compra.

También dispone de una sección de contacto con un formulario para introducir nombre, correo electrónico y mensaje.

El proyecto está desarrollado utilizando React, TypeScript y Vite, con una estructura modular basada en componentes y páginas independientes.

## 2. Tecnologías utilizadas

Las principales tecnologías y herramientas utilizadas son:

| Tecnología | Función |
|---|---|
| HTML5 | Estructura de la aplicación. |
| CSS3 | Diseño y estilos visuales. |
| JavaScript | Lenguaje de programación. |
| TypeScript | Tipado estático del código. |
| React 19 | Desarrollo de interfaces mediante componentes. |
| React DOM | Renderizado de la aplicación. |
| React Router DOM 7 | Navegación entre páginas. |
| Vite 8 | Servidor de desarrollo y herramienta de compilación. |
| ESLint | Análisis y revisión del código. |
| Git y GitHub | Control de versiones y alojamiento del repositorio. |

## 3. Requisitos previos

Para instalar y ejecutar el proyecto es necesario disponer de:

- Un sistema operativo Windows, macOS o Linux.
- Node.js versión 20.19 o superior, o 22.12 o superior.
- npm, incluido con Node.js.
- Git para descargar el repositorio.
- Un editor de código, preferiblemente Visual Studio Code.
- Un navegador web actualizado.

### Instalación de las herramientas

**Node.js y npm**

1. Acceder a https://nodejs.org/.
2. Descargar una versión compatible de Node.js.
3. Ejecutar el instalador y completar la instalación.
4. Abrir una terminal y comprobar que se han instalado correctamente:

```bash
node -v
npm -v
```

**Git**

1. Acceder a https://git-scm.com/.
2. Descargar Git para el sistema operativo correspondiente.
3. Ejecutar el instalador.
4. Comprobar la instalación:

```bash
git --version
```

**Visual Studio Code**

1. Acceder a https://code.visualstudio.com/.
2. Descargar e instalar Visual Studio Code.
3. Abrir el programa para trabajar con el proyecto.

## 4. Descarga del proyecto

El código fuente se encuentra alojado en GitHub.

Repositorio:

https://github.com/Hugo240306/Ejercicio_React_HSB

Para descargarlo, abrir una terminal y ejecutar:

```bash
git clone https://github.com/Hugo240306/Ejercicio_React_HSB.git
```

Entrar en la carpeta principal del proyecto:

```bash
cd Ejercicio_React_HSB/trabajo-hugo
```

También es posible descargar el repositorio en formato ZIP desde GitHub y extraerlo manualmente.

## 5. Instalación y configuración

Una vez dentro de la carpeta `trabajo-hugo`, es necesario instalar todas las dependencias del proyecto.

Ejecutar:

```bash
npm install
```

Este comando utiliza el archivo `package.json` y el archivo `package-lock.json` para descargar e instalar las dependencias necesarias.

### Dependencias principales

El proyecto utiliza las siguientes dependencias:

**Dependencias de producción:**

- `react`: permite construir interfaces mediante componentes.
- `react-dom`: permite representar los componentes en el navegador.
- `react-router-dom`: permite gestionar las diferentes rutas de navegación.

**Dependencias de desarrollo:**

- `vite`: proporciona el servidor de desarrollo y la compilación.
- `typescript`: permite desarrollar utilizando tipado estático.
- `@vitejs/plugin-react`: integra React con Vite.
- `eslint`: analiza el código para detectar posibles errores y problemas de estilo.
- `typescript-eslint`: permite aplicar reglas de ESLint al código TypeScript.

No es necesario configurar una base de datos ni crear archivos de variables de entorno para ejecutar la versión actual de la aplicación.

## 6. Ejecución de la aplicación

Una vez instaladas las dependencias, se puede iniciar el servidor de desarrollo.

Ejecutar:

```bash
npm run dev
```

Vite iniciará el servidor local y mostrará una dirección similar a:

```text
http://localhost:5173/
```

Abrir esa dirección en el navegador para visualizar la aplicación.

El servidor permite modificar el código y visualizar automáticamente los cambios realizados.

Para detener el servidor se puede utilizar:

```text
Ctrl + C
```

## 7. Compilación y comprobación del proyecto

El proyecto dispone de diferentes comandos configurados en `package.json`.

**Compilar para producción:**

```bash
npm run build
```

Este comando ejecuta primero la comprobación de TypeScript y posteriormente genera la versión optimizada de la aplicación mediante Vite.

Los archivos generados se guardan en la carpeta `dist`.

**Comprobar el código con ESLint:**

```bash
npm run lint
```

Este comando analiza los archivos del proyecto para detectar posibles errores y problemas relacionados con las reglas de programación.

**Previsualizar la versión compilada:**

```bash
npm run preview
```

Permite iniciar un servidor local para comprobar cómo funciona la versión de producción generada anteriormente.

Antes de ejecutar este último comando es necesario haber realizado correctamente la compilación.

## 8. Estructura del proyecto

La organización principal de carpetas y archivos es la siguiente:

```text
trabajo-hugo/
│
├── public/
│   ├── img/
│   │   ├── bucal.png
│   │   ├── casco.png
│   │   ├── cuerda.png
│   │   ├── guantes.png
│   │   ├── guantes2.png
│   │   ├── saco.png
│   │   ├── saco2.png
│   │   ├── tibiales.png
│   │   └── vendas.png
│   │
│   └── favicon.svg
│
├── src/
│   ├── components/
│   │   ├── Aviso.tsx
│   │   ├── Footer.tsx
│   │   ├── FormularioPago.tsx
│   │   ├── Header.tsx
│   │   └── TarjetaProducto.tsx
│   │
│   ├── context/
│   │   ├── CarritoContext.ts
│   │   ├── CarritoProvider.tsx
│   │   └── useCarrito.ts
│   │
│   ├── data/
│   │   └── productos.ts
│   │
│   ├── pages/
│   │   ├── Carrito.tsx
│   │   ├── Contacto.tsx
│   │   ├── Inicio.tsx
│   │   └── Productos.tsx
│   │
│   ├── types/
│   │   └── Producto.ts
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

### Descripción de las carpetas

- **public:** contiene los recursos estáticos de la aplicación, como las fotografías de los productos y los iconos.
- **src/components:** contiene los componentes reutilizables de la interfaz, como la cabecera, el pie de página y las tarjetas de productos.
- **src/context:** contiene el contexto y el proveedor encargado de gestionar el estado del carrito.
- **src/data:** contiene los datos de los productos de la tienda.
- **src/pages:** contiene las páginas principales de la aplicación.
- **src/types:** contiene las definiciones de tipos utilizadas en TypeScript.

### Archivos principales

- `main.tsx`: punto de entrada de React. Configura el enrutamiento y el proveedor del carrito.
- `App.tsx`: define las rutas y organiza los componentes principales.
- `index.css`: contiene los estilos generales de la aplicación.
- `vite.config.ts`: configura Vite y su integración con React.
- `package.json`: contiene las dependencias y los comandos disponibles.

## 9. Funcionamiento de la aplicación

La tienda dispone de cuatro secciones principales:

### Inicio

Es la página principal de la tienda. Incluye una presentación del proyecto y accesos directos a las categorías de productos.

### Productos

Muestra el catálogo de productos disponibles.

Los productos están organizados en diferentes categorías:

- Guantes.
- Sacos.
- Protecciones.
- Accesorios.

Cada producto dispone de nombre, precio, imagen y categoría.

También permite añadir productos al carrito.

### Carrito

Permite consultar los productos seleccionados y gestionar las cantidades.

Las funcionalidades disponibles son:

- Consultar los productos añadidos.
- Aumentar o disminuir cantidades.
- Eliminar productos.
- Consultar el precio total.
- Acceder al formulario de finalización de compra.

### Contacto

Incluye un formulario con los siguientes campos:

- Nombre.
- Correo electrónico.
- Mensaje.

El formulario comprueba que los campos estén completos y que el correo electrónico tenga un formato básico válido.

## 10. Gestión del carrito

El carrito está desarrollado mediante React Context API.

Se utiliza `CarritoProvider` para compartir el estado del carrito entre los diferentes componentes de la aplicación.

Las operaciones principales son:

- `agregar()`: añade un producto o incrementa su cantidad si ya existe.
- `eliminar()`: elimina un producto del carrito.
- `cambiarCantidad()`: modifica la cantidad de un producto.
- `vaciar()`: elimina todos los productos.
- `total`: calcula el importe total.
- `totalArticulos`: calcula el número total de unidades.

De esta manera, los diferentes componentes pueden acceder a la información del carrito sin necesidad de pasar propiedades entre todos los niveles de componentes.

## 11. Gestión de imágenes

Las imágenes de los productos se encuentran dentro de `public/img`.

Para utilizarlas desde React se emplean rutas relativas a la carpeta pública.

Ejemplo:

```tsx
<img
  src="/img/guantes.png"
  alt="Guantes de boxeo"
/>
```

Las imágenes se pueden sustituir o añadir manteniendo sus nombres y actualizando las rutas correspondientes en `src/data/productos.ts`.

## 12. Consideraciones importantes

La aplicación corresponde a una versión frontend de una tienda online.

Actualmente:

- Los productos están definidos en un archivo local de TypeScript.
- No existe una base de datos conectada.
- El carrito se gestiona en memoria mediante React Context.
- El formulario de contacto realiza validaciones en el navegador, pero no envía mensajes a un servidor.
- El formulario de pago simula la finalización de una compra, sin realizar cobros reales.
- No existe un sistema de registro o autenticación de usuarios.

Por tanto, para convertirla en una tienda online completamente funcional sería necesario incorporar un backend, almacenamiento persistente y una pasarela de pago real.

## 13. Resumen de comandos

Los comandos principales para trabajar con el proyecto son:

| Comando | Función |
|---|---|
| `npm install` | Instala las dependencias. |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Compila la aplicación. |
| `npm run lint` | Analiza el código. |
| `npm run preview` | Previsualiza la versión de producción. |

## 14. Autor y repositorio

**Proyecto:** TRABAJO HUGO – Tienda online de material de boxeo.

**Repositorio GitHub:**

https://github.com/Hugo240306/Ejercicio_React_HSB

**Tecnologías principales:** React, TypeScript, Vite, HTML5 y CSS3.
