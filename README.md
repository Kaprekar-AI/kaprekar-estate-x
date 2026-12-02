# Kaprekar Estate.X

Sitio web de **Kaprekar Estate.X** — Real Estate Bridgers · Bizkaia.

Asesoría inmobiliaria privada en activos hoteleros, suelo, residencial singular y operaciones transfronterizas. Acceso por mandato.

## Estructura del proyecto

```
kaprekar-estate-project/
├── index.html          # HTML fuente (desarrollo)
├── css/
│   └── style.css       # CSS fuente (desarrollo)
├── js/
│   └── main.js         # JavaScript fuente (desarrollo)
├── assets/
│   └── images/         # Imágenes y recursos estáticos
├── build.js            # Script de build (minificación CSS/JS)
├── package.json        # Dependencias y scripts npm
├── .gitignore
└── README.md
```

## Comandos disponibles

| Comando | Descripción |
|---------|-------------|
| `npm install` | Instala dependencias de desarrollo |
| `npm run build` | Genera versión de producción minificada en `_build/` |
| `npm run dev` | Build + observación de cambios (watch mode) |
| `npm start` | Build + sirve `_build/` en `http://localhost:3000` |

## Despliegue

El build genera un sitio estático en `_build/` que se puede desplegar en cualquier hosting estático:

- **Netlify**: conectar el repo, directorio de publicación `_build/`
- **Vercel**: importar el repo, configurar output directory `_build/`
- **Cloudflare Pages**: subir `_build/` o conectar el repo
- **Cualquier servidor web**: copiar el contenido de `_build/` a la raíz del servidor

El sitio es un solo archivo HTML + CSS + JS, sin dependencias de servidor ni base de datos.

## Archivo original preservado

El monolito original (`Kaprekar Estate-X.html`) se conserva sin modificar en la carpeta principal de `10_website oficial/` como referencia.
