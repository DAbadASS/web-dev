


import { useState } from 'react';
import grass from './assets/grass.jpg';
import './App.css';

// Slideshow component for favorite videos
function VideoSlideshow() {
  const videos = [
    "https://www.youtube.com/embed/CxJq5B2j3FE?si=BhKBGX8zTwoQB4rm",
    "https://www.youtube.com/embed/c54WSOI-MMc?si=4IPuGhJmAcexAJ_t",
    "https://www.youtube.com/embed/8JzDgGLOnHg?si=TUlM2Po19-JWZcO9"
  ];
  const [current, setCurrent] = useState(0);

  const goBack = () => setCurrent((current - 1 + videos.length) % videos.length);
  const goForward = () => setCurrent((current + 1) % videos.length);

  return (
    <div className="slideshow-container">
      <button className="arrow-btn" onClick={goBack} aria-label="Previous video">{'<'}</button>
      <iframe
        width="420"
        height="315"
        src={videos[current]}
        title={`Favorite Video ${current + 1}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
      <button className="arrow-btn" onClick={goForward} aria-label="Next video">{'>'}</button>
    </div>
  );
}

function App() {
  return (
    <div className="personal-website">
      <header className="header-flex">
        <div className="header-text">
          <h1>Troy b</h1>
          <h2>Welcome to My Personal Website</h2>
        </div>
        <img src={grass} alt="grass" className="grass-img" />
      </header>
      <section className="intro">
        <p>
          Hi I am Troy Berrige I am 10 years old and i have a lawn business! I weed wack, mow, and blow.
        </p>
        <p>
          On this site, you'll find more about me, my interests, and my projects. Feel free to connect or reach out!
        </p>
      </section>
      <section className="about spaced-section">
        <h3>About Me</h3>
        <div>
          <p>🌍 <strong>Based in:</strong> Boise, ID</p>
          <p>📫 <strong>Contact:</strong> 208-951-3377</p>
        </div>
      </section>
      <section className="projects spaced-section projects-section">
        <h3>Informational Sites</h3>
        <div className="info-links">
          <a href="https://ironcabin.co/electroculture/" target="_blank" rel="noopener noreferrer">About Electroculture</a>
          <br/>
         
        </div>
      </section>
      <section className="projects spaced-section projects-section">
        <h3>Favorite Videos</h3>
        <VideoSlideshow />
      </section>
      <footer>
        <p>© 2025 Troy B. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
