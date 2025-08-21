import React, { useState, useRef, useEffect, useCallback } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

//framer motion
import {fadeIn} from '../../variants';

// Icons
import { HiArrowLeft, HiArrowRight, HiX } from 'react-icons/hi';

const workSlides = {
  slides: [
    {
      title: "Desarrollo Web",
                 
      images: [
        {
          title: "STATES BOY",
          description: "STATES BOY es un sistema experto web que combina inteligencia artificial con diseño arquitectónico para optimizar espacios residenciales y calcular presupuestos de construcción en tiempo real. El sistema utiliza un motor de inferencia para generar combinaciones inteligentes de habitaciones y baños basándose en el tamaño del terreno, mientras obtiene precios actualizados de materiales mediante web scraping.",
          mainImage: "/E_R.jpeg",
          gallery: [
            "/E_CH.jpeg",
            "/E_M.jpeg", 
            "/e_p.jpeg",
            "/E_CL.PNG",
            "/E_R.jpeg",
            
          ],
          tech: ["Python 3.11", "Flask", "BeautifulSoup4 ", "HTML5 ", "CSS3", "JavaScript"]
        },
        {
          title: "Sistema Web para la Venta de Boletos",
          description: "Página web para la compra de boletos de conferencias",
          mainImage: "/INICIO.png",
          gallery: [
            "/INFORMACIONN.png",
            "/CALENDARIO.png",
            "/INVITADOS.png",
            "/PARALLAX.png",
            "/FOOTER.png",
          ],
          tech: ["HTML5", "CSS3", "JS AJAX PHP","MYSQL"]
        },
        {
          title: "Bitácora de Vehículos",
          description: "Panel de administración con gráficos y gestión de datos en tiempo real",
          mainImage: "/p1.png",
          gallery: [
            "/p2.png",
            "/p3.png",
            "/p4.png",
            "/p5.png",
          ],
          tech: ["ASP.NET Core 6.0", "NHibernate", "MySQL"," REST API","Vue.js"]
        },
        {
          title: "Hotel",
          description: "Aplicación web completa para la gestión integral de un hotel, desarrollada con tecnologías modernas de Microsoft. El sistema permite a los administradores gestionar habitaciones, reservas, usuarios y ofertas especiales, mientras que los clientes pueden explorar habitaciones disponibles, realizar reservas y gestionar sus reservaciones personales.",
          mainImage: "/f1.png",
          gallery: [
            "/f1.png",
            "/f2.png",
            "/f3.png",
            "/f4.png",
          ],
          tech: ["ASP.NET Core 8.0", "Entity Framework Core", "Identity Framework", "SQLite"]
        },
      ],
    },
    {
      title: "Aplicaciones Móviles",
      description: "Desarrollo de aplicaciones móviles nativas y multiplataforma con funcionalidades avanzadas.",
      images: [
        {
          title: "App de Fitness",
          description: "Aplicación móvil para seguimiento de rutinas de ejercicio y nutrición",
          mainImage: "",
          gallery: [
            "",
            "",
            ""
          ],
          tech: ["React Native", "Redux", "Firebase", "HealthKit"]
        },
        {
          title: "Delivery App",
          description: "Plataforma de entrega de comida con geolocalización y pagos",
          mainImage: "/",
          gallery: [
            "",
            "",
            ""
          ],
          tech: ["Flutter", "Google Maps", "Stripe", "Firebase"]
        },
        {
          title: "Social Network",
          description: "Red social con chat en tiempo real y compartir multimedia",
          mainImage: "",
          gallery: [
            "",
            "",
            ""
          ],
          tech: ["React Native", "Socket.io", "AWS S3", "MongoDB"]
        },
        {
          title: "E-learning App",
          description: "Plataforma educativa con cursos online y sistema de evaluación",
          mainImage: "",
          gallery: [
            "",
            "",
            ""
          ],
          tech: ["Ionic", "Angular", "Node.js", "MySQL"]
        },
      ],
    },
    {
      title: "Juegos y Entretenimiento",
      description: "Desarrollo de juegos 2D y aplicaciones de entretenimiento interactivas.",
      images: [
        {
          title: "Platform Game",
          description: "Juego de plataformas 2D con física avanzada y múltiples niveles",
          mainImage: "",
          gallery: [
            "",
            "",
            ""
          ],
          tech: ["Unity", "C#", "Blender", "Adobe Photoshop"]
        },
        {
          title: "Puzzle Game",
          description: "Juego de rompecabezas con mecánicas únicas y diseño minimalista",
          mainImage: "",
          gallery: [
            "",
            "",
            ""
          ],
          tech: ["Unity", "C#", "Adobe Illustrator", "Audacity"]
        },
        {
          title: "AR Experience",
          description: "Experiencia de realidad aumentada para marketing interactivo",
          mainImage: "",
          gallery: [
            "",
            "",
            ""
          ],
          tech: ["Unity", "Vuforia", "C#", "3D Modeling"]
        },
        {
          title: "VR Application",
          description: "Aplicación de realidad virtual para entrenamiento corporativo",
          mainImage: "",
          gallery: [
            "",
            "",
            ""
          ],
          tech: ["Unity", "Oculus SDK", "C#", "Blender"]
        },
      ],
    },
  ],
};

const WorkSlider = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const sliderRef = useRef(null);

  const sliderSettings = {
    dots: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    beforeChange: (oldIndex, newIndex) => setCurrentSlide(newIndex),
    customPaging: (i) => (
      <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
        i === currentSlide ? 'bg-accent' : 'bg-white/30'
      }`} />
    ),
  };

  const nextSlide = () => {
    sliderRef.current?.slickNext();
  };

  const prevSlide = () => {
    sliderRef.current?.slickPrev();
  };

  const openModal = (image) => {
    setSelectedImage(image);
    setCurrentImageIndex(0);
  };

  const closeModal = () => {
    setSelectedImage(null);
    setCurrentImageIndex(0);
  };

  const nextImage = useCallback(() => {
    if (selectedImage && selectedImage.gallery) {
      setCurrentImageIndex((prev) => 
        prev === selectedImage.gallery.length - 1 ? 0 : prev + 1
      );
    }
  }, [selectedImage]);

  const prevImage = useCallback(() => {
    if (selectedImage && selectedImage.gallery) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedImage.gallery.length - 1 : prev - 1
      );
    }
  }, [selectedImage]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!selectedImage) return;
      
      switch (event.key) {
        case 'Escape':
          closeModal();
          break;
        case 'ArrowRight':
          nextImage();
          break;
        case 'ArrowLeft':
          prevImage();
          break;
      }
    };

    if (selectedImage) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedImage, currentImageIndex, nextImage, prevImage]);

  return (
    <motion.div
      variants={fadeIn('right', 0.2)}
      initial='hidden'
      animate='show'
      exit='hidden'
      className="min-h-screen flex items-center justify-center relative"
    >
      <div className="container mx-auto px-4">
        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <button
            onClick={prevSlide}
            className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-300 text-white"
          >
            <HiArrowLeft className="text-xl" />
            Anterior
          </button>
          
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-2">Mis Proyectos</h2>
            <p className="text-white/60">Desliza o usa los botones para navegar</p>
          </div>

          <button
            onClick={nextSlide}
            className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/20 transition-all duration-300 text-white"
          >
            Siguiente
            <HiArrowRight className="text-xl" />
          </button>
        </div>

        <Slider ref={sliderRef} {...sliderSettings}>
          {workSlides.slides.map((slide, slideIndex) => (
            <div key={slideIndex} className="px-4">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-white mb-4">{slide.title}</h3>
                <p className="text-white/70 max-w-2xl mx-auto">{slide.description}</p>
              </div>
              
                             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {slide.images.map((image, imageIndex) => (
                  <motion.div
                    key={imageIndex}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group cursor-pointer"
                    onClick={() => openModal(image)}
                  >
                    <div className="relative overflow-hidden rounded-lg bg-white/5 backdrop-blur-sm h-48">
                      <Image
                        src={image.mainImage}
                        alt={image.title}
                        className="w-full h-full object-cover object-top transition-all duration-300 group-hover:scale-110"
                        quality={90}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-[#281c4f]/90 via-[#281c4f]/50 to-transparent">
                        <div className="absolute bottom-4 left-4 right-4">
                          <h4 className="px-3 py-1 text-sm font-semibold rounded-full mb-2 inline-block bg-[#8b5cf6]/90 text-white shadow-lg">{image.title}</h4>
                          <div className="flex flex-wrap gap-1">
                            {image.tech.map((tech, techIndex) => (
                                                          <span
                              key={techIndex}
                              className="px-2 py-1 text-xs rounded-full bg-[#8b5cf6]/90 text-white shadow-lg"
                            >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Modal for enlarged image */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative w-[95vw] max-w-4xl h-[85vh] sm:h-[90vh] rounded-lg overflow-hidden bg-[#281c4f] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
                            <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors duration-300"
                title="Cerrar (ESC)"
              >
                <HiX className="text-xl" />
              </button>
              
              {/* Image container with scroll */}
              <div className="flex-1 relative overflow-y-auto">
                <div className="relative">
                  <Image
                    src={selectedImage.gallery[currentImageIndex]}
                    alt={selectedImage.title}
                    width={1200}
                    height={900}
                    className="w-full h-auto object-contain"
                    quality={95}
                    priority
                  />
                  

                  
                  {/* Image counter */}
                  {selectedImage.gallery.length > 1 && (
                    <div className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-2 py-1 rounded-full text-xs sm:text-sm">
                      {currentImageIndex + 1} / {selectedImage.gallery.length}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Thumbnail gallery */}
              {selectedImage.gallery.length > 1 && (
                <div className="flex justify-center gap-1 sm:gap-2 p-2 sm:p-4 bg-[#281c4f] border-t border-purple-700">
                  {selectedImage.gallery.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                        index === currentImageIndex 
                          ? 'border-accent scale-110' 
                          : 'border-gray-300 hover:border-accent/50'
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${selectedImage.title} - ${index + 1}`}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                        quality={85}
                        sizes="(max-width: 640px) 48px, (max-width: 768px) 64px, 80px"
                      />
                    </button>
                  ))}
                </div>
              )}
              
              {/* Project information - always visible */}
              <div className="p-4 sm:p-6 bg-[#281c4f] border-t border-purple-700">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 text-white">{selectedImage.title}</h3>
                <p className="mb-3 sm:mb-4 text-sm sm:text-base text-purple-100">{selectedImage.description}</p>
                <div className="flex flex-wrap gap-2">
                  {selectedImage.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                                             className="px-2 py-1 text-xs sm:text-sm rounded-full bg-[#8b5cf6] text-white shadow-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default WorkSlider;
