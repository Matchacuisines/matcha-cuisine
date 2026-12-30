import { ArrowDownRight, Leaf } from "lucide-react";
import FoodCard from "../components/food-card";
import "./page.css";

export default function HomePage() {
  return (
<>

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
<span className="hero-note-icon" aria-hidden="true">
  ✿
</span>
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

<div
  className="featured-scroll"
  role="region"
  aria-label="This week's featured foods"
  tabIndex={0}
>
  <FoodCard
    name="Fluffy Pancakes"
    category="BREAKFAST"
    description="A cosy classic worth coming back for."
    emoji="🥞"
    rank="01"
    visualClass="food-pancakes"
  />

  <FoodCard
    name="Strawberry Cake"
    category="SWEET TREATS"
    description="A little sweetness for your day."
    emoji="🍰"
    rank="02"
    visualClass="food-cake"
  />

  <FoodCard
    name="Classic Burger"
    category="MAINS"
    description="A favourite for your next Bloxburg meal."
    emoji="🍔"
    rank="03"
    visualClass="food-burger"
  />

  <FoodCard
    name="Chocolate Cookies"
    category="SWEET TREATS"
    description="Small treats, big cosy energy."
    emoji="🍪"
    rank="04"
    visualClass="food-cookies"
  />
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
</>
  );
}
