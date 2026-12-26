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
        <div className="welcome-cloud welcome-cloud-one" aria-hidden="true" />
        <div className="welcome-cloud welcome-cloud-two" aria-hidden="true" />

        <div className="welcome-content">
          <div className="welcome-heading">
            <span className="section-kicker">
              <span>✳</span> A LITTLE ABOUT US
            </span>

            <h2>
              A little place to
              <br />
              <em>feel at home.</em>
            </h2>

            <p>
              Good food, kind people, and little moments
              that make you smile. That's the heart of
              Matcha Cuisine.
            </p>
          </div>

          <div className="welcome-cards">
            <article className="welcome-card welcome-card-care">
              <div className="welcome-illustration" aria-hidden="true">
                <span className="illustration-cloud" />
                <span className="illustration-sparkle sparkle-left">✦</span>
                <span className="illustration-main">♡</span>
                <span className="illustration-sparkle sparkle-right">✧</span>
                <span className="illustration-caption">with love</span>
              </div>

              <span className="welcome-card-number">01 — THE LITTLE DETAILS</span>
              <h3>Made with care</h3>
              <p>
                Every order gets a little extra love,
                thought, and attention to detail.
              </p>
            </article>

            <article className="welcome-card welcome-card-community">
              <div className="welcome-illustration" aria-hidden="true">
                <span className="illustration-cloud" />
                <span className="illustration-sparkle sparkle-left">✧</span>
                <span className="illustration-main">✿</span>
                <span className="illustration-sparkle sparkle-right">✦</span>
                <span className="illustration-caption">grow together</span>
              </div>

              <span className="welcome-card-number">02 — OUR LITTLE CORNER</span>
              <h3>A cosy community</h3>
              <p>
                A friendly little corner to connect,
                share joy, and feel welcome.
              </p>
            </article>

            <article className="welcome-card welcome-card-moments">
              <div className="welcome-illustration" aria-hidden="true">
                <span className="illustration-cloud" />
                <span className="illustration-sparkle sparkle-left">✦</span>
                <span className="illustration-main">☁</span>
                <span className="illustration-sparkle sparkle-right">✧</span>
                <span className="illustration-caption">little joys</span>
              </div>

              <span className="welcome-card-number">03 — SOMETHING SWEET</span>
              <h3>Sweet little moments</h3>
              <p>
                From everyday favourites to seasonal
                treats, there's always something lovely.
              </p>
            </article>
          </div>

          <div className="welcome-footer-note">
            <span className="welcome-footer-flower" aria-hidden="true">✿</span>
            <span>A little kindness goes a long way.</span>
            <span className="welcome-footer-flower" aria-hidden="true">✿</span>
          </div>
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
