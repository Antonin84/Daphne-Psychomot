import React from 'react'
import { Heart, Sparkles, Users } from 'lucide-react'
import './About.css'

function About() {
  return (
    <section id="about" className="about">
      <div className="about-header">
        <h2 className="section-title">À propos de moi</h2>
        <p className="section-subtitle">
          Un accompagnement personnalisé et bienveillant
        </p>
      </div>

      <div className="about-content">
        <div className="about-card main-card">
          <div className="card-icon">
            <Heart size={40} />
          </div>
          <h3>Ma passion</h3>
          <p>
            J'ai 25 ans et je me lance dans la folle aventure du libéral. 
            J'aime faire du sport, on me définit comme quelqu'un d'assez sportive.
          </p>
          <p>
            Je suis <strong>passionnée</strong> par mon métier et ce qui me plaît particulièrement, 
            c'est apporter un peu de joie, de bien-être, d'aide à mes patients, de les voir évoluer.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <div className="card-icon">
              <Sparkles size={32} />
            </div>
            <h3>Mon approche</h3>
            <p>
              J'habite à Aix-en-Provence et je propose des séances de psychomotricité 
              à domicile dans un cadre rassurant et familier pour l'enfant.
            </p>
          </div>

          <div className="about-card">
            <div className="card-icon">
              <Users size={32} />
            </div>
            <h3>Mes patients</h3>
            <p>
              Je travaille avec les enfants de 0 à 3 ans ainsi qu'avec les enfants 
              et adolescents en situation de handicap moteur ou polyhandicap.
            </p>
          </div>
        </div>

        <div className="cta-box">
          <h3>Besoin de mieux me connaître ?</h3>
          <p>
            Maintenant que tu me connais un peu mieux, j'ai <strong>besoin de toi</strong> pour 
            me faire connaître auprès de personnes qui auraient besoin de séances de 
            psychomotricité à domicile.
          </p>
          <p className="cta-text">
            Alors n'hésite pas à <strong>partager</strong>, à me <strong>contacter en MP</strong> ou 
            à en parler autour de toi !!
          </p>
          <p className="thank-you">Merci beaucoup !!!</p>
        </div>
      </div>
    </section>
  )
}

export default About
