import React from "react";
import Marquee from "react-fast-marquee";
import "./competences.scss";
import data from "../../Datas/CompetencesData.json";
import HTMLImage from "../../sass/img/HTML.webp";
import CSSImage from "../../sass/img/CSS.webp";
import SASSImage from "../../sass/img/SASS.webp";
import JSImage from "../../sass/img/JS.webp";
import ReactImage from "../../sass/img/REACT.webp";
import ReduxImage from "../../sass/img/REDUX.webp";
import GitImage from "../../sass/img/GIT.webp";
import GithubImage from "../../sass/img/GITHUB.webp";
import FigmaImage from "../../sass/img/FIGMA.webp";
import SwaggerImage from "../../sass/img/SWAGGER.webp";

function CompetencesGallery() {
  // Fonction pour obtenir l'image correcte
  const getImage = (competence) => {
    switch (competence.image) {
      case "HTML.webp":
        return HTMLImage;
      case "CSS.webp":
        return CSSImage;
      case "SASS.webp":
        return SASSImage;
      case "JS.webp":
        return JSImage;
      case "REACT.webp":
        return ReactImage;
      case "REDUX.webp":
        return ReduxImage;
      case "GIT.webp":
        return GitImage;
      case "GITHUB.webp":
        return GithubImage;
      case "FIGMA.webp":
        return FigmaImage;
      case "SWAGGER.webp":
        return SwaggerImage;
      default:
        return null;
    }
  };

  return (
    <div className="competences-container">
      <h2 id="competences" className="titleProject">
        COMPÉTENCES
      </h2>

      {/* Marquee pour le défilement des compétences */}
      <Marquee
        gradient={false}
        speed={80}
        pauseOnHover={true}
        pauseOnClick={true}
        direction="left"
      >
        {[...data, ...data].map((competence, index) => (
          <div key={index} className="competence-item">
            <img src={getImage(competence)} alt={competence.name} />
            <p>{competence.name}</p>
          </div>
        ))}
      </Marquee>
    </div>
  );
}

export default CompetencesGallery;
