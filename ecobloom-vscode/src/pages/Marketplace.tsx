
import { useState, useEffect, useRef } from "react";
import type { FormEvent } from "react";
import "./Marketplace.css";
import ListItem from "./ListItem";
import MyMarketplace from "./MyMarketplace";

type ListingType = "Buy" | "Swap" | "Donate";

interface Product {
  id: number;
  name: string;
  category: string;
  type: ListingType;
  price: number;
  image: string;
  condition: string;
  seller: string;
  description: string;
  status: "Available" | "Reserved" | "Sold";
}

interface MarketRequest {
  id: number;
  productId: number;
  productName: string;
  seller: string;
  type: ListingType;
  name: string;
  email: string;
  offer: string;
  offerCondition: string;
  message: string;
  status: "Pending" | "Accepted" | "Declined" | "Completed";
  createdAt: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Upcycled Glass Vase",
    category: "Upcycled",
    type: "Buy",
    price: 150,
    image: "vase.jpg",
    condition: "Like new",
    seller: "Emma",
    description:
      "A beautiful decorative vase made from a reused glass bottle.",
    status: "Available"
  },
  {
    id: 2,
    name: "Handmade Fabric Tote",
    category: "Fashion",
    type: "Buy",
    price: 200,
    image: "tote.jpg",
    condition: "Handmade",
    seller: "Sarah",
    description:
      "A reusable tote bag handmade from leftover fabric.",
    status: "Available"
  },
  {
    id: 3,
    name: "Recycled Bottle Planter",
    category: "Home & Garden",
    type: "Buy",
    price: 80,
    image: "planter.jpg",
    condition: "Handmade",
    seller: "Alex",
    description:
      "An old plastic bottle transformed into a lovely planter.",
    status: "Available"
  },
  {
    id: 4,
    name: "Pre-loved Books",
    category: "Books",
    type: "Donate",
    price: 0,
    image: "books.jpg",
    condition: "Good",
    seller: "Jessica",
    description:
      "A collection of books ready for a new reader.",
    status: "Available"
  },
  {
    id: 5,
    name: "Vintage Denim Jacket",
    category: "Fashion",
    type: "Swap",
    price: 0,
    image: "jacket.jpg",
    condition: "Good",
    seller: "Daniel",
    description:
      "A pre-loved denim jacket available for exchange.",
    status: "Available"
  },
  {
    id: 6,
    name: "Reusable Glass Jars",
    category: "Materials",
    type: "Donate",
    price: 0,
    image: "jars.jpg",
    condition: "Good",
    seller: "Lisa",
    description:
      "Clean glass jars perfect for storage and creative projects.",
    status: "Available"
  }
];

const categories = [
  "All Categories",
  "Upcycled",
  "Fashion",
  "Home & Garden",
  "Books",
  "Materials",
  "Accessories"
];

export default function Marketplace() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [filter, setFilter] = useState("All");

  const [showListItem, setShowListItem] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem("eco-favorites") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [selected, setSelected] =
    useState<Product | null>(null);

  const [modalView, setModalView] =
    useState<"details" | "request" | "success">("details");

  const modalContentRef = useRef<HTMLDivElement>(null);

  const [requestName, setRequestName] = useState("");
  const [requestEmail, setRequestEmail] = useState("");
  const [requestOffer, setRequestOffer] = useState("");
  const [offerCondition, setOfferCondition] = useState("Good");
  const [requestMessage, setRequestMessage] = useState("");
  const [requestError, setRequestError] = useState("");

  // PREVENT BACKGROUND SCROLL

  useEffect(() => {

    if (!selected) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleEscape(e: KeyboardEvent) {

      if (e.key === "Escape") {
        setSelected(null);
        setModalView("details");
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {

      document.body.style.overflow = previousOverflow;

      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };

  }, [selected]);

  useEffect(() => {

    if (modalContentRef.current) {
      modalContentRef.current.scrollTop = 0;
    }

  }, [modalView, selected]);

  // FAVORITES

  function toggleFavorite(id: number) {

    const updated = favorites.includes(id)
      ? favorites.filter(item => item !== id)
      : [...favorites, id];

    setFavorites(updated);

    localStorage.setItem(
      "eco-favorites",
      JSON.stringify(updated)
    );
  }

  function getPrice(product: Product) {

    if (product.type === "Donate") return "Free";

    if (product.type === "Swap") return "Exchange";

    return `NT$${product.price}`;
  }

  function imagePath(name: string) {

    if (name.startsWith("data:")) return name;

    return `${import.meta.env.BASE_URL}images/marketplace/${name}`;
  }

  function getRequestLabel(type: ListingType) {

    if (type === "Buy") return "Request to Buy";

    if (type === "Swap") return "Make a Swap Offer";

    return "Request Free Item";
  }

  function getRequestSubtitle(type: ListingType) {

    if (type === "Buy")
      return "Give this item a new home.";

    if (type === "Swap")
      return "Tell us about your exchange offer.";

    return "Give this item a second chance.";
  }

  function openProduct(product: Product) {

    setSelected(product);
    setModalView("details");

    setRequestName("");
    setRequestEmail("");
    setRequestOffer("");
    setOfferCondition("Good");
    setRequestMessage("");
    setRequestError("");
  }

  function closeModal() {

    setSelected(null);
    setModalView("details");
    setRequestError("");
  }

  function openRequest() {

    if (!selected || selected.status !== "Available") {
      return;
    }

    setRequestError("");
    setModalView("request");
  }

  function backToDetails() {

    setModalView("details");
    setRequestError("");
  }

  function openDashboard() {

    closeModal();
    setShowListItem(false);
    setShowDashboard(true);
  }

  // SUBMIT REQUEST

  function submitRequest(e: FormEvent<HTMLFormElement>) {

    e.preventDefault();

    if (!selected || selected.status !== "Available") {
      return;
    }

    if (!requestName.trim() || !requestEmail.trim()) {

      setRequestError(
        "Please complete all required fields."
      );

      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        requestEmail.trim()
      )
    ) {

      setRequestError(
        "Please enter a valid email address."
      );

      return;
    }

    if (
      selected.type === "Swap" &&
      !requestOffer.trim()
    ) {

      setRequestError(
        "Please describe the item you want to exchange."
      );

      return;
    }

    const newRequest: MarketRequest = {

      id: Date.now(),
      productId: selected.id,
      productName: selected.name,
      seller: selected.seller,
      type: selected.type,
      name: requestName.trim(),
      email: requestEmail.trim(),

      offer:
        selected.type === "Swap"
          ? requestOffer.trim()
          : "",

      offerCondition:
        selected.type === "Swap"
          ? offerCondition
          : "",

      message: requestMessage.trim(),
      status: "Pending",
      createdAt: new Date().toISOString()
    };

    try {

      const existing: MarketRequest[] = JSON.parse(
        localStorage.getItem("eco-market-requests") || "[]"
      );

      localStorage.setItem(
        "eco-market-requests",
        JSON.stringify([...existing, newRequest])
      );

      setRequestError("");
      setModalView("success");

    } catch {

      setRequestError(
        "Unable to save your request. Please try again."
      );
    }
  }

  // FILTER PRODUCTS

  const filteredProducts = products.filter(product => {

    const matchesSearch = (
      product.name + " " +
      product.description + " " +
      product.category
    ).toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All Categories" ||
      product.category === category;

    const matchesFilter =
      filter === "All" ||
      product.type === filter ||
      (
        filter === "Favorites" &&
        favorites.includes(product.id)
      );

    return (
      matchesSearch &&
      matchesCategory &&
      matchesFilter
    );
  });

  return (

    <main className="marketplace">

      {/* HERO */}

      <section className="market-hero">

        <div className="market-hero-content">

          <span className="market-eyebrow">
            THE CIRCULAR MARKETPLACE
          </span>

          <h1>
            Find something.
            <br />
            <em>Save something.</em>
          </h1>

          <p>
            Give everyday objects a second life.
            Discover unique products, exchange what
            you no longer need, and make a positive
            impact on our planet.
          </p>

          <button
            className="market-primary"
            onClick={() =>
              document
                .getElementById("market-products")
                ?.scrollIntoView({
                  behavior: "smooth"
                })
            }
          >
            Explore Marketplace →
          </button>

        </div>

        <div className="market-hero-image">

          <img
            src={imagePath("hero.jpg")}
            alt="Sustainable and upcycled products"
          />

        </div>

      </section>

      {/* MARKETPLACE CONTENT */}

      <section
        className="market-content"
        id="market-products"
      >

        <div className="market-heading">

          <div>

            <span className="market-eyebrow">
              SHOP CONSCIOUSLY
            </span>

            <h2>Discover a second life.</h2>

          </div>

          <div className="market-heading-actions">

            <span className="market-count">
              {filteredProducts.length} items found
            </span>

            <button
              className="market-list-button"
              onClick={() => setShowListItem(true)}
            >
              + List an Item
            </button>

            <button
              className="market-dashboard-button"
              onClick={openDashboard}
            >
              My Marketplace
            </button>

          </div>

        </div>

        {/* SEARCH */}

        <div className="market-search-row">

          <input
            type="search"
            placeholder="Search for something..."
            aria-label="Search marketplace"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            aria-label="Product category"
            value={category}
            onChange={e => setCategory(e.target.value)}
          >

            {categories.map(item => (
              <option key={item}>{item}</option>
            ))}

          </select>

        </div>

        {/* FILTERS */}

        <div className="market-filters">

          {[
            "All",
            "Buy",
            "Swap",
            "Donate",
            "Favorites"
          ].map(item => (

            <button
              key={item}
              className={
                filter === item ? "active" : ""
              }
              onClick={() => setFilter(item)}
            >

              {item === "Favorites"
                ? `♡ Favorites (${favorites.length})`
                : item}

            </button>

          ))}

        </div>

        {/* PRODUCT CARDS */}

        <div className="market-grid">

          {filteredProducts.map(product => (

            <article
              className="market-card"
              key={product.id}
            >

              <div className="market-card-image">

                <img
                  src={imagePath(product.image)}
                  alt={product.name}
                />

                <span className="market-type">
                  {product.type}
                </span>

                <button
                  className={
                    "market-favorite " +
                    (
                      favorites.includes(product.id)
                        ? "saved"
                        : ""
                    )
                  }
                  aria-label={`Favorite ${product.name}`}
                  aria-pressed={
                    favorites.includes(product.id)
                  }
                  onClick={() =>
                    toggleFavorite(product.id)
                  }
                >

                  {favorites.includes(product.id)
                    ? "♥"
                    : "♡"}

                </button>

              </div>

              <div className="market-card-body">

                <span className="market-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p>{product.condition}</p>

                <span className="market-status">
                  ● {product.status}
                </span>

                <div className="market-card-bottom">

                  <strong>
                    {getPrice(product)}
                  </strong>

                  <button
                    onClick={() => openProduct(product)}
                  >
                    View item →
                  </button>

                </div>

              </div>

            </article>

          ))}

        </div>

        {/* EMPTY STATE */}

        {filteredProducts.length === 0 && (

          <div className="market-empty">

            <h3>No items found.</h3>

            <p>Try another search or category.</p>

            <button
              className="market-primary"
              onClick={() => {

                setSearch("");
                setCategory("All Categories");
                setFilter("All");

              }}
            >
              Clear filters
            </button>

          </div>

        )}

      </section>

      {/* ENVIRONMENTAL MESSAGE */}

      <section className="market-impact">

        <span>✿</span>

        <h2>Every item has an impact.</h2>

        <p>
          Choosing reuse over waste helps conserve
          resources and keeps valuable materials
          in circulation.
        </p>

        <small>
          SDG 12 · Responsible Consumption and Production
        </small>

      </section>

      {/* PRODUCT MODAL */}

      {selected && (

        <div
          className="market-modal-overlay"
          onClick={closeModal}
        >

          <section
            className="market-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
            onClick={e => e.stopPropagation()}
          >

            <button
              className="market-close"
              aria-label="Close modal"
              onClick={closeModal}
            >
              ×
            </button>

            <div className="market-modal-visual">

              <img
                src={imagePath(selected.image)}
                alt={selected.name}
              />

              <div className="market-modal-image-caption">

                <span>ECOBLOOM MARKETPLACE</span>

                <h3>{selected.name}</h3>

                <strong>
                  {getPrice(selected)}
                </strong>

              </div>

            </div>

            <div
              className="market-modal-content"
              ref={modalContentRef}
            >

              {/* PRODUCT DETAILS */}

              {modalView === "details" && (

                <div className="market-details-view">

                  <span className="market-category">
                    {selected.category} · {selected.type}
                  </span>

                  <h2>{selected.name}</h2>

                  <strong className="market-modal-price">
                    {getPrice(selected)}
                  </strong>

                  <p>{selected.description}</p>

                  <p>
                    <strong>Condition:</strong>{" "}
                    {selected.condition}
                  </p>

                  <p>
                    <strong>Seller:</strong>{" "}
                    {selected.seller}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    {selected.status}
                  </p>

                  <button
                    className="market-transaction-button"
                    disabled={
                      selected.status !== "Available"
                    }
                    onClick={openRequest}
                  >

                    {selected.status === "Available"
                      ? getRequestLabel(selected.type) + " →"
                      : "Item unavailable"}

                  </button>

                  <button
                    className="market-save-button"
                    onClick={() =>
                      toggleFavorite(selected.id)
                    }
                  >

                    {favorites.includes(selected.id)
                      ? "♥ Remove from favorites"
                      : "♡ Save to favorites"}

                  </button>

                </div>

              )}

              {/* REQUEST FORM */}

              {modalView === "request" && (

                <div className="market-form-view">

                  <button
                    className="market-back-link"
                    onClick={backToDetails}
                  >
                    ← Back to item details
                  </button>

                  <span className="market-form-eyebrow">
                    ECOBLOOM COMMUNITY
                  </span>

                  <h3>
                    {getRequestLabel(selected.type)}
                  </h3>

                  <p className="market-form-subtitle">
                    {getRequestSubtitle(selected.type)}
                  </p>

                  <form
                    className="market-transaction-form"
                    onSubmit={submitRequest}
                  >

                    <label htmlFor="market-name">
                      Full Name
                    </label>

                    <input
                      id="market-name"
                      type="text"
                      placeholder="Enter your full name"
                      value={requestName}
                      onChange={e =>
                        setRequestName(e.target.value)
                      }
                      maxLength={100}
                      required
                    />

                    <label htmlFor="market-email">
                      Email Address
                    </label>

                    <input
                      id="market-email"
                      type="email"
                      placeholder="Enter your email address"
                      value={requestEmail}
                      onChange={e =>
                        setRequestEmail(e.target.value)
                      }
                      required
                    />

                    {selected.type === "Swap" && (

                      <>

                        <label htmlFor="market-offer">
                          Item to Exchange
                        </label>

                        <input
                          id="market-offer"
                          type="text"
                          placeholder="e.g. A handmade handbag"
                          value={requestOffer}
                          onChange={e =>
                            setRequestOffer(e.target.value)
                          }
                          maxLength={150}
                          required
                        />

                        <label htmlFor="market-condition">
                          Item Condition
                        </label>

                        <select
                          id="market-condition"
                          value={offerCondition}
                          onChange={e =>
                            setOfferCondition(e.target.value)
                          }
                        >

                          <option>Brand new</option>
                          <option>Like new</option>
                          <option>Good</option>
                          <option>Fair</option>
                          <option>Handmade</option>

                        </select>

                      </>

                    )}

                    <label htmlFor="market-message">
                      Message to {selected.seller}
                    </label>

                    <textarea
                      id="market-message"
                      placeholder="Hi! I'm interested in this item..."
                      value={requestMessage}
                      onChange={e =>
                        setRequestMessage(e.target.value)
                      }
                      rows={3}
                    />

                    <p className="market-review-message">
                      🌿 Your request will be saved as
                      pending on this device.
                    </p>

                    {requestError && (

                      <p
                        className="market-form-error"
                        role="alert"
                      >
                        {requestError}
                      </p>

                    )}

                    <button
                      className="market-transaction-button"
                      type="submit"
                    >
                      Submit {selected.type} Request →
                    </button>

                    <button
                      className="market-form-cancel"
                      type="button"
                      onClick={backToDetails}
                    >
                      Cancel
                    </button>

                  </form>

                </div>

              )}

              {/* SUCCESS MESSAGE */}

              {modalView === "success" && (

                <div
                  className="market-success-view"
                  role="status"
                >

                  <span className="market-success-icon">
                    🌿
                  </span>

                  <h3>Request Submitted!</h3>

                  <p>
                    Your request for {selected.name}
                    {" "}has been successfully saved.
                  </p>

                  <span className="market-request-pending">
                    ● Pending
                  </span>

                  <p>
                    You can track your request in
                    My Marketplace.
                  </p>

                  <button
                    className="market-transaction-button"
                    onClick={openDashboard}
                  >
                    View My Requests →
                  </button>

                  <button
                    className="market-save-button"
                    onClick={closeModal}
                  >
                    Continue Exploring
                  </button>

                  <p className="market-local-note">
                    Your request is stored locally
                    for this prototype.
                  </p>

                </div>

              )}

            </div>

          </section>

        </div>

      )}

      {/* LIST ITEM MODAL */}

      {showListItem && (

        <ListItem
          onClose={() => setShowListItem(false)}
        />

      )}

      {/* MY MARKETPLACE DASHBOARD */}

      {showDashboard && (

        <MyMarketplace
          products={products}
          onClose={() => setShowDashboard(false)}
        />

      )}

    </main>

  );
}
