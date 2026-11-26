# Zona Kids · POS como PWA (GitHub Pages + Apps Script + Google Sheets)

## Arquitectura
- **GitHub Pages**: sirve la shell (index.html, manifest, sw.js, iconos). Es HTTPS, requisito para instalar la PWA.
- **Apps Script**: sigue siendo el backend y la interfaz real del POS (Code.gs, index.html, Logo.gs). Se muestra dentro de un iframe en la shell.
- **Google Sheets**: sin cambios. Misma estructura de hojas.

Code.gs e index.html **no requieren cambios funcionales**. `doGet()` ya envía `ALLOWALL` en X-Frame-Options, así que el iframe puede cargarlo.

## 1. Publicar el POS en Apps Script
1. En el editor: **Implementar > Nueva implementación > Aplicación web**.
2. Ejecutar como: **Yo**. Quién tiene acceso: **Cualquiera**.
3. Copia la URL que termina en `/exec`.
4. Para futuras versiones usa **Administrar implementaciones > Editar > Nueva versión** para no cambiar la URL.

## 2. Configurar la shell
Abre `config.js` y reemplaza la URL por la del paso 1.

## 3. Publicar en GitHub Pages
1. Crea un repositorio público, por ejemplo `zk-pos`.
2. Sube los archivos de esta carpeta (index.html, config.js, manifest.webmanifest, sw.js, icons/) en la raíz.
3. **Settings > Pages > Deploy from a branch > main / (root)**.
4. La app quedará en `https://TU_USUARIO.github.io/zk-pos/`.

Importante: `config.js` contiene la URL del Apps Script, no una credencial. La seguridad del POS sigue dependiendo de su login (usuario y contraseña) y de los perfiles.

## 4. Instalar
- **Android (Chrome)**: abre la URL. Aparece el banner "Instala la app", o usa el menú ⋮ > **Instalar aplicación**.
- **iPhone/iPad (Safari)**: abre la URL en **Safari** (no en Chrome). Toca **Compartir > Añadir a pantalla de inicio > Añadir**. El banner te muestra estos pasos.

## 5. Probar
1. Abre la URL en Chrome de Android y en Safari de iPhone. Verifica que el POS carga y que puedes iniciar sesión.
2. Instala la app y ábrela desde el icono. Debe abrirse sin barra del navegador.
3. Desactiva datos y recarga: debe aparecer "Sin conexión" y no mostrar datos viejos.
4. Vuelve a conectar y verifica que la venta de prueba se registra en la hoja.
5. En Chrome: DevTools > Application > Manifest y Service Workers, sin errores.
6. Lighthouse (Chrome): categoría PWA, instalabilidad.

## Limitaciones conocidas
- **Sin conexión no se vende.** La app no guarda ventas offline, por diseño, para no duplicar ni perder datos.
- **iOS** puede bloquear almacenamiento o cookies dentro del iframe. Si el login no se mantiene en iPhone, la alternativa es rediseñar la comunicación con el servidor, y lo evaluamos después de la prueba.
- Cada vez que cambies el código de Apps Script, usa **Nueva versión** para que el iframe apunte a la versión actualizada.
- Los iconos incluidos son provisionales (generados con "ZK"). Reemplázalos por el logo real en `icons/` manteniendo los mismos nombres y tamaños.
- Si cambias el contenido de la shell, sube el número de versión de `VERSION` en `sw.js` para que los navegadores descarguen la nueva versión.

## Lo que NO se cambió
Code.gs, Logo.gs, index.html del POS, la estructura de la hoja de cálculo, las funciones de Apps Script y los permisos.
