import React from 'react'
import { Baby, Home, Target, Heart } from 'lucide-react'
import './Services.css'

function Services() {
  const services = [
    {
      icon: <Baby size={36} />,
      title: 'Petite enfance (0-3 ans)',
      description: 'Accompagnement psychomoteur adapté aux tout-petits pour favoriser leur développement global.',
      details: [
        'Éveil psychomoteur',
        'Soutien au développement',
        'Guidance parentale'
      ]
    },
    {
      icon: <Target size={36} />,
      title: 'Handicap moteur',
      description: 'Prise en charge spécialisée pour les enfants présentant un handicap moteur ou un polyhandicap.',
      details: [
        'Rééducation motrice',
        'Adaptation de l\'environnement',
        'Travail sur l\'autonomie'
      ]
    },
    {
      icon: <Home size={36} />,
      title: 'À domicile',
      description: 'Les séances se déroulent dans le confort et la sécurité de votre domicile.',
      details: [
        'Environnement familier',
        'Moins de stress pour l\'enfant',
        'Implication des parents facilitée'
      ]
    }
  ]

  return (
    <section id="services" className="services">
      <div className="services-header">
        <h2 className="section-title">Mes services</h2>
        <p className="section-subtitle">
          Un accompagnement personnalisé adapté aux besoins de chaque enfant
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">
              {service.icon}
            </div>
            <h3>{service.title}</h3>
            <p className="service-description">{service.description}</p>
            <ul className="service-details">
              {service.details.map((detail, idx) => (
                <li key={idx}>
                  <Heart size={16} />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="services-info">
        <div className="info-box">
          <h3>Secteur d'intervention</h3>
          <p>Aix-en-Provence et Pertuis</p>
        </div>
        <div className="info-box">
          <h3>Type de séances</h3>
          <p>Interventions à domicile personnalisées</p>
        </div>
      </div>
    </section>
  )
}

export default Services
