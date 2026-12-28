import {
  ArrowLeft,
  ArrowRight,
  CaretLeft,
  CaretRight,
  Check,
  List,
  Minus,
  Plus,
  X,
} from "@phosphor-icons/react";
import { Fragment, useEffect, useRef, useState } from "react";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Link,
  Outlet,
} from "@tanstack/react-router";
import {
  catalog,
  faqs,
  ingredients,
  products,
  readCart,
  readMatch,
  reviews,
  shades,
  shadeSlug,
  stories,
  type Cart,
  type Match,
} from "./content";
import { BeautyFooter, BeautyHome, Review } from "./Beauty";
import {
  AddButton,
  Arm,
  BeautyCard,
  findProduct,
  money,
  Photo,
  ProductImage,
  Rating,
  shadeStyle,
  ShopContext,
  Swatches,
  useShop,
} from "./shop";

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const save = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* The shop still works when storage is unavailable. */
  }
};

function Shell() {
  const [cart, setCart] = useState<Cart>(() => readCart(read("maren-bag")));
  const [match, setMatch] = useState<Match | null>(() =>
    readMatch(read("maren-shade")),
  );
  const [panel, setPanel] = useState<
    "search" | "bag" | "account" | "checkout" | "menu" | null
  >(null);
  const [closing, setClosing] = useState(false);
  const [query, setQuery] = useState("");
  const [accountMessage, setAccountMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [promoVisible, setPromoVisible] = useState(true);
  const [promoIndex, setPromoIndex] = useState(0);
  const promos = [
    "Free shipping over $50, plus a free mini",
    "Try all five Cloud Tints on your skin tone",
    "Join the Maren Club · Points on every order",
  ];
  const dialog = useRef<HTMLDialogElement>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const count = products.reduce(
    (sum, product) => sum + (cart[product.slug] ?? 0),
    0,
  );
  const total = products.reduce(
    (sum, product) => sum + product.price * (cart[product.slug] ?? 0),
    0,
  );

  useEffect(() => save("maren-bag", cart), [cart]);
  useEffect(() => {
    if (match) save("maren-shade", match);
  }, [match]);
  useEffect(() => {
    if (panel) {
      dialog.current?.showModal();
    } else {
      dialog.current?.close();
    }
  }, [panel]);
  useEffect(() => {
    if (!closing) return;
    let cancelled = false;
    const animations = dialog.current?.getAnimations() ?? [];
    Promise.allSettled(animations.map((animation) => animation.finished)).then(
      () => {
        if (!cancelled) {
          dialog.current?.close();
          setPanel(null);
          setClosing(false);
        }
      },
    );
    return () => {
      cancelled = true;
    };
  }, [closing]);
  useEffect(() => () => clearTimeout(noticeTimer.current), []);

  function change(slug: string, delta: number) {
    const product = products.find((p) => p.slug === slug);
    if (!product || !Number.isInteger(delta)) return;
    setCart((previous) => {
      const next = { ...previous };
      const quantity = Math.max(0, Math.min(99, (next[slug] ?? 0) + delta));
      if (quantity) next[slug] = quantity;
      else delete next[slug];
      return next;
    });
    if (delta > 0) {
      setNotice(`${product.name} added to your bag`);
      clearTimeout(noticeTimer.current);
      noticeTimer.current = setTimeout(() => setNotice(""), 4000);
    }
  }

  const close = () => setClosing(true);
  return (
    <ShopContext.Provider value={{ cart, change, match, setMatch }}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {promoVisible && (
        <div className="announcement">
          <div className="promo-arrows">
            <button
              aria-label="Previous promotion"
              onClick={() =>
                setPromoIndex(
                  (index) => (index + promos.length - 1) % promos.length,
                )
              }
            >
              <CaretLeft size={16} aria-hidden="true" />
            </button>
            <button
              aria-label="Next promotion"
              onClick={() =>
                setPromoIndex((index) => (index + 1) % promos.length)
              }
            >
              <CaretRight size={16} aria-hidden="true" />
            </button>
          </div>
          <Link
            className="promo-message"
            to="/"
            hash={["shop", "shades", "rewards"][promoIndex]}
            aria-live="polite"
            key={promoIndex}
          >
            {promos[promoIndex]}
          </Link>
          <button
            className="promo-close"
            aria-label="Close promotion"
            onClick={() => setPromoVisible(false)}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}
      <header
        className="site-header"
        onClickCapture={(event) => {
          // Safari needs a focused trigger for native dialog focus restoration.
          (event.target as HTMLElement).closest("button")?.focus();
        }}
      >
        <nav className="nav-left" aria-label="Main navigation">
          <Link to="/shop" activeOptions={{ exact: true, includeSearch: true }}>
            Shop
          </Link>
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
          <Link to="/" hash="shades">
            Find your shade
          </Link>
        </nav>
        <button
          className="menu-toggle"
          aria-expanded={panel === "menu"}
          aria-controls="mobile-navigation"
          onClick={() => setPanel("menu")}
        >
          <List size={20} aria-hidden="true" /> Menu
        </button>
        <Link className="logo" to="/" aria-label="Maren home">
          maren
        </Link>
        <nav className="nav-right" aria-label="Shop tools">
          <button className="search-toggle" onClick={() => setPanel("search")}>
            Search
          </button>
          <Link className="rewards-toggle" to="/" hash="rewards">
            Rewards
          </Link>
          <button
            className="account-toggle"
            onClick={() => setPanel("account")}
          >
            Account
          </button>
          <button onClick={() => setPanel("bag")}>Bag ({count})</button>
        </nav>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <BeautyFooter />
      <div className={`toast ${notice ? "is-visible" : ""}`}>
        <span role="status">{notice}</span>
        <button tabIndex={notice ? 0 : -1} onClick={() => setPanel("bag")}>
          View bag
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="dialog-title"
        className={`shop-dialog ${panel === "menu" ? "menu-dialog" : panel === "bag" || panel === "checkout" ? "bag-dialog" : ""} ${closing ? "is-closing" : ""}`}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => {
          setPanel(null);
          setClosing(false);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="dialog-inner">
          <div className="dialog-heading">
            <h2 id="dialog-title">
              {panel === "search" ? (
                "Find your essentials"
              ) : panel === "menu" ? (
                "Explore Maren"
              ) : panel === "account" ? (
                "Your Maren account"
              ) : panel === "checkout" ? (
                "Your order preview"
              ) : (
                <>
                  Your bag <span className="bag-title-count">({count})</span>
                </>
              )}
            </h2>
            <button
              className="circle-button"
              onClick={close}
              aria-label="Close dialog"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          {panel === "menu" && (
            <nav
              id="mobile-navigation"
              className="drawer-navigation"
              aria-label="Mobile navigation"
            >
              <Link to="/shop" onClick={close}>
                Shop all
                <CaretRight size={18} aria-hidden="true" />
              </Link>
              {(["skin", "lip", "body", "sets"] as const).map((category) => (
                <Link
                  key={category}
                  to="/shop"
                  search={{ category }}
                  onClick={close}
                >
                  {categoryTitles[category]}
                  <CaretRight size={18} aria-hidden="true" />
                </Link>
              ))}
              {[
                ["Find your shade", "shades"],
                ["Rewards", "rewards"],
              ].map(([label, hash]) => (
                <Link key={label} to="/" hash={hash} onClick={close}>
                  {label}
                  <CaretRight size={18} aria-hidden="true" />
                </Link>
              ))}
              <button onClick={() => setPanel("search")}>
                Search
                <CaretRight size={18} aria-hidden="true" />
              </button>
              <button onClick={() => setPanel("account")}>
                Account
                <CaretRight size={18} aria-hidden="true" />
              </button>
            </nav>
          )}
          {panel === "search" && (
            <>
              <label className="sr-only" htmlFor="search">
                Search products
              </label>
              <input
                id="search"
                className="search-input"
                type="search"
                placeholder="Search products…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <div className="search-results">
                {products
                  .filter((p) =>
                    `${p.name} ${p.step}`
                      .toLowerCase()
                      .includes(query.toLowerCase()),
                  )
                  .map((p) => (
                    <Link
                      to="/products/$slug"
                      params={{ slug: p.slug }}
                      key={p.slug}
                      onClick={close}
                    >
                      <ProductImage product={p} sizes="64px" />
                      <span>
                        {p.name}
                        <small>{p.step}</small>
                      </span>
                      <span>{money(p.price)}</span>
                    </Link>
                  ))}
                {!products.some((p) =>
                  `${p.name} ${p.step}`
                    .toLowerCase()
                    .includes(query.toLowerCase()),
                ) && (
                  <p role="status">No products found. Try “mist” or “tint”.</p>
                )}
              </div>
            </>
          )}
          {(panel === "bag" || panel === "checkout") && (
            <div className="bag-content">
              {!count ? (
                <div className="empty-bag">
                  <p>Your bag is empty.</p>
                  <p>Discover your next everyday essential.</p>
                  <button className="button" onClick={close}>
                    Continue exploring
                  </button>
                </div>
              ) : (
                <>
                  <div className="bag-shipping">
                    <p>
                      {total >= 50
                        ? "Your order qualifies for free shipping."
                        : `${money(50 - total)} away from free shipping.`}
                    </p>
                    <progress
                      value={Math.min(total, 50)}
                      max={50}
                      aria-label="Progress toward free shipping"
                    />
                  </div>
                  <div className="bag-items">
                    {products
                      .filter((p) => cart[p.slug])
                      .map((p) => (
                        <article className="bag-item" key={p.slug}>
                          <div className="bag-thumbnail">
                            <ProductImage product={p} sizes="96px" eager />
                          </div>
                          <div className="bag-item-details">
                            <Link
                              to="/products/$slug"
                              params={{ slug: p.slug }}
                              onClick={close}
                            >
                              {p.name}
                            </Link>
                            <p>
                              {p.step} · {money(p.price)} each
                            </p>
                            <div className="quantity">
                              <button
                                onClick={() => change(p.slug, -1)}
                                aria-label={`Remove one ${p.name}`}
                              >
                                <Minus size={14} aria-hidden="true" />
                              </button>
                              <span aria-label="Quantity">{cart[p.slug]}</span>
                              <button
                                disabled={cart[p.slug] === 99}
                                onClick={() => change(p.slug, 1)}
                                aria-label={`Add one ${p.name}`}
                              >
                                <Plus size={14} aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                          <strong>{money(p.price * cart[p.slug])}</strong>
                        </article>
                      ))}
                  </div>
                  <div className="bag-summary">
                    <div className="bag-total">
                      <span>Subtotal</span>
                      <strong>{money(total)}</strong>
                    </div>
                    <p className="muted">
                      Shipping and taxes calculated at checkout.
                    </p>
                    {panel === "checkout" ? (
                      <p className="demo-note" role="status">
                        This is a template preview. No payment is collected or
                        order placed. Connect your commerce provider to enable
                        checkout.
                      </p>
                    ) : (
                      <button
                        className="button bag-checkout"
                        onClick={() => setPanel("checkout")}
                      >
                        <span>Preview checkout</span>
                        <ArrowRight size={20} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          )}
          {panel === "account" && (
            <form
              className="account-form"
              onSubmit={(e) => {
                e.preventDefault();
                setAccountMessage(
                  "Account access is a preview. Connect your authentication provider to send sign-in links.",
                );
              }}
            >
              <p>Enter your email to continue to your account.</p>
              <label htmlFor="account-email">Email address</label>
              <input
                id="account-email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
              />
              <button className="button" type="submit">
                Continue
              </button>
              <p className="muted" role="status">
                {accountMessage ||
                  "Demo template · Account sign-in is not connected."}
              </p>
            </form>
          )}
        </div>
      </dialog>
    </ShopContext.Provider>
  );
}

const categoryTitles = {
  skin: "Skin",
  lip: "Lip",
  body: "Body",
  sets: "Sets",
} as const;
type CategoryKey = keyof typeof categoryTitles;
const categoryIntro: Record<CategoryKey | "all", [string, string, string]> = {
  all: [
    "Everything",
    "we make",
    "Eight products and four sets for skin, lips and body.",
  ],
  skin: [
    "Skin in",
    "three steps",
    "Cleanse, mist, cream. Every formula here is fragrance free.",
  ],
  lip: [
    "Lips",
    "day and night",
    "Colour for the day, a thick balm for the night.",
  ],
  body: [
    "Slow",
    "body care",
    "Polish, oil and hand cream that sink in before you get dressed.",
  ],
  sets: [
    "Sets",
    "worth giving",
    "Products that belong together, for less than buying them one by one.",
  ],
};

function StoryCard({ story }: { story: (typeof stories)[number] }) {
  return (
    <Link
      className="story-card"
      to="/journal/$slug"
      params={{ slug: story.slug }}
    >
      <Photo
        name={story.image}
        alt=""
        sizes="(max-width: 639px) 100vw, 33vw"
      />
      <p>{story.category}</p>
      <h2>{story.title}</h2>
    </Link>
  );
}

function Shop() {
  const { category } = shopRoute.useSearch();
  const shown = catalog.filter(
    (product) => !category || product.step.toLowerCase() === category,
  );
  const [title, accent, text] = categoryIntro[category ?? "all"];
  return (
    <section className="listing-page section-pad">
      <h1>
        {title} <em>{accent}</em>
      </h1>
      <p className="listing-description">{text}</p>
      <nav className="filters" aria-label="Filter by category">
        <Link
          to="/shop"
          search={{}}
          aria-current={category ? undefined : "page"}
          resetScroll={false}
        >
          All <span>{catalog.length}</span>
        </Link>
        {(Object.keys(categoryTitles) as CategoryKey[]).map((key) => (
          <Link
            key={key}
            to="/shop"
            search={{ category: key }}
            aria-current={category === key ? "page" : undefined}
            resetScroll={false}
          >
            {categoryTitles[key]}{" "}
            <span>
              {catalog.filter((p) => p.step === categoryTitles[key]).length}
            </span>
          </Link>
        ))}
      </nav>
      <div className="beauty-grid">
        {shown.map((product, index) => (
          <Fragment key={product.slug}>
            {!category && index === 6 && (
              <Link className="grid-feature" to="/" hash="shades">
                <Photo
                  name="texture-tint"
                  alt=""
                  sizes="(max-width: 999px) 100vw, 50vw"
                />
                <span>
                  Which one is yours?
                  <b>
                    Find your shade <ArrowRight size={16} aria-hidden="true" />
                  </b>
                </span>
              </Link>
            )}
            <BeautyCard product={product} />
          </Fragment>
        ))}
        {!category && (
          <Link
            className="grid-feature"
            to="/journal/$slug"
            params={{ slug: "mist-before-cream" }}
          >
            <Photo
              name="vanity"
              alt=""
              sizes="(max-width: 999px) 100vw, 50vw"
            />
            <span>
              Mist before cream, not after
              <b>
                Read the note <ArrowRight size={16} aria-hidden="true" />
              </b>
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}

function Product() {
  const { slug } = productRoute.useParams();
  const { match } = useShop();
  const navigate = productRoute.useNavigate();
  const isTint = slug.startsWith("cloud-tint");
  const product =
    slug === "cloud-tint"
      ? findProduct(shadeSlug(shades[match?.shade ?? 2]))
      : findProduct(slug);
  if (!product) return <NotFound />;
  const shade = shades.findIndex((item) => shadeSlug(item) === product.slug);
  const family = isTint ? "cloud-tint" : product.slug;
  const own = product.includes
    ? product.includes.map((item) => reviews.find((r) => r.product === item)!)
    : reviews.filter((review) => review.product === family);
  const separate = (product.includes ?? []).reduce(
    (sum, item) => sum + findProduct(item)!.price,
    0,
  );
  return (
    <>
      <section className="product-detail">
        <div
          className="product-gallery"
          role="group"
          aria-label={`Photos of ${product.name}`}
          tabIndex={0}
        >
          <ProductImage
            product={product}
            sizes="(max-width: 999px) 90vw, 55vw"
            eager
          />
          {isTint && (
            <Arm
              tone={match?.tone ?? 3}
              built={match?.built ?? false}
              active={shade}
            />
          )}
          {product.gallery.map((photo) => (
            <Photo
              key={photo.image}
              name={photo.image}
              alt={photo.alt}
              sizes="(max-width: 999px) 90vw, 28vw"
            />
          ))}
        </div>
        <div className="product-info">
          <Link
            className="small-link"
            to="/shop"
            search={{ category: product.step.toLowerCase() as CategoryKey }}
          >
            <ArrowLeft size={14} aria-hidden="true" /> {product.step}
          </Link>
          <h1>{isTint ? "Cloud Tint" : product.name}</h1>
          <a className="rating-link" href="#reviews">
            <Rating product={product} />
          </a>
          <p className="product-lead">{product.description}</p>
          <p className="product-size">
            {product.size}
            {separate > 0 && ` · ${money(separate)} bought separately`}
          </p>
          {isTint && (
            <div className="product-shade" style={shadeStyle(shades[shade])}>
              <p>
                Shade: <b>{shades[shade].name}</b>
              </p>
              <Swatches
                active={shade}
                onPick={(index) =>
                  navigate({
                    params: { slug: shadeSlug(shades[index]) },
                    replace: true,
                    resetScroll: false,
                  })
                }
              />
              <Link className="shade-hint" to="/" hash="shades">
                {match
                  ? match.shade === shade
                    ? "This is your shade from the shade finder"
                    : `You picked ${shades[match.shade].name} in the shade finder`
                  : "Not sure? Try all five on your skin tone"}
              </Link>
            </div>
          )}
          <AddButton product={product} />
          <ul className="benefits">
            {product.benefits.map((benefit) => (
              <li key={benefit}>
                <Check size={16} aria-hidden="true" /> {benefit}
              </li>
            ))}
          </ul>
          <details open>
            <summary>
              How to use <Plus size={16} aria-hidden="true" />
            </summary>
            <ol>
              {product.howTo.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </details>
          {product.includes && (
            <details open>
              <summary>
                In the set <Plus size={16} aria-hidden="true" />
              </summary>
              <ul className="set-items">
                {product.includes.map((item) => {
                  const part = findProduct(item)!;
                  return (
                    <li key={item}>
                      <Link to="/products/$slug" params={{ slug: item }}>
                        <ProductImage product={part} sizes="56px" />
                        {part.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </details>
          )}
          <details>
            <summary>
              What is inside <Plus size={16} aria-hidden="true" />
            </summary>
            <p>{product.inside}</p>
          </details>
          <details>
            <summary>
              Shipping and returns <Plus size={16} aria-hidden="true" />
            </summary>
            <p>
              Free shipping over $50.{" "}
              <Link to="/info/$topic" params={{ topic: "delivery" }}>
                Read the details
              </Link>
            </p>
          </details>
        </div>
      </section>
      <section className="product-reviews" id="reviews">
        <div>
          <h2>
            {product.rating} <em>out of 5</em>
          </h2>
          <p>
            {product.reviews} sample reviews.
            {product.includes && " Shown here: the products in this set."}
          </p>
        </div>
        <div className="reviews-grid">
          {own.slice(0, 3).map((review) => (
            <Review
              key={review.name}
              review={review}
              showProduct={Boolean(product.includes)}
            />
          ))}
        </div>
      </section>
      <section className="essentials">
        <div className="section-heading">
          <h2>
            Goes well <em>with it</em>
          </h2>
        </div>
        <div className="beauty-grid three">
          {product.pairs.map((item) => (
            <BeautyCard key={item} product={findProduct(item)!} />
          ))}
        </div>
      </section>
    </>
  );
}

function Journal() {
  return (
    <section className="listing-page section-pad">
      <h1>
        Notes on <em>keeping it simple</em>
      </h1>
      <div className="journal-list">
        {stories.map((story) => (
          <StoryCard key={story.slug} story={story} />
        ))}
      </div>
    </section>
  );
}

function Article() {
  const { slug } = articleRoute.useParams();
  const story = stories.find((s) => s.slug === slug);
  if (!story) return <NotFound />;
  return (
    <article className="article-page section-pad">
      <Link className="small-link" to="/journal">
        <ArrowLeft size={14} aria-hidden="true" /> Journal
      </Link>
      <h1>{story.title}</h1>
      <Photo name={story.image} alt={story.alt} sizes="100vw" eager />
      <div className="article-body">
        {story.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <Link className="button outline" to="/" hash="shades">
          Find your shade
        </Link>
      </div>
    </article>
  );
}

const info: Record<string, { title: string; paragraphs: string[] }> = {
  "our-story": {
    title: "Fewer steps, kept every day",
    paragraphs: [
      "Maren started with one question: what is left of a routine when you only keep the steps you actually do? The answer was eight products for skin, lips and body.",
      "This is a free website template with sample content. Replace the copy, reviews and policies with your own before you launch.",
    ],
  },
  ingredients: {
    title: "What we use, and where",
    paragraphs: [
      "These five do most of the work. The full list belongs on each pack and product page.",
    ],
  },
  delivery: {
    title: "Shipping and returns",
    paragraphs: [
      "The bag shows free shipping on orders over $50.",
      "Add your delivery regions, dispatch times and return policy here. The template does not accept orders.",
    ],
  },
  contact: {
    title: "Talk to us",
    paragraphs: [
      "Add your email address and service hours here before you publish your shop.",
    ],
  },
  privacy: {
    title: "Privacy policy",
    paragraphs: [
      "This preview keeps your bag and your shade finder result in this browser. The account and newsletter forms do not send anything to a server.",
      "Replace this page with your own policy before you add accounts, analytics, payments or marketing emails.",
    ],
  },
  terms: {
    title: "Terms of service",
    paragraphs: [
      "This is a demonstration shop. No payment is collected and no order is placed.",
      "Add your own terms before you launch.",
    ],
  },
  rewards: {
    title: "Rewards and refills",
    paragraphs: [
      "The Maren Club gives points on every order. Trade them for minis and early access to new shades.",
      "Send back five empties and get $10 off your next order. Subscriptions save 15% and can be skipped at any time.",
      "These programmes are sample content. Connect your own rewards provider to make them work.",
    ],
  },
  accessibility: {
    title: "Accessibility",
    paragraphs: [
      "You can use the whole shop with a keyboard. The shade carousel responds to the arrow keys, and every shade has a name as well as a colour.",
      "Animations follow the reduced motion setting on your device.",
    ],
  },
  faq: { title: "Questions we get a lot", paragraphs: [] },
};

function Info() {
  const { topic } = infoRoute.useParams();
  const page = info[topic];
  if (!page) return <NotFound />;
  return (
    <section className="info-page section-pad">
      <h1>{page.title}</h1>
      {page.paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
      {topic === "ingredients" && (
        <dl>
          {ingredients.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd>
                {item.benefit}
                <small>{item.where}</small>
              </dd>
            </div>
          ))}
        </dl>
      )}
      {topic === "faq" &&
        faqs.map((faq) => (
          <details key={faq.question} name="faq">
            <summary>
              {faq.question} <Plus size={16} aria-hidden="true" />
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      <Link className="button" to="/shop">
        Shop all products
      </Link>
    </section>
  );
}

function NotFound() {
  return (
    <section className="info-page section-pad">
      <h1>
        A little <em>lost?</em>
      </h1>
      <p>This page could not be found.</p>
      <Link className="button" to="/">
        Back to Maren
      </Link>
    </section>
  );
}

const rootRoute = createRootRoute({
  component: Shell,
  notFoundComponent: NotFound,
});
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: BeautyHome,
});
const shopRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/shop",
  // Keep the key: the router would otherwise pass an unknown value through.
  validateSearch: (search): { category?: CategoryKey } => ({
    category: Object.hasOwn(categoryTitles, String(search.category))
      ? (search.category as CategoryKey)
      : undefined,
  }),
  component: Shop,
});
const productRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/$slug",
  component: Product,
});
const journalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/journal",
  component: Journal,
});
const articleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/journal/$slug",
  component: Article,
});
const infoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/info/$topic",
  component: Info,
});
export const router = createRouter({
  routeTree: rootRoute.addChildren([
    homeRoute,
    shopRoute,
    productRoute,
    journalRoute,
    articleRoute,
    infoRoute,
  ]),
  scrollRestoration: true,
});
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
