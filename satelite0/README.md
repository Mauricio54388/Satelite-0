# Satélite 0 — PAMER-J
**Fundación Afro Crecemos · Localidad de Chapinero · Bogotá D.C.**

---

## Estructura del proyecto

```
satelite0/
├── index.html              ← Página principal (abre este archivo)
├── css/
│   └── styles.css          ← Todos los estilos
├── js/
│   └── main.js             ← Video scroll, QR, animaciones
└── assets/
    ├── video/
    │   └── bg-video.mp4    ← Video de fondo (controlado por scroll)
    └── img/
        ├── img1_sat_lejos.png
        ├── img2_sat_cerca.png
        ├── img3_colombia.png
        ├── img4_bogota_mapa.png
        ├── img5_chapinero.png
        ├── img6_bogota_aire.png
        └── qr-encuesta.png ← (agrega aquí tu QR cuando lo tengas)
```

---

## Cómo usar

1. Descarga toda la carpeta `satelite0/` completa
2. Abre `index.html` en tu navegador
3. **Todos los archivos deben estar juntos** — no muevas ninguno de carpeta

---

## Cómo agregar el video

El video `bg-video.mp4` ya está en `assets/video/`. El scroll lo controla:
- Al bajar el scroll → el video avanza
- Al subir → el video retrocede
- Funciona como una animación sincronizada con el desplazamiento

---

## Cómo agregar el QR de la encuesta

**Opción A (temporal):** Haz clic en la caja del QR en la página y sube la imagen desde tu celular o computador. Solo dura mientras el navegador esté abierto.

**Opción B (permanente):** Guarda tu imagen del QR como `assets/img/qr-encuesta.png` y en `index.html` reemplaza:
```html
<img id="qr-img" src="" alt="QR Encuesta Satélite 0">
```
por:
```html
<img id="qr-img" src="assets/img/qr-encuesta.png" alt="QR Encuesta Satélite 0" style="display:block;">
```

---

## Cómo agregar el video explicativo

En la sección de video de la página, pega el enlace de YouTube o Vimeo y haz clic en "Cargar video". O si quieres que aparezca automáticamente, en `index.html` busca `id="video-frame"` y reemplaza el contenido por:
```html
<iframe src="https://www.youtube.com/embed/TU_ID_AQUI"
        width="100%" height="100%" frameborder="0"
        allow="autoplay; encrypted-media" allowfullscreen
        style="position:absolute;inset:0;width:100%;height:100%;">
</iframe>
```

---

## Para publicar en internet

Sube toda la carpeta `satelite0/` a tu hosting o servidor. Puedes usar:
- **Netlify** (gratis): arrastra la carpeta y listo
- **GitHub Pages** (gratis): sube el repo y activa Pages
- **Tu propio servidor**: copia la carpeta via FTP

---

## Créditos
- Coordinación: Mauricio Alberto Buelvas Ramos
- Organización: Fundación Afro Crecemos
- Modelo: PAMER-J
- Localidad: Chapinero, Bogotá D.C., Colombia
- Inicio: 27 de febrero de 2026
