import { useState } from 'react';
import Image from 'next/image';
import workSlides from '../data/projects';
import ImageViewer from './ImageViewer';
export default function Projects({ featured = false }) {
  const [category, setCategory] = useState(0);
  const [expanded, setExpanded] = useState(null);
  const [photo, setPhoto] = useState(0);
  const [viewer, setViewer] = useState(null);
  const projects = workSlides.slides[featured ? 0 : category].images;
  return <>{!featured && <div className="project-filters" aria-label="Categorías de proyectos">{workSlides.slides.map((group, i) => <button key={group.title} aria-pressed={category === i} onClick={() => { setCategory(i); setExpanded(null); setPhoto(0); }}>{group.title}<span>{group.images.length.toString().padStart(2, '0')}</span></button>)}</div>}<div className="projects-grid">{projects.map((project, i) => {
    const photos = [...new Set([project.mainImage, ...project.gallery])].filter(path => path && path !== '/');
    const open = expanded === i;
    return <article className="portfolio-project" key={project.title}><button className="project-cover" onClick={() => { setExpanded(open ? null : i); setPhoto(0); }} aria-expanded={open} aria-controls={`project-${featured ? 'home' : 'all'}-${i}`} aria-label={`${open ? 'Cerrar' : 'Ver'} detalles de ${project.title}`}>{photos.length ? <Image src={photos[open ? photo : 0]} alt={`Captura de ${project.title}`} fill sizes="(max-width: 700px) 100vw, 50vw" className="project-image" /> : <div className="project-placeholder"><span>&lt;/&gt;</span>Capturas por añadir</div>}<span className="project-open" aria-hidden="true">{open ? '−' : '↗'}</span></button>{photos.length > 0 && <button type="button" className="fullscreen-button" onClick={() => setViewer({ title: project.title, photos, initialIndex: open ? photo : 0 })} aria-label={`Ver ${project.title} en pantalla completa`}>⛶ Pantalla completa</button>}<div className="project-title"><h3>{project.title}</h3><span>{String(i + 1).padStart(2, '0')}</span></div><div className="tech-tags">{project.tech.map(tech => <span key={tech}>{tech.trim()}</span>)}</div><div id={`project-${featured ? 'home' : 'all'}-${i}`} hidden={!open} className="project-detail"><p>{project.description}</p>{photos.length > 1 && <div className="gallery-controls"><button aria-label="Captura anterior" onClick={() => setPhoto((photo + photos.length - 1) % photos.length)}>←</button><span>Captura {photo + 1} de {photos.length}</span><button aria-label="Captura siguiente" onClick={() => setPhoto((photo + 1) % photos.length)}>→</button></div>}</div></article>;
  })}</div>{viewer && <ImageViewer {...viewer} onClose={() => setViewer(null)} />}</>;
}

