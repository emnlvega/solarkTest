---
version: alpha
name: SOLARK.MX
description: Ingeniería fotovoltaica arquitectónica, sistemas BESS C&I y simulación tarifaria CFE para clientes residenciales e industriales en México.
colors:
  ground: "#090A0C"
  surface: "#111317"
  elevated: "#181B20"
  ink: "#F3F1EB"
  muted: "#A4A096"
  signal: "#D4AF37"
  signal-bright: "#F0D78C"
  grid-signal: "#58B4D1"
typography:
  display:
    fontFamily: Outfit
    fontSize: clamp(2.75rem, 5.4vw, 4.85rem)
    fontWeight: 800
    letterSpacing: -0.02em
  body:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    lineHeight: 1.6
  mono:
    fontFamily: JetBrains Mono
    fontSize: 0.82rem
    lineHeight: 1.4
rounded:
  sm: 0px
  md: 0px
spacing:
  sm: 0.75rem
  md: 1.5rem
  lg: 4.25rem
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ground}"
    rounded: "{rounded.sm}"
    padding: 0.82rem 1.4rem
---

## Overview

SOLARK.MX es la plataforma comercial y de ingeniería fotovoltaica de SolarK (y su alianza industrial Grupo 6 × SolarK para sistemas BESS en Baja California), dirigida a propietarios residenciales en tarifa DAC, naves industriales, maquiladoras y comercios en México.

El lenguaje visual proviene del mundo físico de la obra eléctrica: tableros de transferencia en acero negro mate, barras colectoras de latón/oro anodizado, diagramas unifilares y tablas tarifarias GDMTH de CFE.

## Colors

- **Ground (`#090A0C`):** Negro obsidiana mate elegido por la marca (`OBSIDIAN GOLD`), animado con un lienzo sutil de ondas solares doradas sobre obsidiana (`bgSolarWaveCanvas`, estático bajo `prefers-reduced-motion`).
- **Surface (`rgba(17, 19, 23, 0.90)`) & Elevated (`#181B20`):** Planos de tablero separados por marcos dorados (`rgba(212, 175, 55, 0.32)`) en tarjetas/contenedores principales y bordes neutros en celdas internas.
- **Ink (`#F3F1EB`):** Blanco hueso de alta legibilidad sobre `#090A0C` (>17:1).
- **Muted (`#A4A096`):** Gris cálido neutro para descripciones y etiquetas secundarias (>7.1:1 sobre `#111317`, superior a WCAG AA).
- **Signal Solar (`#D4AF37` / `#F0D78C`):** Uso exclusivo para generación fotovoltaica, marcos arquitectónicos, acciones primarias y estado activo de navegación.
- **Signal Red/BESS (`#58B4D1`):** Uso exclusivo para telemetría de red CFE, horarios tarifarios GDMTH y almacenamiento BESS, evitando una paleta monocromática de un solo tono (`C10`).

## Typography

- **Display (`Outfit`, 600–800):** Titulares arquitectónicos y cifras de capacidad (`kWp`, `kW`, `MXN`) elegidos por el usuario. Sin particiones bitono en el titular principal (`SD5`).
- **Body (`Plus Jakarta Sans`, 400–700):** Texto técnico, etiquetas de formulario, botones y tablas en **oración normal (sentence case)**, con `tabular-nums` en cifras numéricas.
- **Mono (`JetBrains Mono`, 400–500):** Reservado únicamente para códigos SKU, identificadores de proyecto y referencias técnicas puntuales, nunca como cromo decorativo en etiquetas de formulario o encabezados (`SD4m`).

## Layout

- Contenedor principal de hasta `1360px` con ritmo asimétrico por función: héroe interactivo con lienzo solar en `#inicio`, índice técnico numerado para el ciclo de obra (`01`–`04`), tablas comparativas de ingeniería en `#bess`, rejilla filtrable en `#productos` y `#proyectos`, y flujo de cálculo en `#calculadora` y `#cotizar`.
- Navegación superior limpia (sin barra superior de telemetría con separadores `//`) y pie de página compacto de 3 columnas acorde al contenido real.

## Elevation & Depth

- Superficies planas delimitadas por reglas de `1px` y contraste tonal entre `--bg-void`, `--bg-surface` y `--bg-elevated`.
- Sin `backdrop-filter` decorativo (`K3`), sin halos luminosos de color (`C5`), y sin elevación en hover sobre tarjetas estáticas (`M8`).

## Shapes

- Radio arquitectónico uniforme de `0px` (`--radius: 0px`) en controles, tablas, tarjetas y modales, consistente con perfiles de aluminio anodizado y planos técnicos.

## Components

- **Botón primario:** Fondo sólido `--gold` (`#D4AF37`), texto `--bg-void`, borde sólido, estado `:hover` en `--gold-bright` y foco visible `:focus-visible`.
- **Botón secundario:** Fondo `--bg-surface`, borde neutro `--border-neutral`, `:hover` con borde `--gold` y texto `--gold-bright`.
- **Tarjetas e inspectores:** Una sola capa de contención sin tarjetas anidadas dentro de tarjetas (`K11`); los resúmenes internos usan reglas divisorias horizontales.
- **Accesibilidad y movimiento:** Anillo `:focus-visible` explícito en todos los controles interactivos (`K7`) y respeto estricto a `@media (prefers-reduced-motion: reduce)` incluyendo el `<canvas>` solar (`M6`).

## Do's and Don'ts

- Do reuse the CSS custom properties in `styles.css` and shared heading classes across all 7 routes (`inicio`, `bess`, `productos`, `servicios`, `proyectos`, `calculadora`, `cotizar`).
- Do keep inline `font-family` styles out of HTML/JS templates so typography never drifts between routes (`X1`).
- Don't change: the Obsidian Gold (`#090A0C` + `#D4AF37`) brand identity, gold container framing, the `Outfit` + `Plus Jakarta Sans` + `JetBrains Mono` font pairing chosen by the user, `0px` architectural corners, or Spanish engineering terminology.
- Don't use: `SD1` cream+terracotta, `SD4` all-caps mono chrome and `//` separators, `SD5` two-tone headline highlights, `K3` reflexive `backdrop-filter`, `K6` tinted icon chips, `L10` full-page background grid, or `M8` hover-lift on static cards.
