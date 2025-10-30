
import React, { useState } from "react";
import github from "../assets/github.png";
import sql from "../assets/sql.png";
import webDev from "../assets/webDev.png";
import Interpersonal from "../assets/Interpersonal.png";
import EnglishInteraction from "../assets/EnglishInteraction.png";
import VersionControl from "../assets/VersionControl.png";
import GenerativeAi from "../assets/GenerativeAi.png";
import SawitAI from "../assets/SawitAI.png";

function Certificate() {
  const [selectedCert, setSelectedCert] = useState(null);

  const certificates = [
    { id: 1, title: "Git & Github Course", image: github },
    { id: 2, title: "Basic SQL Course", image: sql },
    { id: 3, title: "HTML, CSS and JavaScript Developer", image: webDev },
    { id: 4, title: "Sawit.AI Learnathon", image: SawitAI },
    { id: 5, title: "Developing Interpersonal skills", image: Interpersonal },
    { id: 6, title: "Basic Interaction in workplace", image: EnglishInteraction },
    { id: 7, title: "Generative AI", image: GenerativeAi },
    { id: 8, title: "Version Control", image: VersionControl },
  ];

  const handleCardClick = (cert) => {
    setSelectedCert(cert);
  };

  const handleClosePopup = () => {
    setSelectedCert(null);
  };

  return (
    <section
      className="py-5"
      style={{
        background: "linear-gradient(135deg, #e0f7fa 0%, #e8f5e9 100%)",
        minHeight: "100vh",
      }}
    >
      <div className="container text-center">
        <h1 className="fw-bold text-primary mb-3">My Certificates 🏅</h1>
        <p className="text-secondary mb-5">
          Here are some of the certifications I've earned through my learning journey.
        </p>

        <div className="row g-4 justify-content-center">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="col-12 col-sm-6 col-md-4 col-lg-3"
              onClick={() => handleCardClick(cert)}
              style={{ cursor: "pointer" }}
            >
              <div
                className="card shadow-lg border-0 h-100"
                style={{
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  borderRadius: "12px",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <img
                  src={cert.image}
                  className="card-img-top"
                  alt={cert.title}
                  style={{
                    borderRadius: "12px 12px 0 0",
                    height: "180px",
                    objectFit: "cover",
                  }}
                />
                <div className="card-body bg-light">
                  <h5 className="card-title text-dark fw-semibold">
                    {cert.title}
                  </h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


      {selectedCert && (
        <div
          className="popup-overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
          onClick={handleClosePopup}
        >
          <div
            className="popup-content bg-white p-3 rounded shadow-lg"
            style={{
              position: "relative",
              maxWidth: "90%",
              maxHeight: "90%",
              overflow: "auto",
              borderRadius: "12px",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleClosePopup}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                color: "white",
                width: "30px",
                height: "30px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              ✖
            </button>
            <img
              src={selectedCert.image}
              alt={selectedCert.title}
              style={{
                width: "100%",
                height: "auto",
              }}
            />
            <h4 className="text-center mt-3 fw-bold text-dark">
              {selectedCert.title}
            </h4>
          </div>
        </div>
      )}
    </section>
  );
}

export default Certificate;
