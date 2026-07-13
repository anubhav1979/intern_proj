/**
 * Home page of the prototype.  This acts as the entry point to the
 * application, such as listing personas or providing a welcome message.
 */

import Image from "next/image";

import Link from "next/link";

import PersonaCard from "../components/PersonaCard";

import { personas } from "../lib/personas";

export default function HomePage() {
  return (
    <main>
      <header className="navbar">

        <div className="logoContainer">
          <Image
            src="/a_little_zoomed.jpeg"
            alt="Epiphany OS Logo"
            width={50}
            height={50}
          />

          <h1 className="companyName">
            Epiphany OS
          </h1>
        </div>

        <div className="buttonContainer">
          
          <Link href="/feedback">
            <button>Feedback</button>
          </Link>

          <Link href="/profile">
            <button>Profile</button>
          </Link>

          <Link href="/email/change">
            <button>Switch Account</button>
          </Link>

        </div>

      </header>

      <section className="heroSection">
        <div className="heroHeader">
          <Link href="/favourite_persona">
            <button className="primaryButton">
              Tell us about your favourite persona
            </button>
          </Link>

          <h1 className="welcomeHeading">
            Welcome to the Epiphany OS
          </h1>
        </div>

        <div className="personaSection">

          <h2 className="subHeading">
            Who would you like to talk to today?
          </h2>

          <div className="cardGrid">
            {Object.values(personas).map((persona) => (
              <PersonaCard
                key={persona.id}
                {...persona}
              />
            ))}
          </div>

        </div>
      </section>


      <footer className="footer">
          <p className="footerText">
            Follow us on our socials
          </p>

          <div className="socialLinks">
            <a
              href="https://www.instagram.com/epiphany.os_?igsh=MWI4ZHcyOG53N3FrYw%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
            >
              <Image
                src="/instalogo.png"
                alt="Instagram"
                width={40}
                height={40}
              />
            </a>

            <a
              href="https://www.youtube.com/@EpiphanyOS"
              target="_blank"
              rel="noopener noreferrer"
              title="YouTube"
            >
              <Image
                src="/youtubelogo.png"
                alt="YouTube"
                width={40}
                height={40}
              />
            </a>

            <a
              href="https://www.linkedin.com/company/ephiphanyos"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
            >
              <Image
                src="/linkedinlogo.png"
                alt="LinkedIn"
                width={40}
                height={40}
              />
            </a>
          </div>
      </footer>
    </main>
  );
}