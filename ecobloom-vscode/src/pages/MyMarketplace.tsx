
import { useState, useEffect } from "react";
import "./MyMarketplace.css";

interface DashboardProps {
  onClose: () => void;
  products: {
    id: number;
    name: string;
    image: string;
    type: string;
    price: number;
    status: string;
  }[];
}

interface Listing {
  id: number;
  name: string;
  image: string;
  type: string;
  price: number;
  seller: string;
  email: string;
  status: string;
  approvalStatus: string;
}

interface Request {
  id: number;
  productId: number;
  productName: string;
  seller: string;
  type: string;
  name: string;
  email: string;
  offer: string;
  message: string;
  status: string;
  createdAt: string;
}

function readStorage<T>(key: string): T[] {
  try {
    const data = JSON.parse(
      localStorage.getItem(key) || "[]"
    );

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function MyMarketplace({
  onClose,
  products
}: DashboardProps) {

  const [tab, setTab] = useState("Sent Requests");

  const [listings] = useState(() =>
    readStorage<Listing>("eco-market-listings")
  );

  const [requests] = useState(() =>
    readStorage<Request>("eco-market-requests")
  );

  const [favorites] = useState(() =>
    readStorage<number>("eco-favorites")
  );

  const favoriteProducts = products.filter(
    product => favorites.includes(product.id)
  );

  const receivedRequests = requests.filter(
    request =>
      listings.some(
        listing => listing.id === request.productId
      )
  );

  const tabs = [
    {
      name: "My Listings",
      icon: "▤",
      count: listings.length
    },
    {
      name: "Sent Requests",
      icon: "↗",
      count: requests.length
    },
    {
      name: "Received Requests",
      icon: "✉",
      count: receivedRequests.length
    },
    {
      name: "My Favorites",
      icon: "♡",
      count: favoriteProducts.length
    }
  ];

  useEffect(() => {

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };

  }, [onClose]);

  function getPrice(type: string, price: number) {
    if (type === "Donate") return "Free";
    if (type === "Swap") return "Exchange";
    return `NT$${price}`;
  }

  function getImage(image: string) {

    if (image.startsWith("data:")) {
      return image;
    }

    return `${import.meta.env.BASE_URL}images/marketplace/${image}`;
  }

  function getStatusClass(status: string) {

    const value = status.toLowerCase();

    if (value.includes("pending")) {
      return "pending";
    }

    if (
      value === "rejected" ||
      value === "declined"
    ) {
      return "rejected";
    }

    if (value === "reserved") {
      return "pending";
    }

    return "approved";
  }

  function emptyState(message: string) {
    return (
      <div className="dashboard-empty">
        <span>🌱</span>
        <h3>Nothing here yet.</h3>
        <p>{message}</p>
      </div>
    );
  }

  function renderRequest(request: Request) {

    const product = products.find(
      item => item.id === request.productId
    );

    return (

      <article
        className="dashboard-item"
        key={request.id}
      >

        {product ? (

          <img
            src={getImage(product.image)}
            alt={request.productName}
          />

        ) : (

          <div className="dashboard-item-icon">
            ↗
          </div>

        )}

        <div className="dashboard-item-info">

          <span className="dashboard-category">
            {request.type} Request
          </span>

          <h3>{request.productName}</h3>

          <p>
            {tab === "Received Requests"
              ? `Requested by: ${request.name}`
              : `Seller: ${request.seller}`}
          </p>

          {request.offer && (
            <p>Swap offer: {request.offer}</p>
          )}

          {request.message && (
            <p>Message: {request.message}</p>
          )}

          <small>
            {new Date(
              request.createdAt
            ).toLocaleDateString()}
          </small>

        </div>

        <span
          className={
            "dashboard-status " +
            getStatusClass(request.status)
          }
        >
          ● {request.status}
        </span>

      </article>
    );
  }

  return (

    <div
      className="dashboard-overlay"
      onClick={onClose}
    >

      <section
        className="dashboard-modal"
        role="dialog"
        aria-modal="true"
        aria-label="My Marketplace"
        onClick={e => e.stopPropagation()}
      >

        <button
          className="dashboard-close"
          onClick={onClose}
          aria-label="Close dashboard"
        >
          ×
        </button>

        <header className="dashboard-header">

          <span>ECOBLOOM COMMUNITY</span>

          <h2>My Marketplace</h2>

          <p>
            Manage your listings, requests and
            sustainable activities.
          </p>

        </header>

        <div className="dashboard-content">

          {/* DASHBOARD TABS */}

          <div className="dashboard-tabs">

            {tabs.map(item => (

              <button
                key={item.name}
                className={
                  tab === item.name ? "active" : ""
                }
                onClick={() => setTab(item.name)}
                aria-pressed={tab === item.name}
              >

                <span className="dashboard-tab-icon">
                  {item.icon}
                </span>

                <strong>{item.count}</strong>

                <small>{item.name}</small>

              </button>

            ))}

          </div>

          <div className="dashboard-section-heading">

            <h2>{tab}</h2>

            <span>
              {tabs.find(item => item.name === tab)?.count}
              {" "}items
            </span>

          </div>

          {/* MY LISTINGS */}

          {tab === "My Listings" && (

            <div className="dashboard-list">

              {listings.length === 0
                ? emptyState(
                    "Your submitted products will appear here."
                  )
                : listings.map(listing => (

                  <article
                    className="dashboard-item"
                    key={listing.id}
                  >

                    <img
                      src={getImage(listing.image)}
                      alt={listing.name}
                    />

                    <div className="dashboard-item-info">

                      <span className="dashboard-category">
                        {listing.type === "Buy"
                          ? "Sell"
                          : listing.type}
                      </span>

                      <h3>{listing.name}</h3>

                      <p>
                        {getPrice(
                          listing.type,
                          listing.price
                        )}
                      </p>

                      <small>
                        Seller: {listing.seller}
                      </small>

                    </div>

                    <span
                      className={
                        "dashboard-status " +
                        getStatusClass(
                          listing.approvalStatus === "approved"
                            ? listing.status
                            : listing.approvalStatus
                        )
                      }
                    >

                      ● {
                        listing.approvalStatus === "pending"
                          ? "Pending Review"
                          : listing.approvalStatus === "rejected"
                          ? "Rejected"
                          : listing.status
                      }

                    </span>

                  </article>

                ))
              }

            </div>

          )}

          {/* SENT REQUESTS */}

          {tab === "Sent Requests" && (

            <div className="dashboard-list">

              {requests.length === 0
                ? emptyState(
                    "Your buy, swap and donate requests will appear here."
                  )
                : requests.map(renderRequest)
              }

            </div>

          )}

          {/* RECEIVED REQUESTS */}

          {tab === "Received Requests" && (

            <div className="dashboard-list">

              {receivedRequests.length === 0
                ? emptyState(
                    "Requests for your own listings will appear here."
                  )
                : receivedRequests.map(renderRequest)
              }

            </div>

          )}

          {/* FAVORITES */}

          {tab === "My Favorites" && (

            <div className="dashboard-list">

              {favoriteProducts.length === 0
                ? emptyState(
                    "Save items you love by clicking the heart icon."
                  )
                : favoriteProducts.map(product => (

                  <article
                    className="dashboard-item"
                    key={product.id}
                  >

                    <img
                      src={getImage(product.image)}
                      alt={product.name}
                    />

                    <div className="dashboard-item-info">

                      <span className="dashboard-category">
                        {product.type}
                      </span>

                      <h3>{product.name}</h3>

                      <p>
                        {getPrice(
                          product.type,
                          product.price
                        )}
                      </p>

                    </div>

                    <span
                      className={
                        "dashboard-status " +
                        getStatusClass(product.status)
                      }
                    >
                      ● {product.status}
                    </span>

                  </article>

                ))
              }

            </div>

          )}

          <div className="dashboard-note">
            🌿 Prototype: activities are stored on
            this browser and are not linked to
            individual user accounts yet.
          </div>

          <button
            className="dashboard-back"
            onClick={onClose}
          >
            Continue Exploring →
          </button>

        </div>

      </section>

    </div>

  );
}
