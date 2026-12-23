
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Film,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles
} from 'lucide-react';

import { products, formatPrice } from '../data/products';
import { getCraftFilm } from '../data/craftFilms';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import ProductMediaGallery from '../components/ProductMediaGallery';
import CraftFilmPlayer from '../components/CraftFilmPlayer';

export default function Product() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [autoPlaySignal, setAutoPlaySignal] = useState(0);

  const film = product ? getCraftFilm(product.slug) : null;

  useEffect(() => {
    setActiveSlide(0);
    setAutoPlaySignal(0);
    setQty(1);
    setAdded(false);
  }, [slug]);

  const watchFilmInGallery = () => {
    setActiveSlide(1);
    setAutoPlaySignal((n) => n + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!product) {
    return (
      <main className="container not-found">
        <h1>Craft not found</h1>
        <Link to="/collection" className="button button-dark">
          Back to collection
        </Link>
      </main>
    );
  }

  const related = products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.category === product.category || p.state === product.state)
    )
    .slice(0, 3);

  const add = () => {
    addToCart(product, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <main className="page-shell">

      <div className="container breadcrumb">
        <Link to="/collection">
          <ArrowLeft size={15} /> Back to all crafts
        </Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      {/* PRODUCT INFORMATION */}

      <section className="container product-detail-top">

        <ProductMediaGallery
          product={product}
          film={film}
          activeIndex={activeSlide}
          onChangeIndex={setActiveSlide}
          autoPlaySignal={autoPlaySignal}
        />

        <div className="detail-summary">

          <span className="section-index">
            {product.category.toUpperCase()} / CRAFT STORY
          </span>

          <h1>{product.name}</h1>

          <div className="detail-origin">
            <MapPin size={16} />
            {product.origin}
          </div>

          <p className="detail-description">
            {product.description}
          </p>

          <div className="detail-price">
            <strong>{formatPrice(product.price)}</strong>

            {product.oldPrice && (
              <del>{formatPrice(product.oldPrice)}</del>
            )}

            <span>Inclusive of taxes</span>
          </div>

          {/* ADD TO CART */}

          <div className="purchase-row">

            <div className="quantity-control">

              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>

              <span>{qty}</span>

              <button
                onClick={() => setQty(qty + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>

            </div>

            <button
              className="button button-dark add-button"
              onClick={add}
            >
              {added ? (
                <>
                  <Check size={17} /> Added to cart
                </>
              ) : (
                <>
                  <ShoppingBag size={17} /> Add to cart
                </>
              )}
            </button>

          </div>

          {film && (
            <button
              type="button"
              className="watch-film-link"
              onClick={watchFilmInGallery}
            >
              <span className="watch-film-icon">
                <Film size={14} />
              </span>
              <span>
                Watch making film <em>({film.durationLabel})</em>
              </span>
              <ArrowRight size={14} />
            </button>
          )}

          <p className="delivery-note">
            <Sparkles size={14} />
            A celebration of handmade craft.
            Product availability is illustrative for this student project.
          </p>

        </div>
      </section>

      {/* WIDESCREEN CRAFT FILM */}

      {film && (
        <section className="container product-story-section">
          <div className="story-section-heading">
            <span className="section-index">01 / THE CRAFT FILM · {film.durationLabel}</span>
            <h2>
              Watch how it is <em>made.</em>
            </h2>
            <p>
              Step inside the workshop across five narrated chapters exploring the
              materials, hand skills, and intricate details behind {product.name}.
            </p>
          </div>
          <div className="story-film-wrap">
            <CraftFilmPlayer product={product} film={film} isActive />
          </div>
        </section>
      )}

      {/* CRAFT INFORMATION */}

      <section className="container craft-facts">

        <div className="facts-intro">

          <span className="section-index">
            {film ? '02' : '01'} / GET TO KNOW THE CRAFT
          </span>

          <h2>
            The details behind
            <br />
            <em>the beauty.</em>
          </h2>

          <p>{product.story}</p>

        </div>

        <div className="facts-list">

          <div className="fact-row">
            <span>Place of origin</span>
            <strong>{product.origin}</strong>
          </div>

          <div className="fact-row">
            <span>Type of art</span>
            <strong>{product.art}</strong>
          </div>

          <div className="fact-row">
            <span>Materials used</span>
            <strong>{product.material}</strong>
          </div>

          <div className="fact-row">
            <span>Artisan tradition</span>
            <strong>{product.artisan}</strong>
          </div>

          <div className="fact-row">
            <span>Heritage</span>
            <strong>{product.year}</strong>
          </div>

          <div className="fact-row">
            <span>How it is made</span>
            <strong>{product.technique}</strong>
          </div>

        </div>

      </section>

      {/* PRODUCT HIGHLIGHTS */}

      <section className="container highlights-section">

        <span className="section-index">
          {film ? '03' : '02'} / WHAT MAKES IT SPECIAL
        </span>

        <div className="highlights-grid">

          {product.highlights.map((h, i) => (
            <div key={h} className="highlight-item">
              <span>0{i + 1}</span>
              <p>{h}</p>
            </div>
          ))}

        </div>

      </section>

      {/* RELATED PRODUCTS */}

      {related.length > 0 && (
        <section className="container related-section">

          <div className="section-heading">

            <div>
              <span className="section-index">
                YOU MAY ALSO LIKE
              </span>

              <h2>
                More to <em>explore.</em>
              </h2>
            </div>

            <Link to="/collection" className="text-link">
              All crafts <ArrowRight size={16} />
            </Link>

          </div>

          <div className="product-grid">

            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}

          </div>

        </section>
      )}

    </main>
  );
}
