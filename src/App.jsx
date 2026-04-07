import { useEffect, useState } from "react";
import "./index.css";
import spaceBg from "./assets/space-bg.jpg";

import grassgreen from "./assets/grassgreen.png";
import stargreen from "./assets/stargreen.png";
import moongreen from "./assets/moongreen.png";
import invadergreen from "./assets/invadergreen.png";
import linkedingreen from "./assets/linkedingreen.png";
import githubgreen from "./assets/githubgreen.png";

export default function App() {
  const [activeWindow, setActiveWindow] = useState("welcome");
  const [apodData, setApodData] = useState(null);
  const [apodLoading, setApodLoading] = useState(false);
  const [apodError, setApodError] = useState("");

  useEffect(() => {
    if (activeWindow !== "apod" || apodData) return;

    const fetchApod = async () => {
      setApodLoading(true);
      setApodError("");

      try {
        const response = await fetch(
          "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch APOD data.");
        }

        const data = await response.json();
        setApodData(data);
      } catch (error) {
        setApodError("Unable to load Astronomy Picture of the Day right now.");
        console.error(error);
      } finally {
        setApodLoading(false);
      }
    };

    fetchApod();
  }, [activeWindow, apodData]);

  return (
    <main className="desktop">
      <div
        className="desktop-wallpaper"
        style={{ backgroundImage: `url(${spaceBg})` }}
      />
      <div className="desktop-overlay" />
      <div className="grid-overlay" />
      <div className="scanlines" />

      <aside className="desktop-icons">
        <button className="app-icon" onClick={() => setActiveWindow("welcome")}>
          <img src={grassgreen} alt="" className="app-image" />
          <span className="app-label">ABOUT</span>
        </button>

        <button className="app-icon" onClick={() => setActiveWindow("asteroid")}>
          <img src={stargreen} alt="" className="app-image" />
          <span className="app-label">ASTEROID</span>
        </button>

        <button className="app-icon" onClick={() => setActiveWindow("apod")}>
          <img src={moongreen} alt="" className="app-image" />
          <span className="app-label">APOD</span>
        </button>

        <a
          className="app-icon"
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          <img src={invadergreen} alt="" className="app-image" />
          <span className="app-label">RESUME</span>
        </a>

        <a
          className="app-icon"
          href="https://linkedin.com/in/eman-abu-ali"
          target="_blank"
          rel="noreferrer"
        >
          <img src={linkedingreen} alt="" className="app-image" />
          <span className="app-label">LINKEDIN</span>
        </a>

        <a
          className="app-icon"
          href="https://github.com/emananana"
          target="_blank"
          rel="noreferrer"
        >
          <img src={githubgreen} alt="" className="app-image" />
          <span className="app-label">GITHUB</span>
        </a>
      </aside>

      <section className="window">
        <div className="window-bar">
          <span className="window-dot red" />
          <span className="window-dot yellow" />
          <span className="window-dot green" />
          <p className="window-title">ALPHA BASE // MISSION CONTROL</p>
        </div>

        <div className="window-content">
          {activeWindow === "welcome" && (
            <>
              <p className="window-label">SYSTEM ENTRY // EMAN OS</p>
              <h1>MISSION LOG</h1>
              <p>
                Hi! My name is Eman Abu-Ali. I am a Computer Science master’s student working across AI, computer
                vision, and space-focused applications.
              </p>
              <p>
                This interface is a small mission-control desktop for my
                projects, interests, and work.
              </p>
            </>
          )}

          {activeWindow === "asteroid" && (
            <>
              <p className="window-label">PROJECT FILE // ASTEROID ANALYZER</p>
              <h1>ASTEROID RISK ANALYZER</h1>
              <p>
                A machine learning pipeline using NASA Near-Earth Object data to
                classify potentially hazardous asteroids based on size,
                velocity, and proximity.
              </p>
              <a
                href="https://github.com/emananana/asteroid-risk-analyzer"
                target="_blank"
                rel="noreferrer"
              >
                VIEW PROJECT REPOSITORY →
              </a>
            </>
          )}

          {activeWindow === "apod" && (
            <>
              <p className="window-label">NASA FEED // APOD</p>
              <h1>ASTRONOMY PICTURE OF THE DAY</h1>

              {apodLoading && <p>Loading APOD transmission...</p>}

              {apodError && <p>{apodError}</p>}

              {!apodLoading && !apodError && apodData && (
              <div className="apod-card">
                {apodData.media_type === "image" ? (
                  <img
                    src={apodData.url}
                    alt={apodData.title}
                    className="apod-image"
                  />
                ) : (
                  <div className="apod-fallback">
                    <p>This APOD entry is not an image.</p>
                    <a href={apodData.url} target="_blank" rel="noreferrer">
                      OPEN MEDIA →
                    </a>
                  </div>
                )}

                <div className="apod-meta">
                  <h2 className="apod-title">{apodData.title}</h2>
                  <p className="apod-date">{apodData.date}</p>
                  <p className="apod-description">{apodData.explanation}</p>
                </div>
              </div>
              )}
            </>
          )}
        </div>

        <div className="hud-corner">
          <div className="hud-line" />
          <div className="hud-line short" />
          <div className="hud-grid">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>

      <div className="radar-panel">
        <div className="radar-ring ring-1" />
        <div className="radar-ring ring-2" />
        <div className="radar-ring ring-3" />
        <div className="radar-sweep" />
        <span className="radar-dot dot-1" />
        <span className="radar-dot dot-2" />
        <span className="radar-dot dot-3" />
      </div>

      <div className="system-panel">
        <p>SYS STATUS: NOMINAL</p>
        <p>CORE TEMP: 42°C</p>
        <p>UPTIME: 04:12:33</p>
        <p>ACTIVE MODULE: NAVIGATION</p>
      </div>

      <footer className="desktop-statusbar">
        <span>eman os</span>
        <span>mission status: online</span>
      </footer>
    </main>
  );
}