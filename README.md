# Rosa de los Vientos

Brújula para el teléfono: la rosa gira con el magnetómetro y una flecha marca **de dónde viene
el viento** en el lugar donde estás.

## Publicarla (hace falta HTTPS)

iOS solo da acceso a la brújula y a la ubicación en páginas servidas por HTTPS. Abrir el
`index.html` como archivo local **no alcanza**. Dos caminos:

- **Netlify Drop** — entrar a https://app.netlify.com/drop y arrastrar esta carpeta (o el .zip).
  Devuelve una URL al toque, sin configurar nada.
- **GitHub Pages** — crear un repo, subir estos archivos y activar Pages en Settings → Pages,
  rama `main`, carpeta `/ (root)`.

Después, en el iPhone: abrir la URL en **Safari** → botón compartir → **Añadir a pantalla de
inicio**. Queda como app a pantalla completa.

## Cómo funciona

- **Rumbo del teléfono.** En iOS se lee `webkitCompassHeading`, que da el rumbo respecto del
  **norte magnético**. Se compensa el giro de pantalla y se suaviza en el círculo (promediando
  senos y cosenos) para que el salto de 359° a 1° no haga girar la rosa de más.
- **Viento.** `current` y `hourly` de [Open-Meteo](https://open-meteo.com), sin clave ni cuenta.
  `wind_direction_10m` usa la convención meteorológica: es la dirección **desde la que sopla**,
  medida respecto del **norte geográfico**.
- **Declinación magnética.** Las dos referencias no son la misma, así que hay que corregir, y no
  es un detalle menor. El cálculo usa el modelo **WMM2025** (NOAA/NCEI y BGS) implementado en
  `wmm.js`, que corre entero en el teléfono, sin llamadas a ningún servicio.

El rumbo del viento se pasa a referencia magnética (`magnético = geográfico − declinación`) antes
de dibujarlo, y la carta se rota `−rumbo`. Así lo que queda arriba de la pantalla es lo que tenés
adelante.

## Por qué importa la declinación

| Lugar | Declinación |
|---|---|
| Buenos Aires | ~10° al **oeste** |
| Bariloche | ~6° al **este** |
| Ushuaia | ~12° al **este** |

El signo se da vuelta dentro del país: la línea agónica (declinación cero) cruza la Patagonia.
Sin corregir, en Buenos Aires la rosa erraría unos 10°, casi media porción de una rosa de 16.

## Verificación del modelo

`wmm.js` se contrastó contra valores publicados:

| Lugar | Calculado | Publicado |
|---|---|---|
| Ushuaia | +11,74° | +11,63° |
| Bariloche | +5,70° | +5,63° |
| Tokio | −7,89° | −7,9° |
| San Francisco | +12,95° | +13,2° |

Desvío máximo: 0,25°.

## Si la rosa no coincide con la realidad

Abajo de todo hay **Calibración fina**: un ajuste manual de ±30°. Un imán en la funda o estar
cerca de metal desvían el magnetómetro. También conviene mover el teléfono en forma de ocho,
que es como iOS recalibra la brújula.

## Archivos

| | |
|---|---|
| `index.html` | la app entera: carta, lógica y estilos |
| `wmm.js` | modelo geomagnético WMM2025 |
| `manifest.webmanifest`, `icon-*.png` | empaquetado para pantalla de inicio |

Datos de viento por Open-Meteo. Coeficientes WMM de NOAA/NCEI y BGS (dominio público).
