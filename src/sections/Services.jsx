
import { useState } from "react";
import {
  FaArrowRight,
  FaPlay,
  FaTimes,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa";
import "../css/Services.css";

const services = [
  {
    id: 1,
    title: "YouTube Video Editing",
    category: "LONG-FORM CONTENT",
    price: "₹999+",
    description:
      "Professional YouTube editing with smooth cuts, transitions, background music, sound effects and storytelling.",
    features: ["Professional cuts", "BGM & Sound Effects", "Text & Subtitles"],
    youtubeUrl: "https://youtu.be/_ak9kF34Sj8?si=MBJO5y7hVjYvYgD1",
  },
  {
    id: 2,
    title: "Reels & Shorts Editing",
    category: "SHORT-FORM CONTENT",
    price: "₹299+",
    description:
      "Engaging vertical videos for YouTube Shorts, Instagram Reels and other social media platforms.",
    features: ["Vertical 9:16 format", "Animated captions", "Effects & Transitions"],
    youtubeUrl: "https://youtube.com/shorts/pW2AvbFCE9M?si=GeUc0LjlC8QGljQo",
  },
  {
    id: 3,
    title: "2D Animation",
    category: "ANIMATION",
    price: "₹1,499+",
    description:
      "Creative 2D animated stories, explainer videos and character-based content.",
    features: ["2D Character Animation", "Storytelling", "Sound Design"],
    youtubeUrl: "https://youtu.be/D42h_BqXN6U?si=HEvBnYlfxdB63Vrq",
  },
  {
    id: 4,
    title: "3D Animation",
    category: "ANIMATION",
    price: "₹2,499+",
    description:
      "Creative 3D scenes, animated characters and visual storytelling.",
    features: ["3D Animation", "Scene Design", "Rendering"],
    youtubeUrl: "https://youtu.be/7QQzBVquNT0?si=VJfljJvXf9InXOTf",
  },
  {
    id: 5,
    title: "Documentary Editing",
    category: "INFORMATIVE CONTENT",
    price: "₹1,499+",
    description:
      "Documentary-style editing with voiceovers, cinematic visuals, music and engaging storytelling.",
    features: ["Visual Storytelling", "Voiceover Sync", "Sound Design"],
    youtubeUrl: "https://youtu.be/uz71kSDSiJc?si=-D2_i5FPtQl2Sgd1",
  },
  {
    id: 6,
    title: "Promotional Videos",
    category: "BRAND & BUSINESS",
    price: "₹999+",
    description:
      "Promotional and marketing videos for brands, products, businesses and creators.",
    features: ["Product Highlights", "Motion Text", "Professional Editing"],
    youtubeUrl: "https://youtu.be/eYOwNe_b2Hg?si=9MazpPzeyqs_oKke",
  },

  {
    id: 7,
    title: "AI Video Editing",
    category: "AI VIDEO CREATION",
    price: "₹499+",
    description:
      "Creative AI-powered videos with cinematic effects, AI transitions, image-to-video animation and stunning visual storytelling.",
    features: [
      "AI Video Generation",
      "Cinematic AI Effects",
      "Image-to-Video Animation"
    ],
    youtubeUrl: "https://youtu.be/JY7UM43Fa4Y",
  },
  {
    id: 8,
    title: "Invitation & Event Videos",
    category: "SPECIAL EVENTS",
    price: "₹799+",
    description:
      "Beautiful customized invitation videos for weddings, birthdays, mundan ceremonies, anniversaries and special occasions.",
    features: [
      "Wedding & Birthday Invitations",
      "Mundan & Anniversary Videos",
      "Custom Names, Photos & Music"
    ],
    youtubeUrl: "https://youtu.be/YSD8pWp_xCw",
  },
  {
    id: 9,
    title: "Banking Cyber Fraud Awareness Video",
    category: "NEWS & AWARENESS",
    price: "₹599+",
    description:
      "Professional animated and informational videos covering banking cyber fraud, online scams, digital payment security and cyber crime awareness. Perfect for news channels, awareness campaigns and social media platforms.",
    features: [
      "Banking & Cyber Fraud Awareness",
      "News & Informational Videos",
      "Custom Editing, Voiceover & Animation"
    ],
    youtubeUrl: "https://youtube.com/shorts/3fA4BFM9t6I?si=obsvPzT1n9GThTvA",
  },

];

// Extract YouTube video ID from common YouTube URL formats
function getYouTubeId(url) {
  try {
    const parsedUrl = new URL(url);
    const host = parsedUrl.hostname.replace("www.", "");

    if (host === "youtu.be") {
      return parsedUrl.pathname.slice(1);
    }

    if (host.includes("youtube.com")) {
      if (parsedUrl.pathname === "/watch") {
        return parsedUrl.searchParams.get("v");
      }

      const parts = parsedUrl.pathname.split("/");
      const typeIndex = parts.findIndex((part) =>
        ["embed", "shorts", "live"].includes(part)
      );

      if (typeIndex !== -1) {
        return parts[typeIndex + 1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

function Services() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [selectedService, setSelectedService] = useState(null);

  // Replace this with your WhatsApp number including country code.
  // Example format: 919876543210 (without + or spaces)
  const whatsappNumber = "919472469076";

  const openWhatsApp = () => {
    if (!selectedService) return;

    const message = `Hello Ripukesh, I am interested in your ${selectedService.title} service. Please share more details.`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="services" className="services-section">
      <div className="services-container">

        <div className="services-heading">
          <span className="services-tag">WHAT I OFFER</span>
          <h2>
            My <span>Services</span>
          </h2>
          <p>
            Creative video editing services to bring your ideas to life.
            Choose a service and explore my work.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const videoId = getYouTubeId(service.youtubeUrl);
            const thumbnail = videoId
              ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
              : "";

            return (
              <article className="service-card" key={service.id}>

                <div className="service-thumbnail">
                  {thumbnail ? (
                    <img
                      src={thumbnail}
                      alt={`${service.title} sample`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="service-thumbnail-placeholder">
                      Add YouTube Sample Link
                    </div>
                  )}

                  <span className="service-category">
                    {service.category}
                  </span>

                  <button
                    className="service-play-button"
                    type="button"
                    onClick={() => setActiveVideo(service)}
                    aria-label={`Watch ${service.title} sample`}
                  >
                    <FaPlay />
                  </button>
                </div>

                <div className="service-card-content">
                  <div className="service-title-row">
                    <h3>{service.title}</h3>
                    <span className="service-price">{service.price}</span>
                  </div>

                  <p className="service-description">
                    {service.description}
                  </p>

                  <ul className="service-features">
                    {service.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <div className="service-card-actions">
                    <button
                      type="button"
                      className="service-sample-button"
                      onClick={() => setActiveVideo(service)}
                    >
                      <FaPlay /> Watch Sample
                    </button>

                    <button
                      type="button"
                      className="service-order-button"
                      onClick={() => setSelectedService(service)}
                    >
                      Order Now <FaArrowRight />
                    </button>
                  </div>
                </div>

              </article>
            );
          })}
        </div>

      </div>

      {/* YOUTUBE VIDEO POPUP */}
      {activeVideo && (
        <div
          className="service-modal-overlay"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="service-video-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="service-modal-close"
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              <FaTimes />
            </button>

            <h3>{activeVideo.title} - Sample Work</h3>

            {getYouTubeId(activeVideo.youtubeUrl) ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${getYouTubeId(
                  activeVideo.youtubeUrl
                )}?autoplay=1&rel=0`}
                title={`${activeVideo.title} sample video`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <p>Please add a valid YouTube video URL for this service.</p>
            )}
          </div>
        </div>
      )}

      {/* ORDER OPTIONS POPUP */}
      {selectedService && (
        <div
          className="service-modal-overlay"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="service-order-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="service-modal-close"
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close order options"
            >
              <FaTimes />
            </button>

            <span className="services-tag">START YOUR PROJECT</span>
            <h3>{selectedService.title}</h3>
            <p>
              Starting at <strong>{selectedService.price}</strong>.
              Contact me to discuss your project requirements.
            </p>

            <button
              type="button"
              className="order-option whatsapp-option"
              onClick={openWhatsApp}
            >
              <FaWhatsapp /> Order via WhatsApp
            </button>

            <a
              href={`#contact`}
              className="order-option contact-option"
              onClick={() => setSelectedService(null)}
            >
              <FaEnvelope /> Go to Contact Form
            </a>
          </div>
        </div>
      )}

    </section>
  );
}

export default Services;
