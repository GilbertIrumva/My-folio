import { useEffect, useState } from "react";
import "../../styles/HeroSection.css";

const images = [
  "/images/home sliding/1789286131111.jpg",
  "/images/home sliding/IMG-20260609-WA0004-1-1.jpg",
  "/images/home sliding/IMG_20260912_141040.jpg",
  "/images/home sliding/IMG-20260929-WA0002.jpg",
  "/images/home sliding/IMG-20250524-WA0004.jpg",
];

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="herosection" className="hero-section">
      <div className="hero-section-img hero-reveal-photo">
        <img
          src={images[currentIndex]}
          loading="eager"
          decoding="async"
          alt={`Sliding home image ${currentIndex + 1}`}
        />
      </div>

      <div className="hero-section-content-box hero-reveal-copy">
        <div className="hero-section-content">
          <p className="section-title">Hey, I&apos;m Gilbert</p>

          <h1 className="hero-section-title">
            <span className="hero-section-title-color">Full-Stack</span>
            <br />
            Developer
          </h1>

          <p className="hero-section-description">
            I specialize in React, modern JavaScript ecosystems, and scalable
            backend systems &mdash; building responsive, high-performance web
            applications with a focus on clean code and intuitive user
            experiences.
          </p>
        </div>

        <a href="#Contact">
          <button type="button" className="btn btn-primary">
            Get In Touch
          </button>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
