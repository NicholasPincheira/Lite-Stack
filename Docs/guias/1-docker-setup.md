# Guía de Uso de Docker

Esta guía explica cómo levantar el entorno de desarrollo utilizando Docker y Docker Compose.

## Prerrequisitos

- Tener instalado [Docker Desktop](https://www.docker.com/products/docker-desktop/) (o Docker Engine + Compose).

## Levantar el Entorno de Desarrollo

El proyecto está configurado para ejecutarse en un contenedor, sincronizando tus cambios locales en tiempo real.

1.  Abre una terminal en la raíz del proyecto.
2.  Ejecuta el siguiente comando:

    ```bash
    docker-compose up --build
    ```

    *   `--build`: Fuerza la reconstrucción de la imagen (útil si cambiaste dependencias en `package.json`).
    *   Si ya construiste la imagen anteriormente y solo quieres levantar el servicio, basta con `docker-compose up`.

3.  Espera a que termine la instalación y el inicio del servidor. Verás un mensaje indicando que Astro está listo.
4.  Abre tu navegador en: [http://localhost:4321](http://localhost:4321).

## Detener el Entorno

Para detener los contenedores, presiona `Ctrl + C` en la terminal donde corre el proceso, o abre una nueva terminal y ejecuta:

```bash
docker-compose down
```

## Solución de Problemas Comunes

-   **Puerto ocupado**: Si el puerto 4321 está en uso, modifica el archivo `docker-compose.yml` en la sección `ports` (ej. `"4322:4321"`).
-   **Permisos de archivos**: En Windows/WSL a veces hay problemas de sincronización. Docker Desktop maneja esto automáticamente, pero asegúrate de que la carpeta del proyecto esté compartida en la configuración de Docker.
-   **Nuevas dependencias**: Si instalas un paquete con `npm install` localmente, recuerda reconstruir el contenedor (`docker-compose up --build`) para que se instale también dentro del entorno Docker.
