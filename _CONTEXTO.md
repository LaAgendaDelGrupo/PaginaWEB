# WEB 2.0 · Contexto del proyecto

> Última actualización: **23/12/2026**
> Este archivo sirve para seguir el proyecto desde cualquier ordenador. Se actualiza al final de cada sesión de trabajo.
> No se publica en la web (empieza por «_»), pero **el repositorio de GitHub es público**: aquí nunca van contraseñas, tokens, PINs, claves de API ni datos privados.

---

## 1. Qué es esto

Web pública de **Grupo 2.0** (bares de copas, restaurante y discoteca en Madrid): **https://grupodospuntocero.com**

- Código: HTML + CSS + JS sin frameworks. Todo vive en esta carpeta.
- Repositorio: `github.com/LaAgendaDelGrupo/PaginaWEB` (rama `main`, **público**).
- Publicación: GitHub Pages. Cada `git push` a `main` publica en 1–2 minutos.
- Dominio en IONOS. Search Console dado de alta (propiedad de dominio).

## 2. Mapa de la carpeta

| Ruta | Qué es | ¿Se edita a mano? |
|---|---|---|
| `index.html` | Portada (español) | Sí |
| `locales/_generar.py` | **Generador** de casi todas las demás páginas | Sí: aquí se cambian textos, horarios, cartas |
| `locales/_fechas.json` | Fecha de «Horario e información revisados el…» de cada página de local (no se publica) | **No** (lo escribe el generador) |
| `locales/_festivos.json` | **Horarios especiales** (Navidad, festivos) por local y fecha. Tras cambiarlo, regenerar. Mandan sobre el horario normal en el «abierto ahora», la ficha de la portada, las páginas de local ES/EN y los datos para Google. Las fechas pasadas desaparecen solas | Sí |
| `festivos.js` | Los mismos horarios especiales, para la portada | **No** (generado) |
| `locales/<local>/` | Página de cada local (español) | **No** (generada) |
| `locales/index.html` | Todos los locales por zona | **No** (generada) |
| `en/`, `en/venues/<local>/` | Versión en inglés | **No** (generada) |
| `eventos/`, `en/events/` | Cenas de empresa y eventos privados (español e inglés) | **No** (generada) |
| `404.html`, `sitemap.xml` | Página de error y sitemap | **No** (generados) |
| `green-2-0/`, `contacto/`, `home/`… | Redirecciones de URLs de la web antigua (WordPress), lista `REDIRECCIONES` | **No** (generadas) |
| `og.jpg` | Imagen para compartir (1200×630). Dice «6 locales» desde el 30/11 (retocada; no hay archivo de origen) | Sustituir archivo |
| `traviesa/` | Desde el 30/11/2026, redirección a `traviesa.grupodospuntocero.com` (la web de La Traviesa la publica su agencia). Conserva los `?utm_…` | **No** (generada, en `REDIRECCIONES`) |
| `green/` | Landing de campañas de Green, hecha por su agencia (publicada el 23/12/2026). Va tal cual: sin generador, sin sitemap y sin enlaces desde la web (`noindex`). El menú del día lo lee de una hoja de Google de la agencia | **No**: los cambios los manda la agencia en una carpeta nueva |
| `menu/` | Menú del día por QR (herramienta interna). **Oculto desde el 11/11/2026:** no se publica (`exclude` en `_config.yml`); para reactivarlo, quitar `menu` de ahí | Sí |
| `cartas/` | Cartas originales (PDF/imagen). La de La Pequeña no se publica desde el 22/12/2026 (`exclude` en `_config.yml`) | Sustituir archivo |
| `fotos/<local>/1-4.webp`, `logos/` | Imágenes | Sustituir archivo |
| `_revision_diaria.py` | Revisión automática de la web (páginas, imágenes, redirecciones, HTTPS). La lanza cada día a las 9:00 la tarea programada «Revisión diaria de la web Grupo 2.0» de la app de Claude en este Mac, que manda el resultado por correo (no se publica) | Sí |
| `robots.txt`, `llms.txt` | Instrucciones para buscadores e IA | Sí |
| `CLAUDE.md`, `_CONTEXTO.md` | Instrucciones y contexto para Claude | Sí |

**Cómo regenerar:** desde esta carpeta, `python3 locales/_generar.py` (la fecha `lastmod` del sitemap se pone sola con la del día). Después, `git add -A && git commit -m "..." && git push`.

## 3. Locales (datos públicos)

| Local | Dirección | Tipo | Horario |
|---|---|---|---|
| Las Tablas 2.0 | C/ General Oraá, 26 | Bar de copas | J–S 20:00–02:00 |
| La Pequeña 2.0 | C/ General Oraá, 27 | Bar de copas (restaurante en pausa desde 03/11) | J–S 20:00–02:00 |
| La Chula 2.0 | C/ Claudio Coello, 116 (28006) | Bar de copas | J 20:00–03:00 · V–S 20:00–03:30 |
| La Peluquería 2.0 | Av. de Alberto Alcocer, 32 (28036) | Bar de copas | J–S 20:00–02:00 |
| La Traviesa 2.0 | C/ López de Hoyos, 7 | Restaurante y bar | L–X 08–17 · J–V 08–01 · S 18–01 · D cerrado |
| Green 2.0 | P.º de la Castellana, 40 bis | Restaurante, bar y discoteca | L–X 08–22 · J–V 08–06 · S 18–06 |

**Si cambia un horario o una dirección, hay que actualizarlo en cuatro sitios:**
1. `LOCALES` en `_generar.py`, y luego regenerar.
2. En `index.html`: `HORARIOS{}`, `D.<local>.hor`, la etiqueta `lc-tag` de la tarjeta del local y el JSON-LD de la cabecera.
3. `llms.txt`.
4. Si afecta a los textos, también la traducción en `EN` (en `_generar.py`).

Contacto público: WhatsApp 656 48 50 99 · hola@grupodospuntocero.com · Instagram @grupo_2.0 · TikTok @grupo2.0_

Marca: negro, rosa `#EF89B0`, fucsia `#e0477e`, cyan `#66c6e0` · Archivo Black + Montserrat · tono canalla, sarcástico, muy español.

## 4. Lo que está hecho (SEO)

- **Datos estructurados** (JSON-LD):
  - Organización y cada local con su horario.
  - Cartas de La Traviesa y Green como `Menu`, con platos y precios.
  - Migas de pan.
  - `Service` para eventos.
- **Páginas por local** en `/locales/<local>/`, con texto, horario, fotos, preguntas frecuentes, carta en texto (Traviesa y Green) y aviso «abierto ahora».
- **`/locales/`**: los 6 locales por zona (Salamanca, Chamartín, Castellana), una tabla de direcciones y horarios y 8 preguntas frecuentes generales («¿dónde tomar una copa en el barrio de Salamanca?», «¿qué cierra más tarde?», «¿qué abre de lunes a miércoles?»…) con `FAQPage`. Los horarios de las respuestas salen solos de `LOCALES` (función `hub_faq()`).
- **`/eventos/`**: cenas de empresa, cumpleaños, despedidas y menús de Navidad de 45–65 € en La Traviesa. Reserva en Komvo.
- **Inglés**: portada en `/en/`, locales en `/en/venues/<local>/` y eventos en `/en/events/` (desde el 19/11; textos en `EVENTOS_TIPOS`, `EVENTOS_LOCALES`, `EVENTOS_FAQ` y `EV_T`, con clave `es`/`en`).
  - Enlazadas con `hreflang` y botón ES/EN.
  - Los platos de la carta se quedan en español.
- **`sitemap.xml`** con fotos, `robots.txt` (bloquea `/menu/`), `llms.txt` y página 404 propia.
- **Redirecciones** de 16 URLs de la web antigua (WordPress) que Google seguía mostrando como 404 (p. ej. `/green-2-0/` → `/locales/green/`). Si aparece otra en Search Console > Indexación > «No se ha encontrado (404)», añadirla a `REDIRECCIONES` y regenerar.
- **GEO (respuestas de IA)**: coordenadas y código postal de los 6 locales también en el JSON-LD de la portada. En cada página de local, coordenadas exactas (`geo`, sacadas de las fichas de Google Maps) y fecha de revisión visible bajo el horario y en los datos para Google (`dateModified`). La fecha solo cambia cuando cambia el contenido de esa página.
- **Diseño**: modo día/noche en todas las páginas (preferencia compartida `g20theme`).
- **Rendimiento**: logos reducidos, animaciones solo en pantalla, sin `blur` ni `mix-blend-mode` en elementos animados.

## 5. Reglas al tocar la web

- **Generadas:** nunca editar a mano las páginas generadas; se cambia `_generar.py` y se regenera.
- **Al cambiar un texto de un local,** cambiar también su traducción inglesa (`EN` en `_generar.py`).
- **Al cambiar la carta impresa,** actualizar también `CARTAS` en `_generar.py`; el texto es lo que lee Google.
- **Logos nuevos:** reducirlos (máx. 1400×640) antes de subirlos.
- **Mayúsculas en GitHub:** distingue mayúsculas y minúsculas. Comprobar el nombre exacto de carpetas y archivos.
- **Píxeles de seguimiento:** si se añade Meta Pixel o GA4, actualizar la política de cookies y privacidad, que ahora dice que no hay cookies de seguimiento.
- **Claves y contraseñas:** nunca en la web ni en este archivo.
- **Probar en local:** servir la carpeta con un servidor estático y abrir `http://localhost:<puerto>`. En el Mac de oficina hay una configuración `pagina-web` en el puerto 8765.

## 6. Pendiente

**Del lado del cliente (hacer en Google o pedir a quien corresponda):**
- [x] Google Business (revisado 10/11): las 7 fichas enlazan a su página de local (Juanita a la portada), Juanita sale «cerrado temporalmente» y La Chula tiene el viernes hasta las 03:30. Green tiene dos fichas: «Green 2.0 Restaurante» y «Green 2.0 Discoteca».
- [ ] Google Business: horarios corregidos en Google el 10/11. Comprobar en unos días que se ven en Maps:
  - La Pequeña: ya se ve J–S 20:00–02:00 ✔
  - La Traviesa: aún salía el antiguo (J–V 8–02, S 19–02). Debe quedar L–X 08–17 · J–V 08–01 · S 18–01 · D cerrado.
  - Green: el bueno es el de su ficha de Google (L–X 08–22 · J–V 08–06 · S 18–06); la web se cambió a ese horario el 10/11. Green tiene dos fichas: Restaurante y Discoteca (J–S 23:30–06).
- [ ] Google Business: el enlace a la carta de La Traviesa y de Green no se ve aún en Maps (puede estar en revisión). Volver a mirar en unos días.
- [x] Search Console: «Validar corrección» de los 404 iniciada el 10/11. Google tarda hasta ~2 semanas; mirar el resultado en Indexación > «No se ha encontrado (404)».
- [x] Search Console (revisado 11/11): sitemap leído el 11/11 con las 17 páginas, sin errores. Indexadas la portada, `/locales/`, `/eventos/`, `/traviesa/`, las 6 páginas de local en español, `/en/` y 5 de las 6 páginas de local en inglés. Pedida la indexación de `/en/venues/green/` (la única que Google no conocía).
- [x] Search Console (18/11): La Traviesa ya sube. Posición media 10–16/11: «la traviesa madrid» 4,6 · «restaurante la traviesa» 5,6 · «bar la traviesa madrid» 3,1 (el 11/11: 8,3 / 10,4 / 15,1).
- [x] Search Console: `/en/events/` indexada (comprobado 30/11).
- [ ] Search Console: `/locales/green/` ya tiene 129 clics/semana (22–28/11, posición 4,9), casi todos por el nombre. En las búsquedas por zona sigue con 0 clics: «discotecas barrio salamanca» 3,2 · «discoteca barrio salamanca» 4,9 · «discoteca castellana» 4,2 · «discoteca en serrano» 2,0 · «discoteca juan bravo» 1,0. Volver a mirar a mediados de diciembre.
- [ ] Search Console: la validación de los 404 sigue en curso (20 URLs el 30/11, antes 23; 11 redirecciones ya vistas, antes 7). Todas las URLs antiguas redirigen bien hoy; Google aún no las ha vuelto a rastrear (sus fechas son de antes del 10/11). `/green-2-0/#events` aún tuvo 727 impresiones y 4 clics en la semana 22–28/11 (posición 3,4). Revisar a mediados de diciembre.
- [x] Search Console: `/en/venues/green/` ya indexada (comprobado 12/11). Ya están en Google las 17 páginas del sitemap. Los «404» que quedan son archivos del WordPress antiguo (`wp-content/…`); es normal, desaparecerán solos.
- [x] Códigos postales: Claudio Coello 116 → 28006, Alberto Alcocer 32 → 28036 (puestos el 19/11). La calle es oficialmente «Avenida de Alberto Alcocer»: la web lo dice así desde el 19/11; conviene que Google Business coincida.
- [x] URL del canal de WhatsApp: ya está puesta en la portada (sección Contacto).
- [x] Datos fiscales del aviso legal: ya están en la portada (Aviso legal y Privacidad).
- [x] Prensa: emails enviados a Time Out Madrid, Madrid Secreto y Guía del Ocio (10/11). Si publican algo, añadir «Nos han mencionado en…».

**Juanita 2.0 (fuera del grupo desde el 30/11/2026):**
- [x] Google Business (30/11): quitados de la ficha de Juanita la web, el teléfono y el WhatsApp del grupo (pendientes de que Google los apruebe). Revisadas las demás fichas: ninguna menciona a Juanita ni «7 locales».
- [x] Google Business (30/11): ficha de Juanita quitada de la cuenta, sin marcarla «cerrada permanentemente», para que el nuevo dueño pueda reclamarla. Ya no la gestionamos.
- [ ] Otras cuentas a su nombre: Instagram de Juanita, Fourvenues y cualquier otra que apunte a Grupo 2.0.
- [ ] Search Console, en enero: comprobar que `/juanita-2-0/` (ya da 404) deja de salir.

**Agencias:**
- [x] La Traviesa: su agencia publicó `traviesa.grupodospuntocero.com` con SSL. El 30/11 `/traviesa/` pasó a redirigir allí, salió del sitemap y todos los enlaces (páginas de La Traviesa ES/EN, `/eventos/`, `/en/events/`, `llms.txt`) apuntan al subdominio.
- [ ] Search Console, mediados de diciembre: comprobar que `/traviesa/` sale como «Página con redirección» y deja de competir con el subdominio (el 30/11: 1.197 impresiones, 5 clics, posición 10).
- [x] Green: la agencia mandó la landing corregida el 23/12; revisada y publicada en `/green/`. Políticas de privacidad y cookies de la portada actualizadas (formulario, Meta, Tag Manager, Fourvenues).
- [ ] Green, la agencia se encarga de todo (decidido el 23/12): contactos del formulario, menú semanal, incidencias. Falta su revisión final en la dirección definitiva antes de activar campañas en enero.
- [ ] Green, avisar a la agencia: el menú del lunes sigue vacío y, al enviar el formulario, no sale el confeti (`confettiFrom` no está definida en `green.js`; no afecta al envío).
- [ ] Green: si más adelante se añade Google Analytics o Google Ads, actualizar la política de cookies.

**GEO (para salir en las respuestas de IA), revisado el 18/11:**
- [ ] Google Business de cada local: rango de precio por persona, descripción, atributos («bueno para grupos», «música», «reservas») y contestar reseñas. Es de donde la IA de Google saca horarios y precios.
- [x] Datos dados el 19/11: copa 8 € de media en los bares, 20 € por persona en La Traviesa y Green, música comercial en todos, grupo nacido en 2020. Puesto en el bloque «En resumen» de cada página de local (ES/EN), `priceRange` de cada local, `foundingDate` en la portada, una pregunta de precios en `/locales/` y «Datos rápidos» en `llms.txt`. Si cambian, se tocan `FUNDADO`, `PRECIO_COPA`, `PRECIO_PERSONA` y `MUSICA` en `_generar.py` y los `priceRange` de `index.html`.
- [ ] Presencia fuera de la web: Privateaser, Tripadvisor, listas tipo Time Out / DiscoMadrid, prensa. La IA de Google cita esas fuentes en «bares de copas barrio de Salamanca» y «discoteca barrio de Salamanca».
- [ ] La IA de Google, al buscar «qué es Grupo 2.0», aún nombra Juanita como local abierto (el año 2020 es correcto). Desde el 30/11 `llms.txt` dice que Juanita ya no forma parte del grupo. Volver a mirar en enero.

**Fiestas 2026/27 (dado el 22/12; en `locales/_festivos.json`):**
- Los cuatro bares cierran el 24 y 31/12 y el 1/1 (confirmado).
- Las Tablas y La Pequeña abren 25 y 26/12, 2/1 y 5/1. La Chula, 26/12, 2/1 y 5/1. La Peluquería, 26/12 y 2/1. Green, 24/12 (12:00–19:00 y 00:00–06:00), 26/12, 31/12 (desde las 00:30), 2/1 y 5/1; horas sacadas de Fourvenues.
- La Traviesa: 24/12 hasta las 19:00 como tarde; 25 y 26/12 cerrada; 28–31/12 abierta; 1 y 2/1 cerrada; 5/1 hasta las 17:00; 6/1 cerrada.
- Horas sin confirmar: descartado por el usuario (22/12); la web se queda como está.
- Horarios de fiestas en Google Business: descartado por el usuario (22/12), no volver a pedirlo.
- [x] Reservas online de La Traviesa cerradas (22/12): cena del 24, 25 y 26/12, 1, 2 y 6/1. Además ya había en Ágora un cierre «Navidades» del 24/12 al 3/1 que bloquea todo, también del 28 al 31/12, cuando el local abre: decidir si se reabre.
- [ ] Ágora deja reservar comida los sábados (13:30–15:30), pero la web dice que La Traviesa abre los sábados a las 18:00: aclarar cuál es el bueno.

**Ideas propuestas, sin hacer:**
- Página de Nochevieja de Green (falta confirmar fiesta y precios en Fourvenues).
- Si el personal habla inglés, decirlo en la versión inglesa.
- Página «Nos han mencionado en…» cuando salga algo en prensa.

## 7. Historial de sesiones

- **03/11/2026:**
  - Auditoría SEO, datos estructurados, robots, sitemap y llms.txt.
  - Páginas por local.
  - Rendimiento.
  - Landing de La Traviesa.
  - Ágora (reservas de La Traviesa) y Fourvenues (entradas de Green).
- **04/11/2026:**
  - Páginas de local con la estética de la portada y modo día/noche.
  - Viernes de La Chula hasta las 03:30.
  - Cartas en texto y página `/eventos/`.
  - Carta definitiva de Green.
  - Emails de prensa.
  - Página `/locales/`, 404 y sitemap con fotos.
  - Versión en inglés.
- **10/11/2026:**
  - Carpeta renombrada de «Pagina Web» a «WEB 2.0».
  - Creados este contexto y `CLAUDE.md`.
  - Emails de prensa enviados; carpeta de borradores eliminada.
  - Revisadas las fichas de Google Business: webs, Juanita y La Chula bien; corregidos horarios de La Pequeña, La Traviesa y Green en Google.
  - Search Console (semana 2–8/11): 200 clics, 3.810 impresiones, posición media 5,9; impresiones diarias de ~200 a ~800. 14 páginas indexadas.
  - Redirecciones de 16 URLs antiguas de WordPress (la de Green tenía 744 impresiones en la semana).
  - Green: lunes a miércoles pasa a 08:00–22:00 en toda la web (portada, datos para Google, páginas ES/EN, /locales/ y llms.txt).
- **11/11/2026:**
  - Revisión de código: 37 páginas sin enlaces rotos; generador y portada revisados.
  - Corregidas las etiquetas de horario de la portada: La Traviesa «L–M» → «L–X» (tarjeta y ficha) y Green «L–M 08–17» → «L–X 08–22».
  - Inglés: la carta de Green decía «20:00 to 00:00»; ahora «20:00 to 06:00», como en español.
  - Portada: tema día/noche aplicado antes de pintar (sin parpadeo) y almacenamiento del navegador protegido, para que la página no se rompa si está bloqueado.
  - Política de cookies: menciona también el sessionStorage de la animación de entrada.
  - Quitado de Juanita el enlace a un evento de Fourvenues ya pasado.
  - `menu/supabase_setup.sql` → `menu/_supabase_setup.sql` (ya no se publica en la web).
  - Sitemap con la fecha del día automática.
  - Revisión fusionada y publicada en `main`.
  - Franja «En directo» de la portada: solo salen los locales abiertos ahora mismo (antes salían también los cerrados con «Abre mañana…»). Si no hay ninguno abierto, sale «Ahora mismo descansamos».
  - Search Console revisado con la usuaria (213 clics en la semana; 14 páginas indexadas y casi todas las nuevas ya dentro). Solicitada la indexación de `/en/venues/green/`.
  - Menú del día (`/menu/`) oculto: ya no se publica, aunque los archivos siguen en la carpeta.
  - Desde hoy se publica directamente: cada cambio comprobado se sube a `main` sin rama ni PR (regla 5 de `CLAUDE.md`).
  - SEO de La Traviesa (datos de Search Console 2–9/11: 49 clics, 946 impresiones; sale 2.º–4.º buscando «la traviesa 2.0», pero 8.º–15.º en «la traviesa madrid», «restaurante la traviesa» o «bar la traviesa madrid»). Reforzada su página ES/EN:
    - título con «Madrid»;
    - descripción con comidas de trabajo, tapas y cenas de empresa;
    - párrafo nuevo sobre la cocina;
    - dos preguntas frecuentes nuevas (qué se come; comida de trabajo / cena de empresa);
    - en los datos para Google, `alternateName` («La Traviesa», «Traviesa 2.0», «La Traviesa Madrid») y `servesCuisine`.
    Campos nuevos opcionales del generador: `alt_nombres` y `cocina`.
  - 12/11: pedida en Search Console la reindexación de `/locales/la-traviesa/` y `/en/venues/la-traviesa/` (las dos ya estaban indexadas; es para que lea el texto nuevo).

- **18/11/2026:**
  - Revisión de SEO en Search Console. Semana 10–16/11 frente a la anterior: 281 clics (+35 %), 4.810 impresiones (+18 %), CTR 5,8 %, posición media 5,6. Desde el 2/11: 494 clics y 9.070 impresiones.
  - 18 páginas indexadas (antes 14); Google ya ha visto 7 redirecciones.
  - El 99 % de los clics vienen de búsquedas con el nombre de un local o del grupo. Solo 5 clics de búsquedas genéricas en 28 días.
  - SEO de Green para búsquedas de discoteca por zona («discotecas barrio Salamanca», «discoteca en Serrano», «discoteca Castellana / Juan Bravo»), donde aún salía la URL antigua `/green-2-0/` con 0 clics. Página ES/EN:
    - título: «Discoteca y restaurante en la Castellana, barrio de Salamanca»;
    - descripción con Juan Bravo y barrio de Salamanca;
    - párrafo nuevo sobre la discoteca y la zona (Juan Bravo, metro Rubén Darío, Serrano);
    - tres preguntas nuevas (cómo llegar, qué días abre la discoteca, cenar y quedarse);
    - `alternateName` en los datos para Google: Green Madrid, Green Discoteca, Green Castellana, Green Social Club 2.0.
  - Pedida en Search Console la reindexación de `/locales/green/` y `/en/venues/green/`.
  - Revisión GEO: los buscadores de IA (OAI-SearchBot, PerplexityBot, Claude-SearchBot) pueden entrar y el contenido se lee sin JavaScript. En los resúmenes con IA de Google de búsquedas genéricas no salimos todavía.
  - Añadidos a las páginas de local (ES/EN): coordenadas (`geo`) y fecha de revisión visible + `dateModified`, guardada en `locales/_fechas.json`.
- **19/11/2026:**
  - Menú: más espacio entre el logo y LOCALES.
  - SEO/GEO: códigos postales que faltaban, «Avenida de Alberto Alcocer», coordenadas en la portada y preguntas frecuentes en `/locales/`.
  - «En resumen» en cada página de local con precio medio, música, horario, dirección y reservas; año de fundación 2020.
  - Search Console: pedida la indexación de `/en/events/` (nueva), `/locales/` y `/eventos/`.
  - Versión inglesa de eventos en `/en/events/`, enlazada con hreflang, menú inglés, sitemap y `llms.txt`; preguntas de eventos con `FAQPage`.
  - Revisión diaria automática: `_revision_diaria.py` + tarea programada en la app de Claude (cada día ~9:00, correo con «todo funciona» o lo que falla). Solo corre si la app está abierta en este Mac; si estaba cerrada, se ejecuta al abrirla.
- **30/11/2026:**
  - Revisión de Search Console. Semana 22–28/11: 849 clics, 8.760 impresiones, CTR 9,7 %, posición media 5,4 (la propiedad incluye el subdominio de La Traviesa, que se lleva 351 clics; sin él, ~500 clics frente a 281 la semana 10–16/11).
  - Páginas con más clics: subdominio Traviesa 351 · `/locales/la-traviesa/` 167 · `/locales/green/` 129 · `cartas/traviesa.pdf` 96 · La Chula 29 · La Peluquería 28 · portada 25 · Las Tablas 22.
  - 19 páginas indexadas; `/en/events/` ya dentro. 404 en validación: 20 URLs.
  - `traviesa.grupodospuntocero.com` ya está publicado con SSL por su agencia. `/traviesa/` redirige ahora al subdominio (entrada en `REDIRECCIONES`), fuera del sitemap, y los enlaces de la web y `llms.txt` apuntan allí.
  - `pagina_redireccion()` admite destinos con dominio completo y conserva los parámetros de la URL (`?utm_…`).
  - **Juanita 2.0 deja el grupo (30/11).** Quitada de la portada: tarjeta, punto del menú lateral, cinta de nombres, pie, ficha (`D`), `HORARIOS`, `NOMBRES`, `KV_SLUG`, aviso legal y estilos. Portada con «6 locales» (numeración 01–06 / 06; Green pasa a diseño `alt` para seguir alternando). Borradas sus fotos y su logo. `llms.txt` dice que ya no forma parte del grupo. La redirección `/juanita-2-0/` → portada se mantiene. El mecanismo `D.<local>.closed` sigue disponible para otros cierres temporales.
  - Limpieza total de Juanita (a petición): numeración 01–06 / 06 en las páginas de local (ES/EN), `og.jpg` con «6 locales», borrada la redirección `/juanita-2-0/`, quitada la mención de `llms.txt` y Juanita fuera de la herramienta del menú del día (`menu/`).
  - Google Business: fichas repartidas en dos grupos de la cuenta. «Sin agrupar»: Green Discoteca, Green Restaurante, La Chula, La Traviesa (y un duplicado de La Traviesa). «GRUPO 2.0»: Las Tablas, La Pequeña, La Peluquería y Bar La Cresta 2.0.
  - Ficha de Juanita quitada de la cuenta de Google Business (sin marcarla cerrada). Antes se le quitaron la web, el teléfono y el WhatsApp del grupo.
  - Portada: «6 razones para no volver a casa» (y contador 06), «Locales activos» 6, «Somos seis historias» y «6+ locales en Madrid» (antes decían 7).
- **22/12/2026:**
  - Carta de La Pequeña retirada: ya no estaba enlazada, pero el archivo `cartas/pequena.webp` seguía accesible.
  - Horarios de fiestas en la portada, las páginas de local ES/EN y los datos para Google (`specialOpeningHoursSpecification`), con un sistema nuevo reutilizable (`locales/_festivos.json`).
  - Recibida y revisada la landing de Green de su agencia; pendiente de sus correcciones.
  - Revisión completa de la web: 17 páginas, 117 enlaces y archivos, horarios, datos para Google, fichas y vista móvil, sin errores. Corregidos dos textos de la portada: «brunch de los domingos» (ningún local abre en domingo) y «6+ locales» → «6».
  - Próxima sesión: ver qué contesta la agencia de Green y seguir con su landing.
- **23/12/2026:**
  - Landing de Green corregida por su agencia: comparada con la anterior y probada en local (teléfono, aforo, enlaces legales, casillas de cookies, errores del formulario con respuestas simuladas, Fourvenues y móvil). Publicada en `/green/`.
  - Políticas de privacidad y cookies de la portada actualizadas para incluir la landing.
  - La revisión diaria comprueba también `/green/`.
