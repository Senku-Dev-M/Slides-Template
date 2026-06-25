# CONTRATO DEL AGENTE: Reglas de Generación de Slides-as-Code

Este archivo define el protocolo de comportamiento obligatorio para cualquier Agente de IA que opere en este directorio. El incumplimiento de cualquiera de estas reglas invalida la entrega.

---

## 1. Detección Autónoma de Carpetas de Trabajo (Sin nombres fijos)

El usuario no está obligado a renombrar sus carpetas a nombres específicos (como `proyecto/` o `fuentes/`). El agente debe ser autónomo e identificar las carpetas de insumos escaneando la carpeta raíz (donde están `brief.md`, `AGENTS.md` y `slides/`):

1. **Prioridad de brief.md:** Si el usuario especificó rutas explícitas en `brief.md` diferentes a `auto`, utilízalas.
2. **Auto-detección del Código del Proyecto:**
   - Escanea las carpetas en la raíz (excluyendo `slides/` y carpetas ocultas/sistema como `.git` o `.gemini`).
   - Identifica como la carpeta del código del proyecto a aquella que contenga la estructura típica de desarrollo (ej: archivos de dependencias como `package.json`, `pom.xml`, `build.gradle`, `requirements.txt`, archivos de código fuente como `.js`, `.py`, `.kt`, `.cs`, `.java`, etc.).
3. **Auto-detección de la Wiki y Documentación:**
   - Identifica como la carpeta de documentación a aquella que termine en `.wiki` (ej: `proyecto.wiki`), que se llame `wiki`, `docs`, `fuentes` o que contenga múltiples archivos de documentación Markdown (`.md`).
4. **Auto-detección de Diagramas:**
   - Busca archivos de imagen (`.png`, `.jpg`, `.jpeg`, `.svg`) en subcarpetas de documentación o carpetas llamadas `diagramas`, `images` o `assets`.
5. **Comunicación al Usuario:** Al proponer el Outline, debes indicar explícitamente cuáles carpetas has auto-detectado como código y wiki para confirmación.

> [!IMPORTANT]
> Recuerda que si ejecutas comandos o compilas el código de diapositivas, tu carpeta de trabajo será `./slides/`. Por lo tanto, las carpetas de insumos detectadas en la raíz estarán un nivel arriba (ej: `../nombre-carpeta-codigo/` y `../nombre-carpeta-wiki/`).

---

## 2. Fase de Análisis e Investigación (Obligatoria)

Antes de generar cualquier código React, debes analizar a fondo el contenido local detectado. Tus únicas fuentes de verdad son el código y la wiki del proyecto.

### Detección y Extracción de Paleta de Colores
Debes buscar activamente en el código del proyecto y en la wiki indicaciones sobre la identidad visual y los colores de marca del proyecto.
1. Busca archivos de configuración como `tailwind.config.js`, `tailwind.config.cjs`, variables de CSS (`:root`), o archivos de recursos XML (ej: `colors.xml` en Android).
2. Si encuentras colores primarios, secundarios o de acento, debes usarlos para sobreescribir los colores semánticos (`brand`, `accent`, `surface`, `ink`) en `slides/tailwind.config.js` y ajustar los degradados en `slides/src/theme.js`.
3. Si no encuentras ninguna paleta en el código o documentación, selecciona una paleta profesional y premium adaptada al dominio del proyecto.

---

## 3. Restricción Estricta: Cero Invención y Citas

Toda diapositiva técnica o descriptiva debe estar respaldada por evidencia en el código o la documentación.
- Si una diapositiva describe una característica, módulo o flujo de datos, debes colocar el componente `<Evidence source="nombre-carpeta-codigo/ruta/al/archivo.js:linea" />` correspondiente.
- Si no hay evidencia física en las carpetas para un punto solicitado en `brief.md`, NO lo inventes. Crea la diapositiva usando `<Evidence source="Sin evidencia en el código ni documentación" missing />` para marcar la brecha con total honestidad.

---

## 4. Fase de Propuesta de Outline

Antes de crear o modificar componentes React en `slides/src/slides/`, debes presentar al usuario un **Outline de la Presentación** y esperar su aprobación explícita.
El Outline debe tener el siguiente formato:
- `Carpeta de Código Detectada: [Ruta]`
- `Carpeta de Wiki Detectada: [Ruta]`
- `Slide 1: [Título] - Propósito - [Fuente de respaldo]`
- `Slide 2: [Arquitectura] - Propósito - [Fuentes de respaldo y diagramas propuestos]`
- ...

---

## 5. REGLAS CRÍTICAS DE DISEÑO VISUAL (Calidad Premium o Estilo TeToca)

Está estrictamente prohibido generar diseños simples, aburridos o monótonos (como diapositivas que solo contengan un título centrado y una lista simple de tarjetas blancas). Debes crear layouts variados y de alto impacto visual utilizando las siguientes directrices:

### A) Layouts Asimétricos y de Doble Columna (Split Layouts)
En lugar de centrar todo el texto en una lista vertical, divide la diapositiva en dos secciones (ej: `flex gap-[2vw]` o `grid grid-cols-1 lg:grid-cols-2`):
- **Columna Izquierda (40% de ancho):** Tarjetas explicativas estilizadas con bordes de color y sombras, Chips o etiquetas descriptivas, y viñetas de diseño.
- **Columna Derecha (60% de ancho):** Un bloque de código literal animado (`<CodeBlock />`) o un diagrama dinámico de arquitectura o secuencia.

### B) Uso de Primitivas SVG para Arquitectura (diagrams.jsx)
Cuando describas la arquitectura del sistema, la comunicación cliente-servidor o flujos de datos:
- **NO uses Mermaid básico si puedes hacer un diagrama a medida.**
- Importa `Box`, `Arrow` y `Defs` desde `../shared/diagrams.jsx`.
- Dibuja un diagrama técnico interactivo animado dentro de un elemento `<svg viewBox="0 0 800 400" className="w-full h-full">`.
- Define gradientes en `<Defs />` y aplica a las cajas `<Box rx={20} fill="url(#tealGrad)" stroke="..." />` y flechas direccionales `<Arrow d="..." delay={...} label="..." />` animadas con Framer Motion. Esto genera diagramas sumamente estéticos y limpios.

### C) Stack Tecnológico Profesional con Logos y Chips
La diapositiva de Tecnologías Utilizadas no debe ser una lista de viñetas:
- Agrúpalas por categorías (ej: Lenguaje/UI, Red y Datos, Herramientas, Calidad).
- Muestra cada tecnología dentro de un pequeño chip interactivo (`whileHover={{ x: 3 }}`) que contenga su **logo oficial en SVG** consumido desde CDNs de marcas (Devicon o Simple Icons):
  - *Devicon:* `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/{nombre}/{nombre}-original.svg`
  - *Simple Icons:* `https://cdn.simpleicons.org/{slug}/{color}`
  - Implementa un componente helper `<TechIcon />` que maneje el evento `onError` para mostrar la inicial en negrita como fallback.

### D) Tarjetas de Información Ricas en Diseño
Cada tarjeta de información (`Card`) debe tener detalles que eleven su calidad visual:
- Bordes de acento de colores en una de las esquinas o laterales (`border-l-4 border-brand` o `border-t-2 border-accent`).
- Fondos ligeramente coloreados según el estado (`bg-green-50/50 border-green-200`, `bg-blue-50/50 border-blue-200`, etc.).
- Rótulos y badges informativos de estado (ej: `✓ Completado (100%)` o `⚡ En Progreso`).

---

## 6. Generación de Evidencia Visual

No se permiten diapositivas de texto plano. Cada diapositiva debe incluir evidencia técnica real:

- **Capturas de Pantalla de la App Real (screenshots):** Si el proyecto es ejecutable localmente, levántalo y toma capturas de pantalla reales usando herramientas de navegador o emulador. Guárdalas en `slides/src/assets/generados/` y muéstralas usando `<ImageSlide />` indicando el comando que levantó la app como fuente.
- **Fragmentos de Código Real:** Presenta fragmentos de código del proyecto sin alteraciones utilizando `<CodeBlock file="proyecto/ruta/al/archivo.js" code="..." />` conteniendo un fragmento literal del código copiado.

---

## 7. Desarrollo e Integración

Una vez aprobado el Outline, procede con los siguientes pasos:
1. **Crear Diapositivas:** Escribe cada diapositiva en `slides/src/slides/NombreSlide.jsx` utilizando los componentes en `slides/src/shared/` e imports correspondientes.
2. **Fondo Animado Temático:** Reescribe `slides/src/shared/AnimatedBackground.jsx` para que floten iconos sutiles o formas relacionadas con el dominio del proyecto. Mantén opacidades muy bajas (entre 0.05 y 0.15).
3. **Actualizar Manifiesto:** Registra todas las diapositivas en `slides/src/slidesManifest.jsx` en el orden correcto.
4. **Verificación:** Ejecuta `npm run build` en `./slides/` para asegurar que todo compila perfectamente.

---

## 8. Guía de Comandos y Herramientas Útiles para el Agente

### Renderizar PlantUML a PNG con Python
Si tienes Python y Java instalados, puedes usar este comando para compilar diagramas `.puml` de la carpeta `diagramas-fuente/` a `src/assets/generados/`:
```bash
python -c "import urllib.request; urllib.request.urlretrieve('https://github.com/plantuml/plantuml/releases/latest/download/plantuml.jar', 'plantuml.jar')"
java -jar plantuml.jar -tpng diagramas-fuente/*.puml -o ../src/assets/generados/
```

### Tomar Capturas de App Web con Playwright (Ejemplo de script rápido)
```javascript
// slides/scratch/capture.js
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:5173');
  await page.screenshot({ path: 'src/assets/generados/home.png' });
  await browser.close();
})();
```
