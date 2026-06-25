import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import TitleSlide from "./slides/TitleSlide";
import IntroductionSlide from "./slides/IntroductionSlide";
import ComparisonSlide from "./slides/ComparisonSlide";
import DesignCoverSlide from "./slides/DesignCoverSlide";
import ApiGatewayEndpointsSlide from "./slides/ApiGatewayEndpointsSlide";
import OcrEventsExplanationSlide from "./slides/OcrEventsExplanationSlide";
import TechDecisionsOcrSlide from "./slides/TechDecisionsOcrSlide";
import TechDecisionsAclSlide from "./slides/TechDecisionsAclSlide";
import TechDecisionsSearchSlide from "./slides/TechDecisionsSearchSlide";
import TechDecisionsInfraSlide from "./slides/TechDecisionsInfraSlide";
import TwelveFactorAppSlide from "./slides/TwelveFactorAppSlide";
import DemoCoverSlide from "./slides/DemoCoverSlide";
import MidtermTagsSlide from "./slides/MidtermTagsSlide";
import QACoverSlide from "./slides/QACoverSlide";
import ImageSlide from "./shared/ImageSlide";
import LeavesBackground from "./shared/LeaveBackground";

const SlidesPresentation = () => {
  const navigate = useNavigate();
  const { slideNumber } = useParams();
  const [showControls, setShowControls] = useState(false);

  const slides = [
    { component: <TitleSlide key="title" />, path: "slide-1" },
    { component: <IntroductionSlide key="intro" />, path: "slide-2" },
    {
      component: (
        <ImageSlide
          key="roadmap"
          imageUrl="/roadmap.png"
          caption="Roadmap del Proyecto"
        />
      ),
      path: "slide-3",
    },
    { component: <ComparisonSlide key="comparison" />, path: "slide-4" },
    {
      component: (
        <ImageSlide
          key="phase-1"
          imageUrl="/phase-1.png"
          caption="Fase 1: Gráficos Burndown y Burnup"
        />
      ),
      path: "slide-5",
    },
    {
      component: (
        <ImageSlide
          key="phase-2"
          imageUrl="/phase-2.png"
          caption="Fase 2: Gráficos Burndown y Burnup"
        />
      ),
      path: "slide-6",
    },
    { component: <DesignCoverSlide key="design-cover" />, path: "slide-7" },
    {
      component: (
        <ImageSlide
          key="c4-context"
          imageUrl="/c4-context.png"
          caption="Diagrama de Contexto C4"
        />
      ),
      path: "slide-8",
    },
    {
      component: (
        <ImageSlide
          key="c4-container"
          imageUrl="/c4-container.png"
          caption="Diagrama de Contenedores C4"
        />
      ),
      path: "slide-9",
    },
    {
      component: (
        <ImageSlide
          key="legacy-to-modern"
          imageUrl="/legacy-to-modern.png"
          caption="Flujo de Sincronización de Legacy a Moderno"
        />
      ),
      path: "slide-10",
    },
    {
      component: (
        <ImageSlide
          key="modern-to-legacy"
          imageUrl="/modern-to-legacy.png"
          caption="Flujo de Sincronización de Moderno a Legacy"
        />
      ),
      path: "slide-11",
    },
    {
      component: (
        <ImageSlide
          key="swagger-gateway"
          imageUrl="/swagger-gateway.png"
          caption="Especificación OpenAPI del API Gateway"
        />
      ),
      path: "slide-12",
    },
    {
      component: <ApiGatewayEndpointsSlide key="gateway-endpoints" />,
      path: "slide-13",
    },
    {
      component: (
        <ImageSlide
          key="asyncapi-ocr"
          imageUrl="/asyncapi-ocr.png"
          caption="Especificación AsyncAPI de Eventos OCR"
        />
      ),
      path: "slide-14",
    },
    {
      component: <OcrEventsExplanationSlide key="ocr-events" />,
      path: "slide-15",
    },
    { component: <TechDecisionsOcrSlide key="tech-ocr" />, path: "slide-16" },
    { component: <TechDecisionsAclSlide key="tech-acl" />, path: "slide-17" },
    {
      component: <TechDecisionsSearchSlide key="tech-search" />,
      path: "slide-18",
    },
    {
      component: <TechDecisionsInfraSlide key="tech-infra" />,
      path: "slide-19",
    },
    {
      component: <TwelveFactorAppSlide key="12factor-1" />,
      path: "slide-20",
    },
    {
      component: (
        <ImageSlide
          key="frontend-arch"
          imageUrl="/frontend-architecture.png"
          caption="Arquitectura Frontend"
        />
      ),
      path: "slide-21",
    },
    {
      component: (
        <ImageSlide
          key="ocr-arch"
          imageUrl="/ocr-architecture.png"
          caption="Arquitectura del Microservicio OCR"
        />
      ),
      path: "slide-22",
    },
    {
      component: (
        <ImageSlide
          key="acl-arch"
          imageUrl="/acl-architecture.png"
          caption="Arquitectura ACL"
        />
      ),
      path: "slide-23",
    },
    { component: <DemoCoverSlide key="demo" />, path: "slide-24" },
    { component: <MidtermTagsSlide key="midterm-tags" />, path: "slide-25" },
    { component: <QACoverSlide key="qa" />, path: "slide-26" },
  ];

  const parsedSlideNumber = slideNumber
    ? parseInt(slideNumber.split("-")[1])
    : 1;
  const currentSlide = parsedSlideNumber - 1;

  useEffect(() => {
    if (!slideNumber) {
      navigate("/slide-1", { replace: true });
      return;
    }

    if (
      isNaN(parsedSlideNumber) ||
      parsedSlideNumber < 1 ||
      parsedSlideNumber > slides.length
    ) {
      navigate("/slide-1", { replace: true });
    }
  }, [slideNumber, navigate, parsedSlideNumber, slides.length]);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      navigate(`/${slides[currentSlide + 1].path}`);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      navigate(`/${slides[currentSlide - 1].path}`);
    }
  };

  const goToSlide = (index) => {
    navigate(`/${slides[index].path}`);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const windowHeight = window.innerHeight;
      const mouseY = e.clientY;
      const bottomZone = windowHeight * 0.8;
      setShowControls(mouseY > bottomZone);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (currentSlide < 0 || currentSlide >= slides.length) {
    return null;
  }

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-white">
      <LeavesBackground />

      <AnimatePresence mode="wait">
        <motion.div
          key={slides[currentSlide].path}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="w-full h-full"
        >
          {slides[currentSlide].component}
        </motion.div>
      </AnimatePresence>

      <div
        className="absolute bottom-0 left-0 right-0 h-[20%] z-40"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{
          opacity: showControls ? 1 : 0,
          y: showControls ? 0 : 50,
        }}
        className="absolute bottom-[3vh] left-0 right-0 flex items-center justify-center gap-[1vw] z-50"
      >
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="bg-white/90 backdrop-blur-sm text-[#4A7C59] p-[0.75vw] rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-[1.5vw] h-[1.5vw]" />
        </button>
        <div className="flex gap-[0.5vw] bg-white/20 backdrop-blur-md px-[1vw] py-[0.5vh] rounded-full">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`h-[0.75vh] rounded-full transition-all ${
                idx === currentSlide
                  ? "w-[2vw] bg-[#4A7C59]"
                  : "w-[0.75vh] bg-gray-400 hover:bg-gray-600"
              }`}
            />
          ))}
        </div>
        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="bg-white/90 backdrop-blur-sm text-[#4A7C59] p-[0.75vw] rounded-full shadow-lg hover:bg-white hover:scale-110 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-[1.5vw] h-[1.5vw]" />
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showControls ? 1 : 0 }}
        className="absolute top-[2vh] right-[2vw] bg-white/80 backdrop-blur-sm px-[1vw] py-[0.5vh] rounded-full text-[0.875vw] font-bold text-gray-700 z-50"
      >
        {currentSlide + 1} / {slides.length}
      </motion.div>
    </div>
  );
};

export default SlidesPresentation;
