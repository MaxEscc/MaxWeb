import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../../variants';
import Link from 'next/link';

// Icons
import { 
  FaCode, 
  FaMobile, 
  FaGamepad, 
  FaPalette, 
  FaDatabase, 
  FaCloud,
  FaRocket,
  FaShieldAlt
} from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: <FaCode />,
      title: 'Desarrollo Web',
      description: 'Sitios web modernos y responsivos con las últimas tecnologías como React, Next.js y Node.js.',
      features: ['Frontend Development', 'Backend Development', 'API Integration', 'Performance Optimization'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <FaMobile />,
      title: 'Apps Móviles',
      description: 'Aplicaciones móviles nativas y multiplataforma para iOS y Android.',
      features: ['React Native', 'Flutter', 'Native Development', 'App Store Publishing'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <FaGamepad />,
      title: 'Desarrollo de Juegos',
      description: 'Juegos 2D y 3D con Unity y tecnologías web para múltiples plataformas.',
      features: ['Unity Development', 'Game Design', '2D/3D Graphics', 'Multiplatform'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <FaPalette />,
      title: 'UI/UX Design',
      description: 'Diseño de interfaces intuitivas y experiencias de usuario excepcionales.',
      features: ['User Interface Design', 'User Experience', 'Prototyping', 'Design Systems'],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: <FaDatabase />,
      title: 'Bases de Datos',
      description: 'Diseño y optimización de bases de datos para aplicaciones escalables.',
      features: ['Database Design', 'SQL/NoSQL', 'Performance Tuning', 'Data Migration'],
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: <FaCloud />,
      title: 'Cloud Services',
      description: 'Implementación y gestión de servicios en la nube para máxima escalabilidad.',
      features: ['AWS/Azure/GCP', 'Serverless', 'DevOps', 'CI/CD'],
      color: 'from-teal-500 to-cyan-500'
    },
    {
      icon: <FaRocket />,
      title: 'Consultoría IT',
      description: 'Asesoramiento estratégico para optimizar procesos tecnológicos empresariales.',
      features: ['Technology Strategy', 'Digital Transformation', 'Process Optimization', 'Team Training'],
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Seguridad Web',
      description: 'Implementación de medidas de seguridad para proteger aplicaciones y datos.',
      features: ['Security Audits', 'SSL/TLS', 'Authentication', 'Data Protection'],
      color: 'from-red-500 to-pink-500'
    }
  ];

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
            <span className="text-accent">Mis</span> Servicios
          </h2>
          <p className="max-w-[600px] mx-auto text-white/70">
            Ofrezco soluciones tecnológicas completas que transforman ideas en realidades digitales. 
            Desde desarrollo web hasta aplicaciones móviles, cada proyecto es una oportunidad para crear algo extraordinario.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeIn('up', 0.3 + index * 0.1)}
              initial="hidden"
              animate="show"
              exit="hidden"
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 h-full border border-white/10 
                hover:border-white/20 transition-all duration-500 hover:bg-white/10">
                
                {/* Icon with gradient background */}
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${service.color} 
                  flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-white/70 text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-xs text-white/60">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 
                  group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
              </div>
            </motion.div>
          ))}
        </div>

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
              ¿Tienes un proyecto en mente?
            </h3>
            <p className="text-white/70 mb-6 max-w-[500px] mx-auto">
              Estoy listo para ayudarte a convertir tu visión en realidad. 
              Contáctame y discutamos cómo podemos crear algo increíble juntos.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent/80 text-white px-8 py-3 
                rounded-lg transition-all duration-300 font-medium hover:scale-105"
            >
              Comenzar Proyecto
              <FaRocket className="text-sm" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
