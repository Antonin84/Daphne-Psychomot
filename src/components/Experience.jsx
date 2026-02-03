import React from 'react'
import { Building2, Users, Activity } from 'lucide-react'
import './Experience.css'

function Experience() {
  const experiences = [
    {
      icon: <Users size={32} />,
      title: 'Unité parent/bébé',
      subtitle: 'UPB psychiatrie',
      description: 'Expérience auprès des tout-petits et accompagnement des parents dans un contexte de soin psychiatrique.'
    },
    {
      icon: <Building2 size={32} />,
      title: 'Crèche',
      description: 'Travail sur l\'éveil psychomoteur et le développement global des jeunes enfants en structure collective.'
    },
    {
      icon: <Activity size={32} />,
      title: 'CAMSP',
      subtitle: 'Centre d\'Action Médico-Sociale Précoce',
      description: 'Prise en charge des enfants en situation de handicap ou présentant des troubles du développement.'
    },
    {
      icon: <Users size={32} />,
      title: 'MPR',
      subtitle: 'Médecine Physique et Réadaptation',
      description: 'Rééducation des patients avec un handicap moteur dans un cadre de soins pluridisciplinaire.'
    },
    {
      icon: <Building2 size={32} />,
      title: 'EEAP',
      subtitle: 'Établissement pour les Enfants et Adolescents Polyhandicapés',
      description: 'Accompagnement spécialisé des enfants et adolescents en situation de polyhandicap.'
    }
  ]

  return (
    <section id="experience" className="experience">
      <div className="experience-header">
        <h2 className="section-title">Mes expériences</h2>
        <p className="section-subtitle">
          Un parcours riche et diversifié au service des enfants
        </p>
      </div>

      <div className="experience-content">
        <div className="experience-intro">
          <div className="intro-card">
            <h3>Patients avec un handicap moteur</h3>
            <div className="experience-flow">
              <div className="flow-item">MPR</div>
              <div className="flow-arrow">→</div>
              <div className="flow-item">EEAP</div>
            </div>
            <p className="flow-subtitle">Médecine Physique et Réadaptation → Établissement pour les Enfants et Adolescents Polyhandicapés</p>
          </div>

          <div className="intro-card">
            <h3>Petite enfance</h3>
            <div className="experience-flow">
              <div className="flow-item small">Unité parent/bébé</div>
              <div className="flow-arrow">↓</div>
              <div className="flow-item small">Crèche</div>
              <div className="flow-arrow">↓</div>
              <div className="flow-item small">CAMSP</div>
            </div>
            <p className="flow-subtitle">UPB psychiatrie → Centre d'Action Médico-Sociale Précoce</p>
          </div>
        </div>

        <div className="experience-grid">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-card">
              <div className="exp-icon">
                {exp.icon}
              </div>
              <div className="exp-content">
                <h3>{exp.title}</h3>
                {exp.subtitle && <p className="exp-subtitle">{exp.subtitle}</p>}
                <p className="exp-description">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
