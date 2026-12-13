import { safeLink } from "../../Dashboard/CMS/contentUtils";
import NeonBorder from "../../ui/NeonBorder";
import ScrollReveal from "../../ui/ScrollReveal";

import "./Contact.css";

import { defaultContact, defaultFaqs } from "./contactDefaults";

function Contact({ data }) {
  const settings = {...defaultContact, ...data};
  const faqs = settings.faqs || defaultFaqs;
  return (
    <section id="faq" className="contact">
      <div className="contact-bg-logo" aria-hidden="true">

      </div>

      <div className="contact-content">
        <ScrollReveal>
          <h2 className="contact-section-title">Preguntas frecuentes</h2>
        </ScrollReveal>

        <div className="contact-layout">
          <div className="faq">
            <div className="faq-row">
              {faqs.map((faq, index) => (
                <ScrollReveal key={index}>
                  <NeonBorder>
                    <div className="faq-item">
                      <h4>{faq.question}</h4>
                      <p>{faq.answer}</p>
                    </div>
                  </NeonBorder>
                </ScrollReveal>
              ))}
            </div>


          </div>

          <ScrollReveal>
            <div id="contact-card" className="contact-container">
              <NeonBorder>
                <div className="contact-card">
                  <h3>{settings.heading}</h3>
                  <p>{settings.description}</p>
                  <a href={`mailto:${settings.email}`} className="neon-button primary">Enviar Mensaje</a>
                  <div className="contact-links">
                    {settings.links.map((link, index) => <a key={link.id || index} href={safeLink(link.url)} target="_blank" rel="noopener noreferrer" className="neon-button">{link.label}</a>)}
                  </div>
                </div>
              </NeonBorder>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
