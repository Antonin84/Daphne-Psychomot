import React from 'react'
import { Heart, MapPin, Phone, Mail } from 'lucide-react'
import './Hero.css'

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-badge">
            <Heart size={20} fill="currentColor" />
            <span>Psychomotricienne à Domicile</span>
          </div>
          
          <h1 className="hero-title">
            Daphné <span className="gradient-text">Dubois</span>
          </h1>
          
          <p className="hero-subtitle">
            Accompagnement psychomoteur bienveillant pour les enfants de 0 à 3 ans 
            et les enfants en situation de handicap moteur
          </p>

          <div className="hero-info">
            <div className="info-item">
              <MapPin size={20} />
              <span>Secteur Aix-en-Provence / Pertuis</span>
            </div>
            <div className="info-item">
              <Phone size={20} />
              <span>06 15 41 82 02</span>
            </div>
            <div className="info-item">
              <Mail size={20} />
              <span>ddubois.psychomot@gmail.com</span>
            </div>
          </div>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Me contacter
            </a>
            <a href="#about" className="btn btn-secondary">
              En savoir plus
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="gradient-circle"></div>
          <div className="floating-icons">
            <div className="icon-item icon-1">👶</div>
            <div className="icon-item icon-2">🧸</div>
            <div className="icon-item icon-3">🎯</div>
            <div className="icon-item icon-4">💙</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
