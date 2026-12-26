
import { ArrowDownRight, Leaf } from "lucide-react";

export default function HomePage() {
  return (
    <main>

      <section className="hero-section">
        <div className="hero-grain" aria-hidden="true" />

        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-line" />
              A LITTLE TASTE OF HAPPINESS
            </span>

            <h1>
              A little more
              <br />
              <span>matcha magic.</span>
            </h1>

            <p className="hero-description">
              Thoughtfully made Bloxburg food, a cosy
              community, and a little sweetness in
              every order. Welcome to your new favourite
              little corner of Matcha Cuisine.
            </p>

            <div className="hero-buttons">
              <a href="/menu" className="button-primary">
                Explore the menu
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>

              <a href="/about" className="button-secondary">
                Get to know us
              </a>
            </div>

            <div className="hero-note">
              <span className="hero-note-icon">✿</span>
              <span>A little kindness in every order.</span>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="art-halo art-halo-back" />
            <div className="art-halo art-halo-front" />

            <div className="matcha-cup">
              <div className="cup-rim" />
              <div className="cup-foam">
                <span className="foam-heart">♡</span>
              </div>

              <div className="cup-body">
                <div className="cup-logo-leaf">
                  <Leaf size={23} />
                </div>
                <span className="cup-logo-text">matcha</span>
                <span className="cup-logo-small">CUISINE</span>
              </div>

              <div className="cup-base" />
            </div>

            <span className="art-sparkle art-sparkle-one">✦</span>
            <span className="art-sparkle art-sparkle-two">✧</span>
            <span className="art-sparkle art-sparkle-three">✳</span>

            <span className="art-leaf art-leaf-one">❧</span>
            <span className="art-leaf art-leaf-two">❧</span>

            <div className="art-caption">
              <span className="caption-flower">✿</span>
              <div>
                <strong>Made with love</strong>
                <span>A little matcha magic</span>
              </div>
            </div>

            <div className="art-side-note">
              <span className="side-note-line" />
              MADE FOR LITTLE MOMENTS
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>MADE FOR LITTLE MOMENTS</span>
          <ArrowDownRight size={16} aria-hidden="true" />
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

      <section className="welcome-section">
        <div className="welcome-heading">
          <span className="section-kicker">
            <span>✳</span> WELCOME TO MATCHA CUISINE
          </span>
          <h2>
            Made with love,
            <br />
            <em>served with a smile.</em>
          </h2>
          <p>
            More than a menu, Matcha Cuisine is a little
            corner of Bloxburg made for sharing good food
            and making sweet memories.
          </p>
        </div>

        <div className="welcome-cards">
          <article className="welcome-card">
            <span className="welcome-card-icon">♡</span>
            <h3>Made with care</h3>
            <p>
              Every order is handled with a little extra
              love and attention.
            </p>
          </article>

          <article className="welcome-card">
            <span className="welcome-card-icon">✿</span>
            <h3>A cosy community</h3>
            <p>
              Find your people, share a little joy, and
              feel right at home.
            </p>
          </article>

          <article className="welcome-card">
            <span className="welcome-card-icon">☁</span>
            <h3>Sweet little moments</h3>
            <p>
              From everyday favourites to seasonal
              treats, there's always something lovely.
            </p>
          </article>
        </div>
      </section>

      <section className="closing-note">
        <div className="closing-flower" aria-hidden="true">
          ✿
        </div>
        <p>A little kindness, a little sweetness, a little matcha magic.</p>
        <span>WE'RE SO HAPPY YOU'RE HERE</span>
      </section>
    </main>
  );
}
