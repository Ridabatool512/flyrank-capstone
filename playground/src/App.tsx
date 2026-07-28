import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import { Modal } from "./components/Modal";
import { Tabs } from "./components/Tabs";
import { Disclosure } from "./components/Disclosure";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section className="demo-section">
        <h2>ARIA Playground</h2>
        <p className="demo-intro">
          Three interactive components built by hand following the{" "}
          <a
            href="https://www.w3.org/WAI/ARIA/apg/patterns/"
            target="_blank"
            rel="noopener noreferrer"
          >
            WAI-ARIA Authoring Practices
          </a>
          .
        </p>

        {/* ---- Modal ---- */}
        <article className="demo-block">
          <h3>1. Modal Dialog</h3>
          <p>Opens a focus-trapping dialog. Press Escape or click the backdrop to close.</p>
          <button
            type="button"
            className="demo-trigger"
            onClick={() => setModalOpen(true)}
          >
            Open Modal
          </button>
          <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Hello, ARIA!">
            <p>
              This modal traps focus. Try pressing <kbd>Tab</kbd> to cycle through
              focusable elements, or <kbd>Escape</kbd> to close.
            </p>
            <p>
              Focus returns to the trigger button when the dialog is dismissed.
            </p>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button
                type="button"
                className="demo-trigger"
                onClick={() => alert("Action!")}
              >
                Confirm
              </button>
              <button
                type="button"
                className="demo-trigger demo-trigger--secondary"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </button>
            </div>
          </Modal>
        </article>

        {/* ---- Tabs ---- */}
        <article className="demo-block">
          <h3>2. Tabs</h3>
          <p>
            Navigate with <kbd>ArrowLeft</kbd> / <kbd>ArrowRight</kbd>. Use{" "}
            <kbd>Home</kbd> and <kbd>End</kbd> to jump.
          </p>
          <Tabs
            tabs={[
              { id: "html", label: "HTML" },
              { id: "css", label: "CSS" },
              { id: "js", label: "JavaScript" },
            ]}
          >
            <p>
              HyperText Markup Language — the standard markup language for
              creating web pages and web applications.
            </p>
            <p>
              Cascading Style Sheets — a style sheet language used for describing
              the presentation of a document written in HTML.
            </p>
            <p>
              JavaScript — a high-level, interpreted programming language that
              conforms to the ECMAScript specification.
            </p>
          </Tabs>
        </article>

        {/* ---- Disclosure ---- */}
        <article className="demo-block">
          <h3>3. Disclosure</h3>
          <p>
            Toggle hidden content with a button. Press <kbd>Enter</kbd> or{" "}
            <kbd>Space</kbd> to toggle.
          </p>
          <Disclosure title="What is ARIA?">
            <p>
              Accessible Rich Internet Applications (ARIA) is a set of attributes
              that define ways to make web content and web applications more
              accessible to people with disabilities.
            </p>
          </Disclosure>
          <div style={{ marginTop: 8 }}>
            <Disclosure title="Why keyboard accessibility?">
              <p>
                Many users rely solely on a keyboard to navigate — including
                people with motor disabilities, power users, and screen reader
                users. Every interactive widget must be fully operable by
                keyboard alone.
              </p>
            </Disclosure>
          </div>
        </article>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;

