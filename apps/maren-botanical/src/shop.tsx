import { Minus, Plus, Star } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import {
  createContext,
  useContext,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  catalog,
  products,
  shades,
  shadeSlug,
  tones,
  type Cart,
  type Match,
  type Shade,
  type ShopProduct,
} from "./content";

export const money = (value: number) => `$${value}`;
export const findProduct = (slug: string) =>
  products.find((p) => p.slug === slug) ?? catalog.find((p) => p.slug === slug);

export const ShopContext = createContext<{
  cart: Cart;
  change: (slug: string, delta: number) => void;
  match: Match | null;
  setMatch: (match: Match) => void;
} | null>(null);
export function useShop() {
  const value = useContext(ShopContext);
  if (!value) throw new Error("useShop requires the shop layout");
  return value;
}

/** Photos exist twice: name.webp and a small name-s.webp for phones and cards. */
export function Photo({
  name,
  alt,
  sizes,
  eager = false,
  className,
}: {
  name: string;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const [small, large] = name === "hero-kit" ? [960, 1705] : [640, 1200];
  return (
    <img
      className={className}
      src={`/images/${name}.webp`}
      srcSet={`/images/${name}-s.webp ${small}w, /images/${name}.webp ${large}w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      draggable="false"
    />
  );
}

export const shadeStyle = (shade: Shade) =>
  ({
    "--shade": shade.color,
    "--shade-ink": shade.dark ? "#fff" : "#1f1c1a",
  }) as CSSProperties;

export function ProductImage({
  product,
  sizes = "(max-width: 999px) 50vw, 25vw",
  eager,
}: {
  product: ShopProduct;
  sizes?: string;
  eager?: boolean;
}) {
  const shade = shades.find(
    (item) => product.image === `tint-${item.name.toLowerCase()}`,
  );
  return (
    <div
      className={`product-photo ${shade ? "tint-photo" : ""}`}
      style={shade && shadeStyle(shade)}
    >
      {shade ? (
        <img
          src={`/images/${product.image}.webp`}
          alt={product.name}
          loading={eager ? "eager" : "lazy"}
          draggable="false"
        />
      ) : (
        <Photo
          name={product.image}
          alt={product.name}
          sizes={sizes}
          eager={eager}
        />
      )}
    </div>
  );
}

export function Rating({ product }: { product: ShopProduct }) {
  return (
    <span className="rating">
      <Star size={14} weight="fill" aria-hidden="true" />
      <span className="sr-only">Rated </span>
      {product.rating}
      <span className="muted-ink">
        ({product.reviews}
        <span className="sr-only"> reviews</span>)
      </span>
    </span>
  );
}

/** "Add to bag" turns into a quantity stepper once the product is in the bag. */
export function AddButton({ product }: { product: ShopProduct }) {
  const { cart, change } = useShop();
  const add = useRef<HTMLButtonElement>(null);
  const count = cart[product.slug] ?? 0;
  return (
    <div className="add-bar" data-filled={count > 0}>
      {count > 0 && (
        <>
          <button
            aria-label={`Remove one ${product.name}`}
            onClick={() => {
              if (count === 1) add.current?.focus();
              change(product.slug, -1);
            }}
          >
            <Minus size={16} aria-hidden="true" />
          </button>
          <span className="add-count" role="status">
            {count} in bag
          </span>
        </>
      )}
      <button
        ref={add}
        disabled={count === 99}
        aria-label={
          count
            ? `Add one more ${product.name}`
            : `Add ${product.name} to bag, ${money(product.price)}`
        }
        onClick={() => change(product.slug, 1)}
      >
        {count ? (
          <Plus size={16} aria-hidden="true" />
        ) : (
          <>
            <span>Add to bag</span>
            <span>{money(product.price)}</span>
          </>
        )}
      </button>
    </div>
  );
}

export function Swatches({
  active,
  onPick,
  preview = false,
}: {
  active: number;
  onPick: (index: number) => void;
  /** Also switch on mouse hover. */
  preview?: boolean;
}) {
  return (
    <div className="swatches" role="group" aria-label="Cloud Tint shade">
      {shades.map((shade, index) => (
        <button
          key={shade.name}
          aria-label={shade.name}
          aria-pressed={index === active}
          style={shadeStyle(shade)}
          onClick={() => onPick(index)}
          onPointerEnter={(event) => {
            if (preview && event.pointerType === "mouse") onPick(index);
          }}
        />
      ))}
    </div>
  );
}

export function BeautyCard({ product }: { product: ShopProduct }) {
  const { match } = useShop();
  const [picked, setPicked] = useState<number | null>(null);
  const isTint = product.slug === "cloud-tint";
  const shade = picked ?? match?.shade ?? 2;
  const shown = isTint ? findProduct(shadeSlug(shades[shade]))! : product;
  return (
    <article className="beauty-card">
      <Link
        to="/products/$slug"
        params={{ slug: shown.slug }}
        className="card-photo"
        tabIndex={-1}
        aria-hidden="true"
      >
        <ProductImage product={shown} />
        {product.tag && <span className="beauty-badge">{product.tag}</span>}
      </Link>
      <div className="card-title">
        <h3>
          <Link to="/products/$slug" params={{ slug: shown.slug }}>
            {product.name}
          </Link>
        </h3>
        <Rating product={product} />
      </div>
      <p>{product.description}</p>
      {isTint ? (
        <div className="card-option">
          <Swatches active={shade} onPick={setPicked} preview />
          <span>{shades[shade].name}</span>
        </div>
      ) : (
        <p className="card-option">{product.size}</p>
      )}
      <AddButton product={shown} />
    </article>
  );
}

/** One forearm in the chosen skin tone, with Cloud Tint blended on top. */
export function Arm({
  tone,
  built,
  active,
  onPick,
}: {
  tone: number;
  built: boolean;
  active: number;
  onPick?: (index: number) => void;
}) {
  return (
    <div className="arm" data-tone={tone} data-built={built}>
      {tones.map((item, index) => (
        <img
          key={item.name}
          src={`/images/arm-${index + 1}.webp`}
          alt={
            index === tone
              ? `Forearm with ${item.name.toLowerCase()} skin and Cloud Tint swatches`
              : ""
          }
          aria-hidden={index !== tone}
          data-active={index === tone}
          loading="lazy"
          draggable="false"
        />
      ))}
      {shades.map((shade, index) => {
        if (!onPick && index !== active) return null;
        const smear = (
          <img
            src={`/images/smear-${shade.name.toLowerCase()}.webp`}
            alt=""
            draggable="false"
          />
        );
        const style = { "--slot": onPick ? index : 2 } as CSSProperties;
        return onPick ? (
          <button
            key={shade.name}
            className="smear"
            style={style}
            aria-label={`${shade.name} on skin`}
            aria-pressed={index === active}
            onClick={() => onPick(index)}
          >
            {smear}
          </button>
        ) : (
          <span key={shade.name} className="smear" style={style}>
            {smear}
          </span>
        );
      })}
    </div>
  );
}
