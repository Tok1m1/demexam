import React, { useEffect, useState } from 'react';

const SLIDES = [
  { src: '/img/slide1.svg', alt: 'Курс 1' },
  { src: '/img/slide2.svg', alt: 'Курс 2' },
  { src: '/img/slide3.svg', alt: 'Курс 3' },
  { src: '/img/slide4.svg', alt: 'Курс 4' },
];

export default function Slider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <div className="slider" id="slider">
      <button type="button" className="slider-btn slider-prev" onClick={prev} aria-label="Назад">
        ‹
      </button>
      <div className="slider-frame">
        {SLIDES.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className={`slider-img ${i === index ? 'active' : ''}`}
          />
        ))}
      </div>
      <button type="button" className="slider-btn slider-next" onClick={next} aria-label="Вперёд">
        ›
      </button>
    </div>
  );
}
