import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send, Check, Instagram } from 'lucide-react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Créer le corps de l'email
    const mailtoLink = `mailto:ddubois.psychomot@gmail.com?subject=${encodeURIComponent(formData.subject || 'Contact depuis le site web')}&body=${encodeURIComponent(
      `Nom: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Téléphone: ${formData.phone}\n\n` +
      `Message:\n${formData.message}`
    )}`
    
    // Ouvrir le client mail
    window.location.href = mailtoLink
    
    // Afficher le message de confirmation
    setIsSubmitted(true)
    
    // Réinitialiser le formulaire après 3 secondes
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      })
      setIsSubmitted(false)
    }, 3000)
  }

  return (
    <section id="contact" className="contact">
      <div className="contact-header">
        <h2 className="section-title">Me contacter</h2>
        <p className="section-subtitle">
          N'hésitez pas à me contacter pour toute question ou prise de rendez-vous
        </p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <h3>Informations de contact</h3>
          
          <div className="contact-item">
            <div className="contact-item-icon">
              <Phone size={24} />
            </div>
            <div className="contact-item-content">
              <h4>Téléphone</h4>
              <a href="tel:0615418202">06 15 41 82 02</a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-item-icon">
              <Mail size={24} />
            </div>
            <div className="contact-item-content">
              <h4>Email</h4>
              <a href="mailto:ddubois.psychomot@gmail.com">ddubois.psychomot@gmail.com</a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-item-icon">
              <MapPin size={24} />
            </div>
            <div className="contact-item-content">
              <h4>Secteur d'intervention</h4>
              <p>Aix-en-Provence / Pertuis</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-item-icon">
              <Instagram size={24} />
            </div>
            <div className="contact-item-content">
              <h4>Instagram</h4>
              <a href="https://www.instagram.com/daphne_psychomot" target="_blank" rel="noopener noreferrer">@daphne_psychomot</a>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          {isSubmitted ? (
            <div className="success-message">
              <div className="success-icon">
                <Check size={48} />
              </div>
              <h3>Message envoyé !</h3>
              <p>Votre client mail va s'ouvrir pour envoyer le message.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Nom complet *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Votre nom"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="votre@email.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Téléphone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="06 12 34 56 78"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Sujet</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Objet de votre message"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Décrivez votre demande..."
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                <Send size={20} />
                <span>Envoyer le message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
