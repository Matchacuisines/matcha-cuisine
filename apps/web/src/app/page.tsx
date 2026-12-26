import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Leaf,
  Sparkles,
  Star,
} from "lucide-react";

const highlights = [
  {
    number: "01",
    title: "Made for Bloxburg",
    description:
      "A little something special for your next Welcome to Bloxburg moment.",
    icon: Leaf,
  },
  {
    number: "02",
    title: "A menu to explore",
    description:
      "Browse our food selection and find something you'll love.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "A sweeter experience",
    description:
      "Enjoy a cozy, carefully designed ordering experience from start to finish.",
    icon: Star,
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-cloud hero-cloud-one" aria-hidden="true" />
        <div className="hero-cloud hero-cloud-two" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />

        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              YOUR LITTLE BLOXBURG FOOD SPOT
              <Leaf size={14} aria-hidden="true" />
            </div>

            <h1>
              A little taste
              <br />
              of <span>matcha magic.</span>
            </h1>

            <p className="hero-description">
              Welcome to Matcha Cuisine, where cozy vibes meet your
              favorite Bloxburg food experience. Find your next favorite
              bite and make every little moment sweeter.
            </p>

            <div className="hero-buttons">
              <Link href="/menu" className="button-primary">
                Explore the menu
                <ArrowRight size={17} aria-hidden="true" />
              </Link>

              <Link href="/about" className="button-secondary">
                Get to know us
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="hero-note">
              <span className="hero-note-icon">
                <Check size={14} aria-hidden="true" />
              </span>
              A cozy little corner of Bloxburg
            </div>
          </div>

          <div className="hero-art" aria-label="Decorative matcha-inspired artwork">
            <div className="art-halo art-halo-back" />
            <div className="art-halo art-halo-front" />

            <div className="art-sparkle art-sparkle-one">✧</div>
            <div className="art-sparkle art-sparkle-two">✦</div>
            <div className="art-sparkle art-sparkle-three">✧</div>

            <div className="art-leaf art-leaf-one">
              <Leaf size={42} strokeWidth={1.2} />
            </div>
            <div className="art-leaf art-leaf-two">
              <Leaf size={29} strokeWidth={1.2} />
            </div>

            <div className="matcha-cup">
              <div className="cup-rim" />
              <div className="cup-foam">
                <span className="foam-heart">♡</span>
              </div>
              <div className="cup-body">
                <span className="cup-logo-leaf">
                  <Leaf size={24} strokeWidth={1.4} />
                </span>
                <span className="cup-logo-text">matcha</span>
                <span className="cup-logo-small">CUISINE</span>
              </div>
              <div className="cup-base" />
            </div>

            <div className="art-caption">
              <span className="caption-flower">✿</span>
              <div>
                <strong>A little lovely</strong>
                <span>made with matcha magic</span>
              </div>
            </div>

            <div className="art-side-note">
              <span>slow down</span>
              <span className="side-note-line" />
              <span>enjoy a little</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>MADE FOR LITTLE MOMENTS</span>
          <ArrowDownRight size={16} aria-hidden="true" />
        </div>
      </section>

      <section className="welcome-section">
        <div className="section-heading">
          <span className="section-kicker">
            <span>✳</span> A WARM LITTLE WELCOME
          </span>

          <h2>
            Your next favorite
            <br />
            <span>moment starts here.</span>
          </h2>

          <p>
            Whether you're stopping by for a quick bite or exploring
            something new, we're happy to have you here.
          </p>
        </div>

        <div className="highlight-grid">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <article className="highlight-card" key={item.number}>
                <div className="highlight-card-top">
                  <span className="highlight-number">{item.number}</span>
                  <span className="highlight-icon">
                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="highlight-decoration" aria-hidden="true">
                  ✧
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="featured-section">
        <div className="featured-heading">
          <div>
            <span className="section-kicker">
              <span>✳</span> THE COMMUNITY'S FAVOURITES
            </span>
            <h2>
              This week's <em>most ordered.</em>
            </h2>
            <p>A little look at the foods everyone is loving.</p>
          </div>

          <span className="featured-week-label">
            <span className="featured-status-dot" />
            Weekly favourites
          </span>
        </div>

        <div className="featured-scroll">
          <article className="featured-food-card">
            <div className="featured-food-visual food-pancakes">
              🥞
              <span className="food-rank">01</span>
            </div>
            <div className="featured-food-info">
              <span className="food-category">BREAKFAST</span>
              <h3>Fluffy Pancakes</h3>
              <p>A cosy classic worth coming back for.</p>
            </div>
          </article>

          <article className="featured-food-card">
            <div className="featured-food-visual food-cake">
              🍰
              <span className="food-rank">02</span>
            </div>
            <div className="featured-food-info">
              <span className="food-category">SWEET TREATS</span>
              <h3>Strawberry Cake</h3>
              <p>A little sweetness for your day.</p>
            </div>
          </article>

          <article className="featured-food-card">
            <div className="featured-food-visual food-burger">
              🍔
              <span className="food-rank">03</span>
            </div>
            <div className="featured-food-info">
              <span className="food-category">MAINS</span>
              <h3>Classic Burger</h3>
              <p>A favourite for your next Bloxburg meal.</p>
            </div>
          </article>

          <article className="featured-food-card">
            <div className="featured-food-visual food-cookies">
              🍪
              <span className="food-rank">04</span>
            </div>
            <div className="featured-food-info">
              <span className="food-category">SWEET TREATS</span>
              <h3>Chocolate Cookies</h3>
              <p>Small treats, big cosy energy.</p>
            </div>
          </article>
        </div>

        <div className="featured-scroll-note">
          <span>SWIPE TO DISCOVER</span>
          <span aria-hidden="true">⟶</span>
        </div>
      </section>

      <section className="closing-note">
        <div className="closing-flower" aria-hidden="true">
          ✿
        </div>
        <p>A little kindness, a little sweetness, a little matcha magic.</p>
        <span>WE'RE SO HAPPY YOU'RE HERE</span>
      </section>
    </>
  );
}