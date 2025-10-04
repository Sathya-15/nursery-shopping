import React, { useEffect, useState } from "react";
import api from "../api";

export default function PlantList() {
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    api.get("/plants").then(res => setPlants(res.data));
  }, []);

  const addToCart = async (plantId) => {
    await api.post("/cart", { plantId, quantity: 1 });
    alert("Added to cart 🌱");
  };

  return (
    <div className="row">
      {plants.map(p => (
        <div key={p._id} className="col-md-4 mb-4">
          <div className="card h-100">
            <img src={p.image} alt={p.name} className="card-img-top" />
            <div className="card-body text-center">
              <h5>{p.name}</h5>
              <p>₹{p.price}</p>
              <button
                className="btn btn-success"
                onClick={() => addToCart(p._id)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
