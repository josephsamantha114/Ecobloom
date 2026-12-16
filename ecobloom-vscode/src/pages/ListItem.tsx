
import { useState, useEffect } from "react";
import type { FormEvent, ChangeEvent } from "react";
import "./ListItem.css";

type ListingType = "Sell" | "Swap" | "Donate";

export interface SubmittedListing {
  id: number;
  name: string;
  category: string;
  type: "Buy" | "Swap" | "Donate";
  price: number;
  image: string;
  condition: string;
  seller: string;
  email: string;
  description: string;
  exchangeFor: string;
  status: "Available" | "Reserved" | "Sold";
  approvalStatus: "pending" | "approved" | "rejected";
  createdAt: string;
}

interface ListItemProps {
  onClose: () => void;
}

export default function ListItem({ onClose }: ListItemProps) {

  const [type, setType] = useState<ListingType>("Sell");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Upcycled");
  const [condition, setCondition] = useState("Good");
  const [price, setPrice] = useState("");
  const [exchangeFor, setExchangeFor] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [seller, setSeller] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loadingImage, setLoadingImage] = useState(false);

  // PREVENT BACKGROUND SCROLL

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // CLOSE WITH ESCAPE

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  // UPLOAD AND RESIZE IMAGE

  function handleImage(e: ChangeEvent<HTMLInputElement>) {

    const file = e.target.files?.[0];

    if (!file) return;

    setError("");

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please upload a JPG, PNG or WebP image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Please select an image smaller than 5 MB.");
      return;
    }

    setLoadingImage(true);

    const reader = new FileReader();

    reader.onload = () => {

      const photo = new Image();

      photo.onload = () => {

        const canvas = document.createElement("canvas");

        const scale = Math.min(
          1,
          800 / Math.max(photo.width, photo.height)
        );

        canvas.width = Math.max(
          1,
          Math.round(photo.width * scale)
        );

        canvas.height = Math.max(
          1,
          Math.round(photo.height * scale)
        );

        const context = canvas.getContext("2d");

        if (!context) {
          setError("Unable to process this image.");
          setLoadingImage(false);
          return;
        }

        context.fillStyle = "#ffffff";
        context.fillRect(
          0, 0, canvas.width, canvas.height
        );

        context.drawImage(
          photo,
          0,
          0,
          canvas.width,
          canvas.height
        );

        setImage(canvas.toDataURL("image/jpeg", 0.75));
        setLoadingImage(false);
      };

      photo.onerror = () => {
        setError("Unable to open this image.");
        setLoadingImage(false);
      };

      photo.src = String(reader.result);
    };

    reader.onerror = () => {
      setError("Unable to read this file.");
      setLoadingImage(false);
    };

    reader.readAsDataURL(file);
  }

  // SUBMIT LISTING

  function handleSubmit(e: FormEvent<HTMLFormElement>) {

    e.preventDefault();
    setError("");

    if (loadingImage) return;

    if (
      !name.trim() ||
      !description.trim() ||
      !seller.trim() ||
      !email.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!image) {
      setError("Please upload a product photo.");
      return;
    }

    if (
      type === "Sell" &&
      (!Number.isFinite(Number(price)) || Number(price) <= 0)
    ) {
      setError("Please enter a valid price.");
      return;
    }

    if (type === "Swap" && !exchangeFor.trim()) {
      setError("Please describe what you want in exchange.");
      return;
    }

    const newListing: SubmittedListing = {
      id: Date.now(),
      name: name.trim(),
      category,

      type: type === "Sell" ? "Buy" : type,

      price: type === "Sell" ? Number(price) : 0,
      image,
      condition,
      seller: seller.trim(),
      email: email.trim(),
      description: description.trim(),

      exchangeFor:
        type === "Swap" ? exchangeFor.trim() : "",

      status: "Available",
      approvalStatus: "pending",
      createdAt: new Date().toISOString()
    };

    try {

      const existing: SubmittedListing[] = JSON.parse(
        localStorage.getItem("eco-market-listings") || "[]"
      );

      localStorage.setItem(
        "eco-market-listings",
        JSON.stringify([...existing, newListing])
      );

      setSubmitted(true);

    } catch {
      setError(
        "Unable to save your listing. Your browser storage may be full."
      );
    }
  }

  return (

    <div
      className="listing-overlay"
      onClick={onClose}
    >

      <section
        className="listing-modal"
        role="dialog"
        aria-modal="true"
        aria-label="List an item"
        onClick={e => e.stopPropagation()}
      >

        <button
          className="listing-close"
          onClick={onClose}
          aria-label="Close listing form"
        >
          ×
        </button>

        {/* LEFT SIDE */}

        <div className="listing-intro">

          <span className="listing-eyebrow">
            ECOBLOOM COMMUNITY
          </span>

          <h2>
            Give Your Item a Second Life.
          </h2>

          <p>
            Sell, exchange or donate something you
            no longer need and help build a more
            sustainable community.
          </p>

          <div className="listing-preview">

            {image ? (

              <img
                src={image}
                alt="Your product preview"
              />

            ) : (

              <div className="listing-placeholder">
                <span>🌱</span>
                <p>Your product photo will appear here.</p>
              </div>

            )}

          </div>

          <div className="listing-note">
            Every small action can create a big change.
          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="listing-content">

          {submitted ? (

            <div className="listing-success">

              <span className="listing-success-icon">
                🌿
              </span>

              <h3>Thank You for Sharing!</h3>

              <p>
                Your listing for <strong>{name}</strong>
                {" "}has been successfully saved.
              </p>

              <span className="listing-pending">
                ● Pending Review
              </span>

              <p>
                Your item is waiting for approval.
                It will appear on EcoBloom once approved.
              </p>

              <small>
                This prototype stores listings locally.
              </small>

              <button
                className="listing-submit"
                onClick={onClose}
              >
                Back to Marketplace →
              </button>

            </div>

          ) : (

            <>

              <h3>List Your Item</h3>

              <p className="listing-subtitle">
                Tell us about the item you want to share.
              </p>

              <form onSubmit={handleSubmit}>

                {/* LISTING TYPE */}

                <label>Listing Type</label>

                <div className="listing-types">

                  {(["Sell", "Swap", "Donate"] as const).map(item => (

                    <button
                      key={item}
                      type="button"
                      aria-pressed={type === item}
                      className={
                        type === item ? "active" : ""
                      }
                      onClick={() => {
                        setType(item);
                        setError("");
                      }}
                    >

                      <span>
                        {item === "Sell"
                          ? "🏷"
                          : item === "Swap"
                          ? "⇄"
                          : "♡"}
                      </span>

                      {item}

                    </button>

                  ))}

                </div>

                {/* PRODUCT NAME */}

                <label htmlFor="listing-name">
                  Product Name
                </label>

                <input
                  id="listing-name"
                  type="text"
                  placeholder="e.g. Handmade Fabric Tote"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  maxLength={100}
                  required
                />

                {/* CATEGORY */}

                <label htmlFor="listing-category">
                  Category
                </label>

                <select
                  id="listing-category"
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                >
                  <option>Upcycled</option>
                  <option>Fashion</option>
                  <option>Home & Garden</option>
                  <option>Books</option>
                  <option>Materials</option>
                  <option>Accessories</option>
                </select>

                {/* CONDITION */}

                <label htmlFor="listing-condition">
                  Item Condition
                </label>

                <select
                  id="listing-condition"
                  value={condition}
                  onChange={e => setCondition(e.target.value)}
                >
                  <option>Brand new</option>
                  <option>Like new</option>
                  <option>Good</option>
                  <option>Fair</option>
                  <option>Handmade</option>
                </select>

                {/* SELL PRICE */}

                {type === "Sell" && (

                  <>

                    <label htmlFor="listing-price">
                      Price (NT$)
                    </label>

                    <input
                      id="listing-price"
                      type="number"
                      placeholder="e.g. 150"
                      min="1"
                      step="1"
                      value={price}
                      onChange={e => setPrice(e.target.value)}
                      required
                    />

                  </>

                )}

                {/* SWAP */}

                {type === "Swap" && (

                  <>

                    <label htmlFor="listing-exchange">
                      What would you like in exchange?
                    </label>

                    <input
                      id="listing-exchange"
                      type="text"
                      placeholder="e.g. Books or a handbag"
                      value={exchangeFor}
                      onChange={e =>
                        setExchangeFor(e.target.value)
                      }
                      maxLength={150}
                      required
                    />

                  </>

                )}

                {/* DONATE */}

                {type === "Donate" && (

                  <div className="listing-free-note">
                    ♡ This item will be listed for free.
                  </div>

                )}

                {/* DESCRIPTION */}

                <label htmlFor="listing-description">
                  Product Description
                </label>

                <textarea
                  id="listing-description"
                  placeholder="Tell us about your item..."
                  rows={3}
                  value={description}
                  onChange={e =>
                    setDescription(e.target.value)
                  }
                  maxLength={1000}
                  required
                />

                {/* PHOTO UPLOAD */}

                <label htmlFor="listing-photo">
                  Product Photo
                </label>

                <label
                  className="listing-upload"
                  htmlFor="listing-photo"
                >

                  <span>＋</span>

                  <strong>
                    {loadingImage
                      ? "Processing photo..."
                      : image
                      ? "Change Product Photo"
                      : "Upload Product Photo"}
                  </strong>

                  <small>JPG, PNG or WebP · Max 5 MB</small>

                </label>

                <input
                  id="listing-photo"
                  className="listing-file-input"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImage}
                  disabled={loadingImage}
                />

                {image && (

                  <button
                    className="listing-remove-photo"
                    type="button"
                    onClick={() => setImage("")}
                  >
                    Remove photo
                  </button>

                )}

                {/* SELLER INFORMATION */}

                <label htmlFor="listing-seller">
                  Your Name
                </label>

                <input
                  id="listing-seller"
                  type="text"
                  placeholder="Enter your full name"
                  value={seller}
                  onChange={e => setSeller(e.target.value)}
                  maxLength={100}
                  required
                />

                <label htmlFor="listing-email">
                  Email Address
                </label>

                <input
                  id="listing-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />

                <p className="listing-review-message">
                  🔒 Your listing will be reviewed before
                  appearing on EcoBloom.
                </p>

                {error && (
                  <p className="listing-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  className="listing-submit"
                  type="submit"
                  disabled={loadingImage}
                >
                  Submit My Listing →
                </button>

                <button
                  className="listing-cancel"
                  type="button"
                  onClick={onClose}
                >
                  Cancel
                </button>

              </form>

            </>

          )}

        </div>

      </section>

    </div>

  );
}
