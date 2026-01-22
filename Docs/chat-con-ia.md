Este es un proyecto que quiero que me ayudes a desarrollar

desarrollo moderno: máximo rendimiento (SEO), costo cero de infraestructura y escalabilidad.A continuación, presento el análisis y la hoja de ruta técnica para GestorPro.1. Resumen de Funcionalidades (Análisis de la Imagen)Basado en tu diagrama, el sistema se divide en tres pilares de gestión:Creador de Clientes: Base de datos de clientes (Nombre/Alias, Celular) para trazabilidad de pedidos y detalles por id_customer.Sistema de Pedidos (Core):Ingreso rápido de pedidos.Formulario con: Alias, Celular, Valor, Cantidad y Detalles adicionales (100 caracteres máx).Dashboard de visualización: Últimos 10 pedidos, pedidos atrasados, devoluciones y cambios.Creador de Productos: Gestión de inventario con SKU, Categorías (Ropa, Calzas, etc.), Colores, Tallas y Valor Neto.Front-End CMS: Generador de Landing Pages, plantillas modificables, módulos de analítica (WSP Analytics) y gestión de SEO (Search Console).2. Stack Tecnológico Propuesto (Capa Gratuita)Para cumplir con tu requerimiento de tecnología serverless y costo $0, esta es la mejor combinación:ComponenteTecnologíaRazónFrameworkAstroMejor SEO (Static Site Generation), permite hidratación parcial para componentes reactivos del CMS.Hosting FrontCloudflare PagesIntegración directa con GitHub, ancho de banda ilimitado en capa gratis y soporte para PWA.Base de DatosSupabaseLa mejor alternativa a Firebase. Es PostgreSQL (relacional, mejor que NoSQL para pedidos). Capa gratuita: 500MB, API REST/GraphQL automática.AutenticaciónSupabase AuthYa viene integrado con la DB. Permite manejo de roles y permisos fácilmente.Storage (Imágenes)Cloudflare R2 / CloudinaryCloudflare R2 (10GB gratis) o Cloudinary (mejor para optimizar imágenes de productos automáticamente).Backend / APIAstro EndpointsUsaremos las Edge Functions de Cloudflare para procesar la lógica de negocio sin servidor.PWA@vite-pwa/astroPlugin para convertir Astro en PWA con Service Workers y notificaciones Push.3. Infraestructura del Sistema4. Estructura de Proyecto y DockerPara el desarrollo local, usaremos Docker para asegurar que todos los desarrolladores (o tú mismo en diferentes máquinas) tengan la misma versión de Node y herramientas.Estructura de Carpetas Sugerida (Arquitectura por Capas)Plaintextgestorpro/
├── .cursorrules          # Reglas de Agent-Skills (Mejores prácticas)
├── docker-compose.yml
├── Dockerfile
└── src/                  # Proyecto Astro
    ├── components/       # Componentes reutilizables (UI)
    ├── layouts/          # Plantillas de página
    ├── lib/              # Clientes de servicios (supabaseClient.ts)
    ├── modules/          # Lógica por dominio (Pedidos, Clientes, Productos)
    │   ├── pedidos/
    │   ├── clientes/
    │   └── productos/
    ├── pages/            # Ruteo (Páginas del CMS y Landings)
    │   ├── api/          # Serverless Endpoints
    │   └── dashboard/    # Área protegida
    ├── services/         # Llamadas a APIs externas
    └── store/            # Estado global (Nanostores para Astro)
Configuración de DockerDockerfile:DockerfileFROM node:lts-slim

WORKDIR /app

# Instalamos dependencias globales necesarias
RUN npm install -g pnpm

# Exponer puerto de Astro
EXPOSE 4321

CMD ["pnpm", "dev", "--host"]
docker-compose.yml:YAMLservices:
  app:
    build: .
    volumes:
      - ./src:/app
      - /app/node_modules
    ports:
      - "4321:4321"
    environment:
      - NODE_ENV=development
    tty: true
5. Implementación de Reglas (Agent-Skills)Para implementar el entrenamiento de mejores prácticas:Descarga los archivos de reglas de Vercel Agent Skills.Crea un archivo .cursorrules en la raíz de tu proyecto.Copia el contenido de las reglas de React/TypeScript/Clean Code allí. Esto "entrenará" a tu IA local (Cursor u otros) para que el código generado siga patrones de alta calidad.6. Solución para Notificaciones Push y Servidor de ArchivosServidor de Archivos: Te recomiendo Cloudinary. Tienen un SDK de JavaScript excelente. Cuando subas una imagen de producto, Cloudinary te da una URL que ya viene optimizada (WebP, tamaño ajustado), lo cual es crítico para que tu PWA vuele en móviles.Push Notifications: Usaremos la Web Push API nativa. Los tokens de suscripción de los usuarios se guardarán en una tabla de Supabase. Cuando se cree un pedido, una Edge Function enviará la alerta al celular del administrador.