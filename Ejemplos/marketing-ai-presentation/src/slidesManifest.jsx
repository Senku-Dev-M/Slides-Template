// ─────────────────────────────────────────────────────────────────────────────
// MANIFIESTO DE DIAPOSITIVAS — NeuroSynth · Marketing & Branding Assistant.
// El orden de este arreglo = el orden de la presentación.
// Cada entrada: { id: 'identificador-unico', component: ComponenteDeSlide }
// ─────────────────────────────────────────────────────────────────────────────
import TitleSlide from './slides/TitleSlide.jsx'
import IntroSlide from './slides/IntroSlide.jsx'
import ObjectivesSlide from './slides/ObjectivesSlide.jsx'
import StackBackendSlide from './slides/StackBackendSlide.jsx'
import StackFrontendSlide from './slides/StackFrontendSlide.jsx'
import ArchitectureSlide from './slides/ArchitectureSlide.jsx'
import BackendLayersSlide from './slides/BackendLayersSlide.jsx'
import MultimodalFlowSlide from './slides/MultimodalFlowSlide.jsx'
import FeaturesSlide from './slides/FeaturesSlide.jsx'
import ModelsSlide from './slides/ModelsSlide.jsx'
import PromptEngineeringSlide from './slides/PromptEngineeringSlide.jsx'
import PromptImageSlide from './slides/PromptImageSlide.jsx'
import RisksSlide from './slides/RisksSlide.jsx'
import FutureSlide from './slides/FutureSlide.jsx'
import ThanksSlide from './slides/ThanksSlide.jsx'

export const SLIDES = [
  { id: 'portada', component: TitleSlide },
  { id: 'introduccion', component: IntroSlide },
  { id: 'objetivos', component: ObjectivesSlide },
  { id: 'stack-backend', component: StackBackendSlide },
  { id: 'stack-frontend', component: StackFrontendSlide },
  { id: 'arquitectura', component: ArchitectureSlide },
  { id: 'backend-capas', component: BackendLayersSlide },
  { id: 'flujo-multimodal', component: MultimodalFlowSlide },
  { id: 'features', component: FeaturesSlide },
  { id: 'modelos', component: ModelsSlide },
  { id: 'prompt-engineering', component: PromptEngineeringSlide },
  { id: 'prompt-imagen', component: PromptImageSlide },
  { id: 'riesgos', component: RisksSlide },
  { id: 'futuro-conclusiones', component: FutureSlide },
  { id: 'gracias', component: ThanksSlide },
]
