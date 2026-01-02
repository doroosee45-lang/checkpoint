import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Rate from "./Rate";
import "./AddMovie.css";

const AddMovie = ({ addMovie }) => {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState(3);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert("Le titre est requis.");
      return;
    }
    addMovie({ title, image: image || "https://via.placeholder.com/300x450?text=No+Image", description, rating: Number(rating) });
    // Reset
    setTitle("");
    setImage("");
    setDescription("");
    setRating(3);
    // Redirect to home to see the new movie
    navigate("/");
  };

  return (
    <div className="add-page">
      <h2>Ajouter un film</h2>
      <form className="add-form" onSubmit={handleSubmit}>
        <label>
          Titre
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>

        <label>
          Image (URL)
          <input value={image} onChange={(e) => setImage(e.target.value)} />
        </label>

        <label>
          Description
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="4" />
        </label>

        <label>
          Note
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Rate value={rating} onChange={(v) => setRating(v)} />
            <input
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            />
          </div>
        </label>

        <div className="form-actions">
          <button type="submit">Ajouter</button>
        </div>
      </form>
    </div>
  );
};

export default AddMovie;
