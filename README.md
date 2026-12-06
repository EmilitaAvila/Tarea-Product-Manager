# Product Manager

## Descripción del proyecto
Product Manager es una aplicación web que permite el registro de usuarios y la gestión de nuevos productos. Su objetivo es facilitar el almacenamiento de información de manera organizada mediante una conexión con la base de datos de Supabase.

La aplicación permite crear una cuenta, iniciar sesión y registrar productos con su nombre, descripción, precio, stock y categoría. Cada producto queda asociado al usuario que realizó el registro.

## Funcionalidades principales

- Registro de nuevos usuarios.
- Inicio y cierre de sesión.
- Acceso al formulario de productos mediante una sesión activa.
- Registro de productos por categorías.
- Validación de los campos del formulario.
- Mensajes de confirmación y de error.
- Almacenamiento de información en Supabase.
- Asociación de cada producto con el usuario que lo registró.

## Tecnologías utilizadas

- **Svelte 5:** desarrollo de la aplicación web.
- **TypeScript:** manejo de variables y funciones.
- **Bootstrap 5:** diseño y estilos de la interfaz.
- **Supabase:** autenticación de usuarios y almacenamiento de datos.
- **Vite:** ejecución de la aplicación en un entorno local.

## Requisitos previos

Para ejecutar correctamente el proyecto, se necesita:

- Node.js 24.
- npm (incluido en Node.js).
- Visual Studio Code.
- Un navegador web.
- Conexión a internet.
- Acceso a un proyecto de Supabase previamente configurado.

## Instalación y ejecución

### 1. Descargar el proyecto

Descargar el repositorio desde GitHub y descomprimir el archivo ZIP.

### 2. Abrir el proyecto

Abrir la carpeta del proyecto en Visual Studio Code y verificar que 
contenga el archivo `package.json`.

### 3. Verificar la conexión con Supabase

En el archivo `src/lib/supabase.ts` deben estar configuradas la URL 
y la clave publicable del proyecto de Supabase correspondiente.

### 4. Instalar las dependencias

Abrir la terminal de Visual Studio Code y ejecutar el siguiente comando:

```bash
npm install
```

### 5. Ejecutar la aplicación

Una vez instaladas las dependencias, ejecutar:

```bash
npm run dev -- --open
```

La aplicación se abrirá automáticamente en el navegador. Generalmente, 
estará disponible en la siguiente dirección:

http://localhost:5173

## Uso de la aplicación

1. Crear una cuenta mediante un correo electrónico y una contraseña.
2. Iniciar sesión con los datos registrados.
3. Seleccionar la opción de registrar productos.
4. Completar los campos solicitados en el formulario.
5. Presionar el botón Guardar producto.
6. Verificar el mensaje de registro exitoso.
7. Cerrar sesión al finalizar.

## Base de datos y seguridad

La información de los productos se almacena en la tabla `products` 
de Supabase. La aplicación utiliza la autenticación de usuarios y 
políticas de seguridad RLS para permitir que cada usuario autenticado 
registre productos asociados a su identificador.

## Autora
María Emilia Navarrete Ávila
Asignatura: Programación Web