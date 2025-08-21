import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../../variants';
import Image from 'next/image';
import Link from 'next/link';

// Icons
import { FaStar, FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'María González',
      position: 'CEO - TechStart',
      image: '/t-avt-1.png',
      rating: 5,
      text: 'Max transformó completamente nuestra presencia digital. Su trabajo fue excepcional, entregando más de lo que esperábamos. La comunicación fue constante y el resultado final superó nuestras expectativas.',
      project: 'E-commerce Platform',
      technologies: ['React', 'Node.js', 'MongoDB']
    },
    {
      name: 'Carlos Rodríguez',
      position: 'Founder - InnovateLab',
      image: '/t-avt-2.png',
      rating: 5,
      text: 'Increíble experiencia trabajando con Max. Su expertise en desarrollo móvil nos permitió lanzar nuestra app en tiempo récord. El código es limpio, escalable y la documentación perfecta.',
      project: 'Mobile App Development',
      technologies: ['React Native', 'Firebase', 'Redux']
    },
    {
      name: 'Ana Martínez',
      position: 'Marketing Director - CreativeStudio',
      image: '/t-avt-3.png',
      rating: 5,
      text: 'Max no solo desarrolló nuestro sitio web, sino que también nos asesoró en estrategias digitales. Su conocimiento técnico y visión de negocio son invaluables. Altamente recomendado.',
      project: 'Corporate Website',
      technologies: ['Next.js', 'Tailwind CSS', 'Vercel']
    },
    {
      name: 'Luis Fernández',
      position: 'Game Developer - PixelPlay',
      image: '/t-avt-1.png',
      rating: 5,
      text: 'Como desarrollador de juegos, aprecio mucho el trabajo de Max. Su implementación de mecánicas complejas y optimización de rendimiento fue clave para el éxito de nuestro proyecto.',
      project: '2D Platform Game',
      technologies: ['Unity', 'C#', 'Blender']
    },
    {
      name: 'Sofia Herrera',
      position: 'Product Manager - DataFlow',
      image: '/t-avt-2.png',
      rating: 5,
      text: 'Max desarrolló nuestro sistema de gestión de datos con una arquitectura robusta y escalable. Su atención al detalle y capacidad de resolver problemas complejos es excepcional.',
      project: 'Data Management System',
      technologies: ['Python', 'PostgreSQL', 'Docker']
    },
    {
      name: 'Diego Morales',
      position: 'Startup Founder - EcoTech',
      image: '/t-avt-3.png',
      rating: 5,
      text: 'Trabajar con Max fue una experiencia increíble. Su pasión por la tecnología y compromiso con la calidad se refleja en cada línea de código. Definitivamente volveremos a trabajar juntos.',
      project: 'GreenTech Platform',
      technologies: ['Vue.js', 'Node.js', 'AWS']
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="h-full bg-primary/30 py-32 text-center xl:text-left">
      <div className="container mx-auto">
        <motion.div
          variants={fadeIn('up', 0.2)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="text-center mb-16"
        >
          <h2 className="h2 mb-4">
            Lo que dicen <span className="text-accent">mis clientes</span>
          </h2>
          <p className="max-w-[600px] mx-auto text-white/70">
            Cada proyecto es una oportunidad para crear relaciones duraderas. 
            Aquí están las experiencias de algunos clientes que han confiado en mi trabajo.
          </p>
        </motion.div>

        {/* Main testimonial card */}
        <motion.div
          variants={fadeIn('up', 0.4)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="relative max-w-4xl mx-auto mb-12"
        >
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/10 
            hover:border-white/20 transition-all duration-500">
            
            {/* Quote icons */}
            <div className="absolute top-6 left-6 text-accent/30 text-2xl">
              <FaQuoteLeft />
            </div>
            <div className="absolute bottom-6 right-6 text-accent/30 text-2xl">
              <FaQuoteRight />
            </div>

            {/* Rating */}
            <div className="flex justify-center mb-6">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400 text-xl mx-1" />
              ))}
            </div>

            {/* Testimonial text */}
            <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-8 text-center italic">
              &ldquo;{testimonials[activeIndex].text}&rdquo;
            </p>

            {/* Client info */}
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center mb-4 md:mb-0">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-accent/30 mr-4">
                  <Image
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-left">
                  <h4 className="text-white font-semibold text-lg">
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="text-white/60 text-sm">
                    {testimonials[activeIndex].position}
                  </p>
                </div>
              </div>

              {/* Project info */}
              <div className="text-center md:text-right">
                <p className="text-accent font-medium mb-2">
                  {testimonials[activeIndex].project}
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-end">
                  {testimonials[activeIndex].technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-accent/20 text-accent text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white 
                transition-all duration-300 flex items-center justify-center hover:scale-110"
            >
              ←
            </button>
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white 
                transition-all duration-300 flex items-center justify-center hover:scale-110"
            >
              →
            </button>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeIndex ? 'bg-accent' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Stats section */}
        <motion.div
          variants={fadeIn('up', 0.6)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-accent mb-2">100%</div>
            <div className="text-white/70">Clientes Satisfechos</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-accent mb-2">50+</div>
            <div className="text-white/70">Proyectos Completados</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-accent mb-2">5.0</div>
            <div className="text-white/70">Calificación Promedio</div>
          </div>
        </motion.div>

        {/* Call to action */}
        <motion.div
          variants={fadeIn('up', 0.8)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-accent/20 to-accent/10 backdrop-blur-sm rounded-2xl p-8 border border-accent/30">
            <h3 className="text-2xl font-bold text-white mb-4">
              ¿Listo para ser el próximo cliente satisfecho?
            </h3>
            <p className="text-white/70 mb-6 max-w-[500px] mx-auto">
              Únete a la lista de clientes que han transformado sus ideas en realidades digitales exitosas.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent/80 text-white px-8 py-3 
                rounded-lg transition-all duration-300 font-medium hover:scale-105"
            >
              Comenzar Proyecto
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Testimonials;
