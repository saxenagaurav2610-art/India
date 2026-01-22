import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, History, Camera, MessageSquare, Globe, Heart } from "lucide-react";
import "./App.css";

function App() {
  const [feedback, setFeedback] = useState("");

  const galleryImages = [
    { url: "https://plus.unsplash.com/premium_photo-1697729636512-61ef6695d115?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dGFqJTIwbWFoYWwlMjBpbmRpYXxlbnwwfHwwfHx8MA%3D%3D", title: "Taj Mahal, Agra" },
    { url: "https://t4.ftcdn.net/jpg/04/08/25/05/360_F_408250543_MVaEVGeWxb4FiFy7mEGKj8nfYkwoAZON.jpg", title: "Varanasi Ghats" },
    { url: "https://media.istockphoto.com/id/489343716/photo/humayuns-tomb-delhi-india-cngltrv1109.jpg?s=612x612&w=0&k=20&c=iMkNqT3EHq5jYu6QUT5IoHL5-FE_YRqLA9pviP74zkU=", title: "Humayun's Tomb" }
  ];

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="logo">
          <Globe className="icon-spin" /> <span>INDIA</span>
        </div>
        <ul className="nav-links">
          <li><a href="#heritage">Heritage</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#feedback">Feedback</a></li>
        </ul>
      </nav>

      <header className="hero">
        <div className="hero-overlay">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="hero-text"
          >
            <span className="subtitle">Discover the Land of Mysteries</span>
            <h1>The Soul of <span className="highlight">India</span></h1>
            <p>From the snow-capped Himalayas to the tropical backwaters of Kerala, explore the vibrant colors of Indian culture.</p>
            <a href="#heritage" className="cta-btn">Begin Journey</a>
          </motion.div>
        </div>
      </header>

      <section id="heritage" className="section heritage-section">
        <div className="section-header">
          <History color="#FF9933" />
          <h2>The Timeless History</h2>
          <div className="underline"></div>
        </div>
        
        <div className="content-grid">
          <div className="text-content">
            <h3>5,000 Years of Civilization</h3>
            <p>India is a cradle of civilization. Our history isn't just about dates; it's about the evolution of philosophy, mathematics (the discovery of Zero), and spirituality that changed the world.</p>
            <div className="fact-box">
              <strong>Did you know?</strong> India has never invaded any country in her last 10,000 years of history.
            </div>
          </div>
          <div className="image-accent">
            <img src="https://images.unsplash.com/photo-1585123334904-845d60e97b29?q=80&w=800" alt="Sculpture" />
          </div>
        </div>
      </section>

      <section id="gallery" className="section gallery-section">
        <div className="section-header">
          <Camera color="#138808" />
          <h2>Visual Heritage</h2>
          <p>Click on the images to experience the grandeur.</p>
        </div>
        <div className="image-grid">
          {galleryImages.map((img, index) => (
            <motion.div 
              key={index} 
              whileHover={{ y: -10 }}
              className="gallery-card"
              onClick={() => alert(`Exploring ${img.title}`)}
            >
              <img src={img.url} alt={img.title} />
              <div className="card-caption">{img.title}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="feedback" className="section feedback-section">
        <div className="feedback-container">
          <h2>  Share Your Thoughts</h2>
          <p>We'd love to hear your perspective on Indian heritage.</p>
          <div className="input-group">
            <textarea 
              placeholder="Your message..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
            <button className="submit-btn">Send Message</button>
          </div>
        </div>
      </section>

      <footer>
        <p>Made by Gaurav Saxena for the Samatrix Web Dev Task</p>
        <p className="ip-note">Accessible via: http://localhost:5173/</p>
      </footer>
    </div>
  );
}

export default App;