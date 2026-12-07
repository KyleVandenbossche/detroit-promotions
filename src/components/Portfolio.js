
import React, { useState, useRef, useEffect } from "react";

const slides = [
  { type: "video", src: require("../photos/1.mp4") },
  { type: "video", src: require("../photos/2.mp4") },
  { type: "video", src: require("../photos/3.mp4") },
  { type: "video", src: require("../photos/4.mp4") },
  { type: "video", src: require("../photos/5.mp4") },
];

const captions = [
  "lululemon",
  "Walsh College",
  "FlowerBean",
  "429 x PERSPIRE",
  "Stunning Shots Photobooth",
];

export default function Portfolio() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);
  const touchStartX = useRef(0);
  const videoRefs = useRef([]);
  const isInViewRef = useRef(false);

  const goToSlide = (i) => setCurrentIndex(i);

  // Touch swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;

    if (dx > 50) {
      setCurrentIndex((p) =>
        p > 0 ? p - 1 : slides.length - 1
      );
    }

    if (dx < -50) {
      setCurrentIndex((p) =>
        p < slides.length - 1 ? p + 1 : 0
      );
    }
  };

  useEffect(() => {
    const node = carouselRef.current;
    if (!node) return;

    node.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });

    node.addEventListener("touchend", handleTouchEnd);

    return () => {
      node.removeEventListener("touchstart", handleTouchStart);
      node.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  // Keyboard arrows
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") {
        setCurrentIndex((p) =>
          p < slides.length - 1 ? p + 1 : 0
        );
      }

      if (e.key === "ArrowLeft") {
        setCurrentIndex((p) =>
          p > 0 ? p - 1 : slides.length - 1
        );
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Play active video and pause inactive videos
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;

      if (i === currentIndex && isInViewRef.current) {
        video.play().catch(() => {});
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [currentIndex]);

  // Pause video when off-screen
  useEffect(() => {
    const node = carouselRef.current;
    if (!node) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;

        const active = videoRefs.current[currentIndex];
        if (!active) return;

        if (entry.isIntersecting) {
          active.play().catch(() => {});
        } else {
          active.pause();
        }
      },
      { threshold: 0.4 }
    );

    io.observe(node);

    return () => io.disconnect();
  }, [currentIndex]);

  return (
    <>
      <div className="portfolio-wrapper">
        <div className="carousel-container" ref={carouselRef}>

          {/* Client name */}
          <div className="caption">
            <span className="caption-label">
              {captions[currentIndex]}
            </span>
          </div>

          {/* Video carousel */}
          <div
            className="carousel-track"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {slides.map((slide, idx) => (
              <div key={idx} className="carousel-slide">
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={slide.src}
                  className="carousel-video"
                  muted
                  loop
                  playsInline
                />
              </div>
            ))}
          </div>

          {/* Navigation dots */}
          <div
            className="carousel-dots"
            role="group"
            aria-label="Slide selector"
          >
            {slides.map((_, idx) => (
              <button
                key={idx}
                className={`dot ${
                  currentIndex === idx ? "active" : ""
                }`}
                onClick={() => goToSlide(idx)}
                aria-label={`View ${captions[idx]}`}
                aria-pressed={currentIndex === idx}
                type="button"
              />
            ))}
          </div>

        </div>
      </div>

      {/* Inline CSS */}
      <style>{`
        .portfolio-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 3rem;
          box-sizing: border-box;
        }

        .carousel-container {
          position: relative;
          overflow: hidden;
          width: 100%;
          max-width: 650px;
          min-width: 0;
          margin: 0 auto;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .caption {
          width: 100%;
          display: flex;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .caption-label {
          font-weight: 600;
          font-size: 1.15rem;
          color: #111;
          position: relative;
          padding-bottom: 12px;
          display: inline-block;
          text-align: center;
        }

        .caption-label::after {
          content: "";
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          bottom: 0;
          width: 100px;
          height: 2px;
          background-color: #000;
          border-radius: 1px;
        }

        .carousel-track {
          display: flex;
          transition: transform 0.4s ease-in-out;
          width: 100%;
        }

        .carousel-slide {
          flex: 0 0 100%;
          min-width: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .carousel-video {
          display: block;
          width: 100%;
          max-height: 600px;
          object-fit: contain;
          border-radius: 12px;
        }

        .carousel-dots {
          display: flex;
          justify-content: center;
          align-items: center;
          margin-top: 12px;
          margin-bottom: 12px;
          gap: 10px;
        }

        .carousel-dots .dot {
          height: 12px;
          width: 12px;
          padding: 0;
          border: none;
          background-color: #ccc;
          border-radius: 50%;
          cursor: pointer;
          transition: background-color 0.3s,
                      transform 0.15s;
        }

        .carousel-dots .dot.active {
          background-color: #333;
          transform: scale(1.05);
        }

        .carousel-dots .dot:hover {
          background-color: #9181CC;
        }

        @media (max-width: 900px) {
          .portfolio-wrapper {
            padding: 1.5rem;
          }

          .carousel-container {
            max-width: 100%;
          }
        }

        @media (max-width: 480px) {
          .portfolio-wrapper {
            padding: 1.5rem 1rem;
          }

          .carousel-video {
            max-height: 500px;
          }
        }
      `}</style>
    </>
  );
}
