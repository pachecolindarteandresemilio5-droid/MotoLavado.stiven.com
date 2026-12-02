# Prompts de ambiente para Higgsfield

**Qué se genera aquí y qué no.**

| Imagen | De dónde sale |
|---|---|
| Foto principal del producto (`product.image`) | **De tu publicación de Mercado Libre.** No generada. |
| Galería del producto (`gallery`) | **De tu publicación de Mercado Libre.** No generada. |
| Fotos del catálogo (`catalog[].image`) | **De cada publicación de Mercado Libre.** No generadas. |
| Ambiente (`ambience.images`) | Generadas con Higgsfield. Dan acabado visual, no muestran el producto. |
| Imagen de compartir (`og-image.jpg`) | Generada, ambiente genérico de cocina. |

La razón: una foto generada de un producto que no es exactamente el del vendedor crea una
expectativa que la entrega no cumple. Eso son reclamos y reputación, no estética. El ambiente,
en cambio, no promete nada concreto: solo hace que la página se vea cuidada.

---

## Ajustes recomendados

| Para | Modelo | Formato | Ajustes |
|---|---|---|---|
| Ambiente de cocina | **GPT Image 2.6** (`gpt_image_2_6`) | `4:3` (la primera) y `3:4` (las otras dos) | quality `high`, resolution `2k` |
| Alternativa | **Nano Banana Pro** (`nano_banana_pro`) | igual | resolution `2k` |
| Banda única a todo lo ancho | GPT Image 2.6 | `21:9` | quality `high`, resolution `2k` |

> Con 10 créditos del plan free alcanza para muy pocas. **Empieza por una sola**: con una
> imagen la sección sale como banda ancha y ya se ve bien. Las otras dos son opcionales.

## Bloque de estilo — añádelo al final de CADA prompt

```
Warm natural daylight, soft shadows, warm off-white and oak palette (#F2EDE4, #E7E0D4,
light oak wood), calm minimal styling, no people's faces, no text, no logos, no brand
names, no watermark, editorial interior photography, 35mm lens look, photorealistic.
```

---

## Los tres prompts

### 1 · `assets/img/amb-01.jpg` — formato `4:3` (o `21:9` si solo haces una)

```
A bright minimal kitchen in the morning, light oak countertop with a clear uncluttered
surface, white cabinets, a small ceramic bowl of lemons and a folded linen cloth, sunlight
falling across the counter from a window on the left, nothing plugged in, calm and airy.
```

### 2 · `assets/img/amb-02.jpg` — formato `3:4`

```
Close-up of a tidy kitchen countertop corner in warm light, a wooden cutting board leaning
upright, a stoneware mug and a linen towel on a rail, shallow depth of field, warm neutral
tones, nothing crowded.
```

### 3 · `assets/img/amb-03.jpg` — formato `3:4`

```
A home dinner table set for two on a weekday evening, simple ceramic plates and water
glasses, warm lamp light from above, a kitchen softly out of focus in the background,
unstyled and lived-in, seen from a low three-quarter angle.
```

### Extra · `assets/img/og-image.jpg` — formato `16:9`

```
A warm minimal kitchen counter seen from the side, light oak surface with soft morning light,
generous empty space on the right half of the frame for a text overlay, nothing on the
counter except a linen cloth.
```

---

## Cómo las conecto a la página

En `config.js`, dentro de `ambience`, descomenta y ajusta las rutas:

```js
ambience: {
  eyebrow: "Así se ve en casa",
  title: "Una cocina que funciona mejor con menos aparatos.",
  text: "No es tener más cosas: es tener las que usas de verdad. Eso es lo que filtramos.",
  images: [
    { image: "assets/img/amb-01.jpg", caption: "Cocina de mañana" },
    { image: "assets/img/amb-02.jpg", caption: "Mesón despejado" },
    { image: "assets/img/amb-03.jpg", caption: "Cena de martes" },
  ],
},
```

- **`images` vacío** → la sección entera desaparece de la página. Es el estado por defecto.
- **1 imagen** → banda a todo lo ancho (21:9).
- **2 imágenes** → dos columnas iguales.
- **3 imágenes** → la primera grande a dos columnas, las otras dos verticales al lado.

El texto (`eyebrow`, `title`, `text`) se edita ahí mismo. La sección se coloca entre los
beneficios y la galería del producto.

## Después de generarlas

Pídeme: **"ya generé las imágenes de ambiente, tráelas"**. Desde Claude Code puedo leer tu
historial de generaciones de Higgsfield, descargarlas a `assets/img/`, recortarlas al formato
correcto, optimizarlas y dejar `config.js` apuntando a ellas.

Si prefieres hacerlo tú: guárdalas en `assets/img/` con los nombres de arriba y descomenta las
líneas de `images`. No hay que tocar nada más.
