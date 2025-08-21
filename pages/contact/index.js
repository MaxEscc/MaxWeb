import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faWhatsapp, faGithub } from '@fortawesome/free-brands-svg-icons';
import { faSquareEnvelope } from '@fortawesome/free-solid-svg-icons';

//framer motion
import {motion} from 'framer-motion';
import {fadeIn} from '../../variants';

const Contact = () => {
  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: faLinkedin,
      url: 'https://www.linkedin.com/in/tu-perfil',
      color: '#0066c8',
      hoverColor: '#0056a8'
    },
    {
      name: 'WhatsApp',
      icon: faWhatsapp,
      url: 'https://wa.me/+1234567890',
      color: '#36bb22',
      hoverColor: '#2da01c'
    },
    {
      name: 'GitHub',
      icon: faGithub,
      url: 'https://github.com/tu-usuario',
      color: '#ffffff',
      hoverColor: '#f0f0f0'
    },
    {
      name: 'Email',
      icon: faSquareEnvelope,
      url: 'mailto:tu-email@ejemplo.com',
      color: '#c03929',
      hoverColor: '#a93226'
    }
  ];

  return (
    <div className="h-full bg-primary/30 py-32 text-center xl:text-left">
      <div className="container mx-auto">
        <motion.div
          variants={fadeIn('up', 0.3)}
          initial='hidden'
          animate='show'
          exit='hidden'
          className="flex flex-col items-center justify-center min-h-[60vh]"
        >
          <div className="text-center mb-12">
            <h2 className="h2 mb-4">
              <span className="text-accent">Conectemos</span> juntos
            </h2>
            <p className="max-w-[500px] mx-auto text-white/70">
              ¿Tienes un proyecto en mente? ¡Me encantaría escuchar sobre él! 
              Conectemos y hagamos algo increíble juntos.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-12 pb-16 px-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeIn('up', 0.3 + index * 0.1)}
                initial="hidden"
                animate="show"
                exit="hidden"
                whileHover={{ 
                  scale: 1.1,
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.95 }}
                className="group relative pb-8"
              >
                <div
                  className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full flex items-center justify-center 
                  transition-all duration-500 ease-in-out relative overflow-hidden
                  hover:shadow-2xl hover:shadow-current/30"
                  style={{
                    color: social.color,
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    border: `2px solid ${social.color}40`,
                    boxShadow: `0 0 20px ${social.color}40, 0 0 40px ${social.color}20`,
                  }}
                >
                  {/* Icono principal */}
                  <FontAwesomeIcon 
                    icon={social.icon} 
                    size="3x" 
                    className="transition-all duration-300 group-hover:scale-110"
                  />
                  
                  {/* Efecto de brillo al hacer hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                    transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700">
                  </div>
                </div>

                {/* Reflejo mejorado */}
                <div
                  className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 w-20 h-20 md:w-24 md:h-24 
                  rounded-full opacity-15 blur-sm scale-y-[-0.5]"
                  style={{
                    background: `radial-gradient(ellipse at center, ${social.color}30 0%, transparent 50%)`,
                    filter: 'blur(15px)',
                  }}
                />
                
                {/* Sombra adicional para profundidad */}
                <div
                  className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-16 h-16 md:w-20 md:h-20 
                  rounded-full opacity-10 blur-sm"
                  style={{
                    background: `radial-gradient(ellipse at center, ${social.color}20 0%, transparent 40%)`,
                    filter: 'blur(20px)',
                  }}
                />

                {/* Nombre del social */}
                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 
                  opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white/80 text-sm font-medium whitespace-nowrap">
                    {social.name}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Información adicional */}
          <motion.div
            variants={fadeIn('up', 0.6)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="mt-16 text-center"
          >
            <p className="text-white/60 mb-4">
              También puedes contactarme directamente por email
            </p>
            <a
              href="mailto:tu-email@ejemplo.com"
              className="inline-flex items-center gap-2 bg-accent/20 hover:bg-accent/30 
              text-accent px-6 py-3 rounded-lg transition-all duration-300 
              border border-accent/30 hover:border-accent/50"
            >
              <FontAwesomeIcon icon={faSquareEnvelope} />
              Enviar Email
            </a>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;