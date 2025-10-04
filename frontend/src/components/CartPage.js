import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCart, updateCartItem, deleteCartItem } from "../slices/cartSlice";
import { Link } from "react-router-dom";

export default function CartPage() {
  const dispatch = useDispatch();
  const { items: cart } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const handleQuantityChange = (id, quantity) => {
    dispatch(updateCartItem({ id, quantity }));
  };

  const handleRemove = (id) => {
    dispatch(deleteCartItem(id));
  };

  return (
    <div>
      <h3>Your Cart</h3>
      {cart.map((item) => (
        <div key={item._id} className="d-flex justify-content-between border p-2 mb-2">
          <span>{item.plantId.name} (₹{item.plantId.price})</span>
          <div>
            <input
              type="number"
              value={item.quantity}
              onChange={(e) => handleQuantityChange(item._id, parseInt(e.target.value) || 1)}
              style={{ width: 60 }}
              min="1"
            />
            <button className="btn btn-danger btn-sm ms-2" onClick={() => handleRemove(item._id)}>
              X
            </button>
          </div>
        </div>
      ))}
      {cart.length > 0 && (
      <Link to="/checkout" className="checkout-btn">Proceed to Checkout</Link>)}
    </div>
  );
}