import {
  ArrowRight,
  CaretRight,
  Plus,
  Star,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { catalog, reviews, tones } from "./content";
import { ShadeFinder } from "./ShadeFinder";
import {
  AddButton,
  BeautyCard,
  findProduct,
  money,
  Photo,
  ProductImage,
} from "./shop";

const bestsellers = [
  "cloud-tint",
  "overnight-lip-mask",
  "daily-gel-cream",
  "barrier-mist",
];

function MiniProducts({ slugs }: { slugs: string[] }) {
  return (
    <div className="mini-products">
      {slugs.map((slug) => {
        const product = findProduct(slug)!;
        return (
          <Link key={slug} to="/products/$slug" params={{ slug }}>
            <ProductImage product={product} sizes="(max-width: 639px) 33vw, 180px" />
            <h3>{product.name}</h3>
            <span>{money(product.price)}</span>
          </Link>
        );
      })}
    </div>
  );
}

export function Review({
  review,
  showProduct = false,
}: {
  review: (typeof reviews)[number];
  showProduct?: boolean;
}) {
  const tone = tones.find((item) => review.detail.startsWith(item.name));
  return (
    <figure className="review">
      <div
        className="stars"
        role="img"
        aria-label={`${review.stars} out of 5 stars`}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={16}
            weight={star <= review.stars ? "fill" : "regular"}
          />
        ))}
      </div>
      <blockquote>{review.quote}</blockquote>
      <figcaption>
        {tone && (
          <span className="tone-dot" style={{ background: tone.color }} />
        )}
        <span>
          <b>{review.name}</b>
          <small>{review.detail}</small>
        </span>
        {showProduct && (
          <Link to="/products/$slug" params={{ slug: review.product }}>
            {findProduct(review.product)!.name}
          </Link>
        )}
      </figcaption>
    </figure>
  );
}

export function Sets({ slugs }: { slugs: string[] }) {
  return (
    <div className="sets-row">
      {slugs.map((slug) => {
        const product = findProduct(slug)!;
        const separate = product.includes!.reduce(
          (sum, item) => sum + findProduct(item)!.price,
          0,
        );
        return (
          <article key={slug}>
            <Link
              to="/products/$slug"
              params={{ slug }}
              tabIndex={-1}
              aria-hidden="true"
            >
              <ProductImage
                product={product}
                sizes="(max-width: 639px) 80vw, 33vw"
              />
            </Link>
            <h3>
              <Link to="/products/$slug" params={{ slug }}>
                {product.name}
              </Link>
            </h3>
            <p>
              {product.description}. {money(separate)} bought separately.
            </p>
            <AddButton product={product} />
          </article>
        );
      })}
    </div>
  );
}

const rewards = [
  [
    "Join the Maren Club",
    "Rewards",
    "Earn points on every order and trade them for minis and early access to new shades.",
  ],
  [
    "Subscribe & save",
    "Save 15%",
    "Get your everyday products on your own schedule. Skip or change an order whenever you like.",
  ],
  [
    "Refill & return",
    "$10 credit",
    "Send back five empties and get credit toward your next order.",
  ],
];

export function BeautyHome() {
  const home = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = home.current!.querySelectorAll<HTMLElement>(".beauty-reveal");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    nodes.forEach((node) => {
      node.setAttribute("data-reveal", "");
      observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  const kit = findProduct("weekend-glow-kit")!;
  const total = catalog.reduce((sum, item) => sum + item.reviews, 0);
  const average =
    catalog.reduce((sum, item) => sum + item.rating * item.reviews, 0) / total;

  return (
    <div className="beauty-home" ref={home}>
      <section className="campaign" aria-labelledby="campaign-title">
        <Photo
          name="hero-kit"
          alt="The Weekend Glow Kit with Cloud Tint, Barrier Mist and Body Silk Oil in warm morning light"
          sizes="100vw"
          eager
        />
        <div className="campaign-card">
          <h1 id="campaign-title">
            The Weekend <em>Glow Kit</em>
          </h1>
          <p>
            Cloud Tint, Barrier Mist and a travel-size Body Silk Oil in a
            reusable linen pouch. Made for slow mornings, wherever they happen.
          </p>
          <div className="campaign-actions">
            <Link
              className="button"
              to="/products/$slug"
              params={{ slug: kit.slug }}
            >
              Shop the kit — {money(kit.price)}
            </Link>
            <Link className="small-link" to="/" hash="shades">
              Find your shade <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="essentials" id="shop">
        <div className="section-heading">
          <h2>
            What people <em>come back for</em>
          </h2>
          <Link className="small-link" to="/shop">
            Shop all {catalog.length} products{" "}
            <CaretRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="beauty-grid">
          {bestsellers.map((slug) => (
            <BeautyCard key={slug} product={findProduct(slug)!} />
          ))}
        </div>
      </section>

      <ShadeFinder />

      <section className="category-block skincare-block" id="skin">
        <div className="category-copy beauty-reveal">
          <h2>
            Skin in <em>three steps</em>
          </h2>
          <p>
            Cleanse, mist, cream. All three are fragrance free and take about
            two minutes together.
          </p>
          <Link
            className="small-link"
            to="/shop"
            search={{ category: "skin" }}
          >
            Shop skincare <CaretRight size={14} aria-hidden="true" />
          </Link>
          <MiniProducts
            slugs={["soft-cleanse-balm", "barrier-mist", "daily-gel-cream"]}
          />
        </div>
        <Photo
          name="skin-mist"
          className="editorial-photo beauty-reveal"
          alt="Woman resting after a few sprays of Barrier Mist"
          sizes="(max-width: 639px) 100vw, 50vw"
        />
      </section>

      <section className="category-block body-block" id="body">
        <Photo
          name="body-oil-arm"
          className="editorial-photo beauty-reveal"
          alt="Smoothing Body Silk Oil along an arm in morning light"
          sizes="(max-width: 639px) 100vw, 50vw"
        />
        <div className="category-copy beauty-reveal">
          <h2>
            Slow <em>body care</em>
          </h2>
          <p>
            Textures that sink in before you get dressed, for the day you have
            five extra minutes.
          </p>
          <Link
            className="small-link"
            to="/shop"
            search={{ category: "body" }}
          >
            Shop body care <CaretRight size={14} aria-hidden="true" />
          </Link>
          <MiniProducts
            slugs={["body-silk-oil", "smoothing-body-polish", "hand-cream-duo"]}
          />
        </div>
      </section>

      <section className="sets-section" id="sets">
        <div className="section-heading">
          <h2>
            Sets <em>worth giving</em>
          </h2>
          <Link
            className="small-link"
            to="/shop"
            search={{ category: "sets" }}
          >
            Shop all sets <CaretRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <Sets
          slugs={["the-intro-set", "the-glow-duo", "five-minute-morning"]}
        />
      </section>

      <section className="reviews-section" aria-labelledby="reviews-title">
        <div className="reviews-photo beauty-reveal">
          <Photo
            name="lip-tint"
            alt="Cloud Tint in Rosewood next to softly tinted lips"
            sizes="(max-width: 999px) 100vw, 40vw"
          />
          <p>
            <strong>{average.toFixed(1)}</strong>
            <span>
              out of 5, from {total.toLocaleString("en-US")} sample reviews
            </span>
          </p>
        </div>
        <div className="reviews-copy">
          <h2 id="reviews-title">
            One tint on <em>three skin tones</em>
          </h2>
          {reviews.slice(0, 3).map((review) => (
            <Review key={review.name} review={review} showProduct />
          ))}
        </div>
      </section>

      <section className="rewards-section" id="rewards">
        <div className="rewards-copy beauty-reveal">
          <h2>
            Rewards <em>for regulars</em>
          </h2>
          {rewards.map(([title, pill, copy], index) => (
            <details key={title} name="rewards" open={index === 0}>
              <summary>
                <span>{title}</span>
                <span className="reward-pill">{pill}</span>
                <Plus size={16} aria-hidden="true" />
              </summary>
              <p>
                {copy}{" "}
                <Link to="/info/$topic" params={{ topic: "rewards" }}>
                  How rewards work
                </Link>
              </p>
            </details>
          ))}
        </div>
        <Photo
          name="vanity"
          className="beauty-reveal"
          alt="Maren products on a sunlit vanity"
          sizes="(max-width: 639px) 100vw, 55vw"
        />
      </section>
    </div>
  );
}

export function BeautyFooter() {
  const [message, setMessage] = useState("");
  return (
    <footer className="beauty-footer">
      <div className="beauty-footer-main">
        <div className="beauty-newsletter" id="newsletter">
          <h2>Hear about new shades first</h2>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setMessage(
                "Thanks for exploring Maren. This is a preview, so nothing was sent.",
              );
            }}
          >
            <label htmlFor="newsletter-email">Email address</label>
            <div>
              <input
                id="newsletter-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
              <button type="submit">Subscribe</button>
            </div>
            <p role="status">{message}</p>
            <p>
              One email a month. See our{" "}
              <Link to="/info/$topic" params={{ topic: "privacy" }}>
                privacy policy
              </Link>
              .
            </p>
          </form>
        </div>
        <div className="beauty-footer-links">
          <div>
            <h3>Shop</h3>
            <Link to="/shop">Shop all</Link>
            <Link to="/shop" search={{ category: "skin" }}>
              Skin
            </Link>
            <Link to="/shop" search={{ category: "lip" }}>
              Lip
            </Link>
            <Link to="/shop" search={{ category: "body" }}>
              Body
            </Link>
            <Link to="/shop" search={{ category: "sets" }}>
              Sets
            </Link>
          </div>
          <div>
            <h3>About</h3>
            <Link to="/info/$topic" params={{ topic: "our-story" }}>
              Our story
            </Link>
            <Link to="/info/$topic" params={{ topic: "ingredients" }}>
              Ingredients
            </Link>
            <Link to="/journal">Journal</Link>
            <Link to="/info/$topic" params={{ topic: "rewards" }}>
              Rewards and refills
            </Link>
          </div>
          <div>
            <h3>Help</h3>
            <Link to="/" hash="shades">
              Find your shade
            </Link>
            <Link to="/info/$topic" params={{ topic: "faq" }}>
              FAQs
            </Link>
            <Link to="/info/$topic" params={{ topic: "delivery" }}>
              Shipping and returns
            </Link>
            <Link to="/info/$topic" params={{ topic: "contact" }}>
              Contact
            </Link>
            <Link to="/info/$topic" params={{ topic: "accessibility" }}>
              Accessibility
            </Link>
          </div>
        </div>
      </div>
      <p className="skin-slowly">Skin, slowly.</p>
      <div className="beauty-legal">
        <span>© 2026 Maren. A free website template.</span>
        <div>
          <Link to="/info/$topic" params={{ topic: "terms" }}>
            Terms
          </Link>
          <Link to="/info/$topic" params={{ topic: "privacy" }}>
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
