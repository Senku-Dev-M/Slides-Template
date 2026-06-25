# Slides-as-Code: Generador de Presentaciones Técnicas Premium

Esta plantilla te permite auto-generar presentaciones de diapositivas interactivas en React a partir del código fuente y la documentación de tu proyecto, utilizando asistentes de IA.

La presentación resultante cuenta con un motor de navegación completo (teclado, barra de progreso, contador) y un fondo animado, y se enfoca en mostrar **evidencia técnica real** (código literal, diagramas a medida y capturas de pantalla reales).

---

## Estructura del Directorio (¡Súper Flexible!)

**No necesitas renombrar tus carpetas de trabajo.** Puedes colocarlas con sus nombres originales en la raíz. La IA las auto-detectará. Tu directorio de trabajo se verá de la siguiente forma:

```
mi-presentacion/
├── brief.md                ← Tú completas este archivo (los requisitos y alcance)
├── AGENTS.md               ← Instrucciones/Contrato que lee la IA (¡NO lo modifiques!)
├── README.md               ← Esta guía de uso
├── tu-carpeta-de-codigo/   ← Tu código fuente (con cualquier nombre, ej: mi-app-web, android-app)
├── tu-carpeta-wiki-o-docs/ ← Tus archivos markdown de documentación (ej: proyecto.wiki, docs)
└── slides/                 ← Carpeta de la aplicación de diapositivas en React (Vite)
    ├── package.json
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── shared/         ← Componentes visuales reutilizables (tarjetas, código, SVGs)
        └── slides/         ← Aquí es donde la IA escribirá las diapositivas
```

---

## Guía Paso a Paso

Sigue estos sencillos pasos para crear tu presentación desde cero:

### 1. Copiar la Plantilla
Copia todo el contenido de la carpeta `slides-template/` a una nueva carpeta con el nombre de tu presentación (por ejemplo: `presentacion-mi-proyecto/`).

### 2. Colocar tus Insumos (Código y Wiki)
- Mueve la carpeta de tu código fuente a la raíz del proyecto.
- Mueve la carpeta de tu documentación/wiki a la raíz del proyecto.
- *Nota: ¡No es necesario que las renombres! La IA escaneará tu directorio raíz para encontrarlas de forma autónoma.*

### 3. Rellenar el `brief.md`
Abre el archivo `brief.md` en la raíz y rellénalo con los datos de tu presentación:
- **Título de la presentación.**
- **Fuentes:** Puedes dejarlas en `auto` para que la IA haga la auto-detección, o escribir las rutas exactas si lo prefieres.
- **Audiencia y Contexto:** Describe para quién es (ej. defensa académica, reunión técnica, clientes).
- **Puntos a Cubrir:** Lista los temas de software que debe explicar la presentación.
- **Restricciones:** Idioma (por defecto español), número aproximado de slides, tono, etc.

### 4. Pedirle a la IA que Genere las Diapositivas
Abre un chat con tu asistente de IA preferido con acceso a la carpeta del proyecto, y escribe la siguiente instrucción:

> **""**

#### ¿Qué hará la IA de forma automática?
1. **Auto-detección:** Listará tus carpetas raíz, identificará cuál es el proyecto de código (por sus archivos `.git`, `package.json`, `pom.xml`, etc.) y cuál es la documentación (por sus archivos `.md` o el sufijo `.wiki`).
2. **Extraer Colores:** Buscará en tu código o archivos de configuración tu paleta de colores de marca y la inyectará en `tailwind.config.js` y `src/theme.js`.
3. **Proponer Outline:** Te presentará un borrador de diapositivas en el chat indicando qué archivo del código respalda cada slide. **Debes darle tu aprobación en el chat para que continúe.**
4. **Generar Diapositivas:** Escribirá el código React de cada diapositiva en `slides/src/slides/` aplicando layouts asimétricos modernos, bloques de código (`CodeBlock`) y citas a los archivos reales (`Evidence`).
5. **Generar Diagramas Premium:** Si no tienes diagramas, la IA los diseñará y maquetará usando componentes SVG animados (`Box`, `Arrow`, `Defs` de `diagrams.jsx`) directos en React para que se vean espectaculares.

### 5. Levantar y Ver tu Presentación
Una vez la IA termine de escribir los archivos, abre tu consola, navega a la carpeta de diapositivas y levanta el servidor de desarrollo local:

```bash
cd slides
npm install
npm run dev
```

Abre tu navegador en `http://localhost:5173`. ¡Tu presentación profesional ya estará en ejecución!

---

## Controles de Navegación del Deck
- **Flecha Derecha (→) / Barra Espaciadora / Page Down:** Avanzar diapositiva.
- **Flecha Izquierda (←) / Page Up:** Retroceder diapositiva.
- **Tecla Inicio (Home):** Ir a la primera diapositiva.
- **Tecla Fin (End):** Ir a la última diapositiva.
- **Puntos en la parte inferior:** Haz clic en cualquier punto indicador para saltar directamente a esa slide.
