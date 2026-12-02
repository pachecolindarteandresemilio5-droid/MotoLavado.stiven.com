# Prompts para generar las imágenes en Higgsfield

Genera estas imágenes en **higgsfield.ai** y luego pídeme que las traiga: desde Claude Code
puedo leer tu historial de generaciones, descargarlas a `assets/img/` y cablearlas en `config.js`.

## Ajustes recomendados

| Tipo de imagen | Modelo | Formato | Ajustes |
|---|---|---|---|
| Producto sobre fondo limpio (hero y catálogo) | **GPT Image 2.6** (`gpt_image_2_6`) | `1:1` | quality `high`, resolution `2k`, background `opaque` |
| Escenas de cocina (galería) | **GPT Image 2.6** o **Nano Banana Pro** | `4:5` | resolution `2k` |
| Alternativa más plana y predecible para producto | **Recraft V4.1** | `1:1` | model_type `utility`, background_color `#F2EDE4` |

> Con 10 créditos del plan free no alcanza para las 19 imágenes. Empieza por la del hero y las
> 6 de la galería, que son las que más pesan en la conversión.

## Bloque de estilo (añádelo al final de CADA prompt)

```
Shot on a seamless warm off-white backdrop (#F2EDE4 to #E7E0D4), soft diffused studio
lighting from above, subtle contact shadow under the object, no props unless specified,
no text, no logos, no watermark, centered composition, sharp focus, photorealistic
e-commerce catalog photography, 50mm lens look.
```

---

## 1. Hero — `assets/img/hero-product.jpg` · 1:1

```
Professional product photograph of a modern digital air fryer, matte black body with a
brushed stainless accent, 6.5 litre pull-out basket, illuminated touchscreen control panel
on the front, three-quarter front view, slightly above eye level.
```

## 2. Galería — formato 4:5

**`gallery-01.jpg` · Vista frontal**
```
Straight-on front view of a modern black digital air fryer, the touchscreen control panel
glowing softly with temperature and timer readouts, fine brushed texture visible on the
housing, tight product framing.
```

**`gallery-02.jpg` · Canasta extraíble**
```
Close-up of the pull-out basket of a black digital air fryer, basket halfway out, showing
the non-stick dark grey crisping tray and removable divider, clean and empty, shallow depth
of field on the basket handle.
```

**`gallery-03.jpg` · En tu mesón**
```
A modern black digital air fryer sitting on a light oak kitchen countertop in a bright
minimal kitchen, white cabinets softly out of focus behind, morning daylight from the left,
wide framing that shows how little counter space it takes.
```

**`gallery-04.jpg` · Resultados**
```
Overhead view of golden crispy french fries and roasted chicken thighs in the open basket of
a black air fryer, steam rising, crisp golden crust, no oil pooling, appetising food
photography, natural daylight.
```

**`gallery-05.jpg` · Uso diario**
```
A hand sliding the basket into a black digital air fryer on a kitchen counter, a plate of
vegetables waiting beside it, warm evening kitchen light, candid everyday cooking moment,
shallow depth of field.
```

**`gallery-06.jpg` · Para la familia**
```
A family dinner table seen from above with a serving of air-fried chicken and potatoes in
the centre, four plates around it, the black air fryer visible at the edge of the frame on
the counter behind, warm inviting light.
```

## 3. Catálogo — formato 1:1, uno por producto

**`cat-espresso.jpg`** — `Compact home espresso machine in stainless steel and matte black, portafilter locked in the group head, steam wand on the right, a small white cup underneath with fresh crema, front three-quarter view.`

**`cat-blender.jpg`** — `High-power countertop blender with a thick tempered glass jug, black base with a single control dial, six-blade assembly visible through the glass, three-quarter view.`

**`cat-multicooker.jpg`** — `Electric multi-function pressure cooker, 6 litre, stainless steel body with a black lid and a digital control panel with program buttons, lid closed, front three-quarter view.`

**`cat-kettle.jpg`** — `Gooseneck electric kettle in matte black with a long thin curved spout, temperature control base with a small digital display, side three-quarter view.`

**`cat-mixer.jpg`** — `Stand mixer with a tilt-head, cream coloured body, polished stainless steel 5 litre bowl attached, wire whisk fitted, side three-quarter view.`

**`cat-robot.jpg`** — `Round robot vacuum cleaner in white with a raised lidar turret on top and a dark bumper strip, seen from a high three-quarter angle on a plain surface.`

**`cat-arepera.jpg`** — `Electric arepa maker / contact griddle, closed, glossy black housing with a chrome handle and a red indicator light, round griddle shape, front three-quarter view.`

**`cat-pans.jpg`** — `Set of three non-stick frying pans with speckled dark grey granite coating and matte black handles, neatly stacked and slightly fanned out, three-quarter view.`

**`cat-organizer.jpg`** — `Pull-out kitchen cabinet organiser in chrome wire with two tiers of spice jars and a rotating spice carousel, shown isolated as a product, three-quarter view.`

**`cat-scale.jpg`** — `Slim digital kitchen scale with a tempered glass platform and a small LCD display showing a weight reading, seen from a high three-quarter angle.`

**`cat-grinder.jpg`** — `Conical burr coffee grinder in matte black with a clear bean hopper on top and a grind-size dial on the side, front three-quarter view.`

**`cat-water.jpg`** — `Countertop water purifier and dispenser in white and grey with a tap at the front and a visible filter cartridge section, front three-quarter view.`

## 4. Imagen para compartir — `og-image.jpg` · 16:9

```
A modern black digital air fryer placed slightly left of centre on a warm off-white seamless
backdrop, generous empty space on the right side of the frame for text overlay, soft studio
lighting.
```

---

## Después de generarlas

Pídeme: **"ya generé las imágenes en Higgsfield, tráelas"**. Yo las descargo, las recorto al
formato correcto, las optimizo y actualizo las rutas en `config.js`.

Si prefieres hacerlo tú: guarda cada archivo en `assets/img/` con el nombre que aparece arriba
y no hay que cambiar nada más, porque `config.js` ya apunta a esos nombres.

## Importante

Estas imágenes son **ilustrativas**, no fotos del producto que vende el vendedor de Mercado
Libre. Para la foto principal y la galería es preferible usar las fotos reales de la
publicación: si el comprador recibe algo distinto a lo que vio, se traduce en reclamos y en
reputación, no solo en una foto más bonita. Las generadas funcionan bien para ambientes,
secciones de apoyo y la imagen de compartir.
