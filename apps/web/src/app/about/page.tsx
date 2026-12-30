import Link from "next/link";
import "./about.css";

const values = [
  {
    number: "01",
    icon: "♡",
    title: "Made with care",
    description:
      "Every order is an opportunity to bring someone a little happiness. We believe the small details make all the difference.",
    className: "about-value-care",
  },
  {
    number: "02",
    icon: "✿",
    title: "A cosy community",
    description:
      "Matcha Cuisine is more than food. It is a place to meet kind people, share experiences, and enjoy Bloxburg together.",
    className: "about-value-community",
  },
  {
    number: "03",
    icon: "☘",
    title: "Always growing",
    description:
      "We love bringing fresh ideas, seasonal treats, and new experiences to our community as Matcha Cuisine continues to grow.",
    className: "about-value-growth",
  },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <span className="about-decoration about-decoration-one" aria-hidden="true">
          ✿
        </span>
        <span className="about-decoration about-decoration-two" aria-hidden="true">
          ✧
        </span>

        <div className="about-hero-content">
          <span className="about-eyebrow">
            <span aria-hidden="true">✳</span>
            A LITTLE INTRODUCTION
          </span>

          <h1>
            A little place to
            <br />
            <em>feel at home.</em>
          </h1>

          <p>
            Good food, kind people, and a little matcha magic.
            Welcome to the heart of Matcha Cuisine, where every
            order and every connection means something.
          </p>

          <div className="about-hero-actions">
            <Link href="/menu" className="about-button about-button-primary">
              Explore our menu <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/" className="about-button about-button-secondary">
              Back home
            </Link>
          </div>

          <div className="about-hero-note">
            <span aria-hidden="true">♡</span>
            A little kindness goes a long way.
          </div>
        </div>

        <div className="about-hero-art" aria-hidden="true">
          <div className="about-art-orbit about-art-orbit-back" />
          <div className="about-art-orbit about-art-orbit-front" />

          <div className="about-art-card">
            <span className="about-art-top">A LITTLE NOTE FROM US</span>
            <div className="about-art-cup">
              <div className="about-cup-foam">
                <span>♡</span>
              </div>
              <div className="about-cup-body">
                <span className="about-cup-leaf">❧</span>
                <span className="about-cup-brand">matcha</span>
                <span className="about-cup-subtitle">CUISINE</span>
              </div>
              <div className="about-cup-base" />
            </div>
            <span className="about-art-caption">
              Made with a little love
            </span>
          </div>

          <span className="about-art-flower about-art-flower-one">✿</span>
          <span className="about-art-flower about-art-flower-two">✧</span>
          <span className="about-art-flower about-art-flower-three">✳</span>

          <div className="about-art-sticker">
            <span aria-hidden="true">♡</span>
            YOUR LITTLE CORNER
          </div>
        </div>

        <div className="about-hero-bottom">
          <span>GOOD FOOD. KIND PEOPLE. LITTLE JOYS.</span>
          <span aria-hidden="true">✿</span>
        </div>
      </section>

      <section className="about-story" aria-labelledby="about-story-title">
        <div className="about-story-inner">
          <div className="about-story-label">
            <span aria-hidden="true">✳</span>
            THE HEART OF MATCHA CUISINE
          </div>

          <div className="about-story-grid">
            <div className="about-story-heading">
              <h2 id="about-story-title">
                More than a meal,
                <br />
                <em>it's a little moment.</em>
              </h2>
            </div>

            <div className="about-story-copy">
              <p>
                Matcha Cuisine brings together the joy of Bloxburg
                cooking and the warmth of a community that loves to
                share it. From everyday favourites to seasonal
                goodies, we want every experience to feel special.
              </p>

              <p>
                At the centre of everything is a simple idea:
                food can bring people together. We aim to make
                ordering enjoyable, celebrate creativity, and give
                our members a welcoming place to belong.
              </p>

              <div className="about-story-signature">
                <span aria-hidden="true">✿</span>
                <span>A little matcha magic, in everything we do.</span>
              </div>
            </div>
          </div>

          <div className="about-story-stamp" aria-hidden="true">
            <span>GROWN WITH</span>
            <strong>♡</strong>
            <span>COMMUNITY</span>
          </div>
        </div>
      </section>

      <section className="about-mission" aria-labelledby="about-mission-title">
        <div className="about-mission-inner">
          <div className="about-mission-illustration" aria-hidden="true">
            <div className="about-mission-circle">
              <span className="about-mission-sparkle">✧</span>
              <span className="about-mission-heart">♡</span>
              <span className="about-mission-flower">✿</span>
            </div>
            <span className="about-mission-caption">Little things matter</span>
          </div>

          <div className="about-mission-copy">
            <span className="about-eyebrow">
              <span aria-hidden="true">✳</span>
              WHAT WE BELIEVE IN
            </span>

            <h2 id="about-mission-title">
              Our mission is
              <br />
              <em>to spread a little joy.</em>
            </h2>

            <p>
              We want Matcha Cuisine to feel like a favourite little
              corner of Bloxburg: welcoming, creative, and full of
              thoughtful touches. Every interaction is a chance to
              make someone's day a little brighter.
            </p>

            <Link href="/menu" className="about-text-link">
              Find your next favourite <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="about-values" aria-labelledby="about-values-title">
        <div className="about-values-inner">
          <div className="about-values-heading">
            <span className="about-eyebrow">
              <span aria-hidden="true">✳</span>
              OUR LITTLE PROMISE
            </span>

            <h2 id="about-values-title">
              The things that make us <em>us.</em>
            </h2>

            <p>
              A few little values that guide the Matcha Cuisine
              experience, one order and one connection at a time.
            </p>
          </div>

          <div className="about-values-grid">
            {values.map((value) => (
              <article
                className={`about-value-card ${value.className}`}
                key={value.number}
              >
                <div className="about-value-card-top">
                  <span className="about-value-number">{value.number}</span>
                  <span className="about-value-icon" aria-hidden="true">
                    {value.icon}
                  </span>
                </div>

                <h3>{value.title}</h3>
                <p>{value.description}</p>

                <span className="about-value-flourish" aria-hidden="true">
                  ✳
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-community">
        <div className="about-community-inner">
          <span className="about-community-flower" aria-hidden="true">
            ✿
          </span>

          <span className="about-eyebrow">
            YOUR PLACE IN OUR LITTLE CORNER
          </span>

          <h2>
            There's always room
            <br />
            <em>at our table.</em>
          </h2>

          <p>
            Come explore the menu, discover something delicious,
            and be part of the Matcha Cuisine community.
          </p>

          <div className="about-community-actions">
            <Link href="/menu" className="about-button about-button-light">
              Browse the menu <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/" className="about-community-home">
              Return to homepage
            </Link>
          </div>

          <span className="about-community-footnote">
            MADE WITH A LITTLE MATCHA MAGIC
          </span>
        </div>
      </section>
    </div>
  );
}
