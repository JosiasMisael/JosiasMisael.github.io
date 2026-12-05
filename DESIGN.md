# Guía de diseño · Josías Tacám

Esta es la ruta visual y de tono de la página. Todo cambio nuevo debe seguirla.
Los valores viven como tokens en `src/styles/global.css` (bloque `@theme`). Si cambia un color o una fuente, cámbielo **ahí** y actualice esta guía.

**Dirección:** consultora + ingeniería + oscuro premium. Es ingeniería seria con un trato cercano. No es de juguete, no es "startup de IA" y no es una plantilla.

---

## 1. Paleta de colores

| Token (Tailwind) | Hex | Uso |
|---|---|---|
| `bg` | `#0D131C` | Fondo general de la página (azul marino noche) |
| `bg-alt` | `#111925` | Fondo de secciones alternas |
| `surface` | `#141C28` | Tarjetas, maquetas, terminal |
| `surface-hi` | `#1A2433` | Barras de título dentro de tarjetas o maquetas |
| `line` | `#263242` | Borde de tarjetas (1px) y divisores |
| `line-hi` | `#3A4656` | Borde del botón secundario, líneas 3D, bordes en hover |
| `ink` | `#EEF1F4` | Texto principal y titulares |
| `muted` | `#AAB4C2` | Párrafos y texto secundario |
| `dim` | `#8E99A8` | Etiquetas, notas y texto terciario |
| `mostaza` | `#E0A82E` | **Acento comercial** (ver reglas) |
| `accent` (petróleo claro) | `#5CC2B0` | **Acento técnico** (ver reglas) |

### Reglas de color (obligatorias)
- **Mostaza solo en tres cosas:** el antetítulo, la frase clave del titular (`.frase-clave`) y el botón principal. No se usa en íconos, fondos, 3D ni detalles.
- **Petróleo en detalles técnicos** (marcas `[ok]`, nodos y arcos 3D, palomitas, íconos de acento, foco de teclado, barra de progreso) **y para resaltar** (decisión del dueño, 4 dic 2026): una frase por título de sección en cursiva 400 con la clase `.resalta` (en `Seccion` use la prop `resalta="…"`), las palabras destacadas del manifiesto y alguna frase de beneficio en texto corrido. Máximo una frase resaltada por bloque, para que siga siendo nítido.
- **Reparto de acentos:** mostaza = el hero y la acción (antetítulo, frase clave del hero, botón principal); petróleo = lo que se quiere que el ojo lea primero en cada sección.
- **Prohibido:** degradados, sombras (`box-shadow`, `drop-shadow`), brillos, glow, bloom y fog de color.
- La profundidad se logra con bordes de 1px y con el cambio `bg` → `surface` → `surface-hi`.
- Nunca use colores sueltos en un componente: use siempre los tokens.

---

## 2. Tipografía

| Rol | Fuente | Peso | Dónde |
|---|---|---|---|
| Titulares y marca | **Fraunces** (`font-display`) | 500 | h1, h2, nombre en el encabezado. **Solo a 24px o más.** |
| Frase clave | Fraunces cursiva | 400 | Una frase por titular, en mostaza (`.frase-clave`) |
| Texto y botones | **Hanken Grotesk** (`font-sans`) | 400 / 500 / 600 | Párrafos, menú, botones, títulos de tarjeta |
| Etiquetas y código | **JetBrains Mono** (`font-mono`) | 400 / 500 | Antetítulos, terminal, etiquetas técnicas. Nunca en párrafos. |

### Medidas
- **Titular del hero:** 50px en escritorio, interlineado 1.06, tracking -0.02em.
- **Títulos de sección (h2):** `clamp(2rem, 3.8vw, 2.9rem)`, interlineado 1.08.
- **Antetítulo:** mono 13px en minúsculas, mostaza, con una línea de 24px a la izquierda.
- **Párrafo:** 17px, interlineado 1.55, color `muted`.
- **Fraunces nunca** va en párrafos, menús ni botones.

---

## 3. Componentes

- **Botón principal:** píldora (`rounded-full`), 48px de alto, fondo mostaza, texto `bg`, peso 600. Uno por pantalla. El texto es una acción concreta ("Solicite su propuesta").
- **Botón secundario:** solo texto subrayado, o píldora con borde 1px `line-hi`.
- **Tarjetas:** fondo `surface`, borde 1px `line`, radio 10–12px. Las de Servicios tienen la esquina superior derecha recortada.
- **Terminal y maquetas:** radio 12px, mono 13px, `[ok]` en petróleo. Datos de ejemplo siempre creíbles (quetzales, IVA, nombres genéricos).
- **Fondos de sección:** `<Seccion fondo="grid">` o `fondo="puntos"` (plano técnico). Como máximo una de cada tres secciones, para no saturar.
- **3D (Three.js):** solo líneas finas y nodos planos en `line-hi` y petróleo. Se carga diferido, tiene una imagen fija de respaldo y nunca tapa el texto.

- **Interactivos que venden:** Calculadora de ahorro (`Calculadora.astro`, tras "¿Le suena familiar?") y "Arme su solución" (`Armador.astro`, antes de Preguntas). Ambos usan controles nativos accesibles, resultados con `aria-live` y terminan en WhatsApp con el mensaje ya escrito. La calculadora siempre aclara que es una estimación.
- **Microinteracciones (inspiradas en Magic UI, adaptadas):** borde de tarjetas de Servicios que sigue al cursor (mancha petróleo nítida solo en el borde, nunca brillo), botón principal magnético (`data-magnetico`, máx. 6px, solo mouse) y cifras de los ejemplos que cuentan una vez al aparecer (`data-cuenta`).
- **Framework:** Astro + Motion. No se agrega React solo por una librería; los efectos de Magic UI / Smooth UI se reimplementan siguiendo esta guía.

---

## 4. Movimiento

- **Curvas:** `--ease-out` `cubic-bezier(0.23, 1, 0.32, 1)` para entradas y `--ease-in-out` para recorridos. Nunca `ease-in`.
- **Propiedades:** solo se animan `transform` y `opacity`. Nunca `scale(0)`.
- **Escalonados:** pasos distintos entre elementos (no un metrónomo). Las entradas ocurren una sola vez.
- **Grupos escalonados:** use `data-escalonar` en el contenedor y `data-item` en los hijos (lo anima Base.astro).
- **Entradas del hero:** clases `.entra`, `.enfoca` y `.aparece`.
- **Movimiento reducido:** por decisión del dueño se ignora. El interruptor está en `src/data/movimiento.ts`.
- **Trampa del minificador:** en las animaciones con scroll escriba las propiedades por separado (longhands) y ponga `animation-timeline` en una regla aparte con `:where()`.

---

## 5. Voz y contenido

- **Posicionamiento (decisión del dueño, 4 dic 2026):** aliado estratégico para el crecimiento de cada empresa, no un proveedor de tecnología. El software es el medio; el crecimiento del cliente es el proyecto. Se habla de metas, resultados, medir y mejorar juntos, y del acompañamiento después de lanzar ("me sumo a su negocio", "crecemos juntos").
- **A quién le habla:** dueños y gerentes de negocio, no a ingenieros.
- **Persona:** primera persona ("yo") y trato de **usted**. El "nosotros" se usa solo en sentido inclusivo, usted y yo como equipo ("construimos", "crecemos juntos"), nunca para aparentar una agencia.
- **Qué vendemos:** software a la medida, sitios web y tiendas en línea, aplicaciones móviles, integraciones, automatización, nube segura y modernización.
- **Qué no vendemos:** no se ofrece "construir SaaS para terceros", porque los productos SaaS son propios.
- **Cómo se persuade:** con beneficios de negocio (vender más, operar con menos esfuerzo, decidir con datos, crecer sin rehacer todo) y con promesas verificables (costo cerrado por etapa, entregas que se prueban, el código es suyo).
- **No se muestran** portafolio, clientes, testimonios ni cifras inventadas. Las gráficas ilustrativas dicen "ejemplo".
- **Se evitan** los superlativos vacíos ("las mejores soluciones", "líderes") y la jerga técnica visible (Kafka, Terraform, CI/CD…). Lo técnico se traduce a su resultado.
- **Una idea, un lugar (sin redundar):** cada sección dice algo distinto. Postura ("no vendo software y me voy") → solo en el manifiesto. Dolores → "¿Le suena familiar?" (con el resultado en una línea, sin nombrar el servicio). Frentes de crecimiento y razones para elegirme → "Un aliado". Herramientas → Servicios. Cómo se ve → Ejemplos. Método y seguimiento → "Cómo crecemos juntos". Objeciones (costo, tiempo, soporte) → Preguntas. Antes de agregar un texto, verifique que esa idea no esté ya en otra sección.
- **Mensaje que siempre está presente:** "software a la medida".
