import React from 'react'
import { Heart, Instagram } from 'lucide-react'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Daphné Dubois</h3>
          <p>Psychomotricienne à Domicile</p>
          <p className="footer-tagline">
            <Heart size={16} fill="currentColor" />
            Accompagnement bienveillant des enfants
          </p>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>06 15 41 82 02</p>
          <p>ddubois.psychomot@gmail.com</p>
          <p>Aix-en-Provence / Pertuis</p>
        </div>

        <div className="footer-section">
          <h4>Navigation</h4>
          <nav className="footer-nav">
            <a href="#hero">Accueil</a>
            <a href="#about">À propos</a>
            <a href="#services">Services</a>
            <a href="#experience">Expériences</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>

        <div className="footer-section">
          <h4>Suivez-moi</h4>
          <div className="social-links">
            <a href="https://www.instagram.com/daphne_psychomot/" target="_blank" rel="noopener noreferrer" className="social-link">
              <Instagram size={24} />
              <span>@daphne_psychomot</span>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Daphné Dubois - Psychomotricienne. Tous droits réservés.</p>
        <p className="footer-credit">Développé avec ❤️</p>
      </div>
    </footer>
  )
}

export default Footer
