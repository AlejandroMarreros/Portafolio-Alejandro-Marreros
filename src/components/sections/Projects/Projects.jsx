import { displayText } from "../../../utils/displayText";
import { safeLink } from "../../Dashboard/CMS/contentUtils";
import { useState } from "react";
import "./Projects.css";
import NeonBorder from "../../ui/NeonBorder";
import ScrollReveal from "../../ui/ScrollReveal";


function Projects({ projects }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!projects || !projects.length) return null;

  const nextImage = (e) => {
    e.stopPropagation();
    const newIndex =
      currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
    setSelectedImage(galleryImages[newIndex]);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    const newIndex =
      currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
    setSelectedImage(galleryImages[newIndex]);
  };

  return (
    <section id="projects" className="projects">
      {/* LOGO capibara de fondo */}
      <div className="projects-bg-logo" aria-hidden="true">

      </div>

      <div className="projects-content">
        <ScrollReveal>
          <h2 className="projects-title">Proyectos destacados</h2>
          <p className="projects-description">
            Una selección de proyectos desarrollados aplicando buenas prácticas
            de programación, arquitecturas modernas y tecnologías actuales. Cada
            solución está enfocada en rendimiento, experiencia de usuario,
            mantenibilidad y escalabilidad.
          </p>
        </ScrollReveal>

        <div className="projects-grid">
          {projects
            .filter((project) => project.visible)
            .map((project) => (
              <ScrollReveal key={project.id}>
                <NeonBorder>
                  <div className="project-card">
                    <div className="project-gallery">
                      {project.images?.map((img, index) => (
                        <img
                          key={index}
                          src={img}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          onClick={() => {
                            setGalleryImages(project.images);
                            setCurrentIndex(index);
                            setSelectedImage(img);
                          }}
                        />
                      ))}
                    </div>

                    <div className="project-content">
                      <h3>{project.title}</h3>
                      {project.category && <p>{project.category}</p>}
                      <p>{project.description}</p>

                      {(project.problem ||
                        project.solution ||
                        project.impact) && (
                        <div className="project-case">
                          {project.problem && (
                            <div className="case-item">
                              <h4>Problema</h4>
                              <p>{project.problem}</p>
                            </div>
                          )}
                          {project.solution && (
                            <div className="case-item">
                              <h4>Solución</h4>
                              <p>{project.solution}</p>
                            </div>
                          )}
                          {project.impact && (
                            <div className="case-item">
                              <h4>Resultado</h4>
                              <p>{project.impact}</p>
                            </div>
                          )}
                        </div>
                      )}

                      {project.technologies && (
                        <div className="project-technologies">
                          {project.technologies.map((tech, index) => {
                            const technology =
                              typeof tech === "string"
                                ? { name: tech, icon: "" }
                                : tech;

                            return (
                              <div className="technology-item" key={index}>
                                {technology.icon && (
                                  <img
                                    className="technology-icon"
                                    src={technology.icon}
                                    alt={displayText(technology)}
                                    loading="lazy"
                                    decoding="async"
                                  />
                                )}
                                <span>{displayText(technology)}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      <div className="project-buttons">
                        {project.url && (
                          <a
                            href={safeLink(project.url)}
                            target="_blank"
                            rel="noreferrer"
                            className="neon-button primary"
                          >
                            Ver proyecto
                          </a>
                        )}

                        {project.github && (
                          <a
                            href={safeLink(project.github)}
                            target="_blank"
                            rel="noreferrer"
                            className="neon-button"
                          >
                            Repositorio
                          </a>
                        )}

                        <a
                          href="mailto:amarrerogonzalesa15@gmail.com"
                          className="neon-button"
                        >
                          Contactarme
                        </a>

                        <a
                          href="https://wa.me/51935976512"
                          target="_blank"
                          rel="noreferrer"
                          className="neon-button"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </NeonBorder>
              </ScrollReveal>
            ))}
        </div>

        {selectedImage && (
          <div
            className="image-modal"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="close-modal"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>

            <button className="prev-modal" onClick={prevImage}>
              ‹
            </button>

            <img
              src={selectedImage}
              alt="Imagen ampliada"
              onClick={(e) => e.stopPropagation()}
            />

            <button className="next-modal" onClick={nextImage}>
              ›
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
