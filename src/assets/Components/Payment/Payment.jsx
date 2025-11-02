import React, { useState } from "react";
import "./payment.css";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { purchaseGame } from "../../GlobalRedux/librarySlice";

const Payment = () => {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const game = location.state?.game;

  const handlePayment = (e) => {
    e.preventDefault();

    // простая валидация
    if (!/^\d{16}$/.test(cardNumber)) {
      setError("Card number must be 16 digits");
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      setError("Expiry must be in MM/YY format");
      return;
    }
    if (!/^\d{3}$/.test(cvv)) {
      setError("CVV must be 3 digits");
      return;
    }

    setError("");

    // сохраняем данные оплаты в localStorage
    const paymentData = {
      cardNumber,
      expiry,
      cvv,
      date: new Date().toLocaleString(),
      gameTitle: game?.title,
    };

    const prevPayments =
      JSON.parse(localStorage.getItem("paymentHistory")) || [];
    localStorage.setItem(
      "paymentHistory",
      JSON.stringify([...prevPayments, paymentData])
    );

    // добавляем игру в Library (Redux)
    if (game) {
      dispatch(purchaseGame(game));
    }

    alert("✅ Payment successful! Game added to your Library.");
    navigate("/library");
  };

  if (!game) {
    return (
      <div className="payment-error">
        <h2>No game selected for purchase.</h2>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <div className="payment-card">
        <h2>💳 Payment for {game.title}</h2>
        <form onSubmit={handlePayment} className="payment-form">
          <label>
            Card Number:
            <input
              type="text"
              maxLength="16"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ""))}
              placeholder="1234123412341234"
              required
            />
          </label>

          <label>
            Expiry (MM/YY):
            <input
              type="text"
              placeholder="MM/YY"
              maxLength="5"
              value={expiry}
              onChange={(e) => {
                // Разрешаем только цифры и "/"
                const value = e.target.value.replace(/[^0-9/]/g, "");

                // Автоматически добавляем "/" после двух цифр (формат MM/YY)
                let formatted = value;
                if (formatted.length === 2 && !formatted.includes("/")) {
                  formatted = formatted + "/";
                }

                setExpiry(formatted);
              }}
              required
            />
          </label>

          <label>
            CVV:
            <input
              type="password"
              maxLength="3"
              value={cvv}
              onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
              placeholder="123"
              required
            />
          </label>

          {error && <p className="payment-error-text">{error}</p>}

          <button type="submit" className="pay-btn">
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Payment;
