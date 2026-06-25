// ─────────────────────────────────────────────────────────────────────────────
// MANIFIESTO DE DIAPOSITIVAS — La IA llena este arreglo tras aprobar el outline.
// El orden de este arreglo = el orden de la presentación.
// Cada entrada: { id: 'identificador-unico', component: ComponenteDeSlide }
// ─────────────────────────────────────────────────────────────────────────────
import TitleSlide from './slides/TitleSlide.jsx'

export const SLIDES = [
  { id: 'portada', component: TitleSlide },
  // La IA agrega aquí el resto de diapositivas, p. ej.:
  // { id: 'arquitectura', component: ArchitectureSlide },
  // { id: 'demo-login',   component: DemoLoginSlide },
]
