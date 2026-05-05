import React from "react";
import "./Gallery.css";

const Gallery = () => {
  const [activeCategory, setActiveCategory] = React.useState("All");

  const galleryData = [
    {
      src: "/images/photo_1_2025-06-27_05-08-02.jpg",
      category: "Architecture",
      title: "Church Facade",
    },
    {
      src: "/images/photo_2_2025-06-27_05-08-02.jpg",
      category: "Architecture",
      title: "Bell Tower",
    },
    {
      src: "/images/photo_2025-06-29_10-30-16.jpg",
      category: "Murals",
      title: "Sacred Mural",
    },
    {
      src: "/images/photo_4_2025-06-27_05-08-02.jpg",
      category: "Murals",
      title: "Royal Influence",
    },
    {
      src: "/images/photo_5_2025-06-27_05-08-02.jpg",
      category: "Murals",
      title: "Royal Throne",
    },
    {
      src: "/images/photo_6_2025-06-27_05-08-02.jpg",
      category: "Murals",
      title: "Sacred Art",
    },
    {
      src: "/images/photo_7_2025-06-27_05-08-02.jpg",
      category: "Architecture",
      title: "Museum ",
    },
    {
      src: "/images/photo_8_2025-06-27_05-08-02.jpg",
      category: "Architecture",
      title: "Abinet School",
    },
    {
      src: "/images/photo_12_2025-06-27_05-08-02.jpg",
      category: "Architecture",
      title: "Abinet School",
    },
    {
      src: "/images/photo_10_2025-06-27_05-08-02.jpg",
      category: "Architecture",
      title: "Vivid Detail",
    },
    {
      src: "/images/photo_9_2025-06-27_05-08-02.jpg",
      category: "Architecture",
      title: "Architectural Detail",
    },
    {
      src: "/images/photo_14_2025-06-27_05-08-02.jpg",
      category: "Architecture",
      title: "Abinet School",
    },
  ];

  const categories = ["All", "Architecture", "Murals"];

  const filteredImages =
    activeCategory === "All"
      ? galleryData
      : galleryData.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="gallery-section">
      <div className="section-title">
        <h2>Sacred Beauty</h2>
        <p>
          Explore the architecture and murals of Reise Adbarat Wogedamat Dagmit
          Tsion Addis Alem Mariam Church.
        </p>
      </div>

      <div className="gallery-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredImages.map((item, index) => (
          <div key={index} className="gallery-item">
            <img src={item.src} alt={item.title} />
            <div className="gallery-overlay">
              <span>{item.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
