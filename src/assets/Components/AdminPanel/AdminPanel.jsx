import React, { useEffect, useState } from "react";
import axios from "axios";
import "./adminpanel.css";

const API_URL = "https://6894ca1ebe3700414e1486c8.mockapi.io/Api/Khalilzade";
const USERS_KEY = "users";

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem(USERS_KEY)) || []
  );
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [newProduct, setNewProduct] = useState({
    title: "",
    price: "",
    discount: "",
    description: "",
    image: "",
  });

  const [promoCode, setPromoCode] = useState(localStorage.getItem("promoCode") || "");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(API_URL);
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Генерация промокода (6 символов, буквы + цифры) и сохранение в localStorage
  const generatePromoCode = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPromoCode(code);
    localStorage.setItem("promoCode", code);
  };

  // Products
  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Удалить продукт?")) return;
    await axios.delete(`${API_URL}/${id}`);
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleEditProduct = (product) => setEditingProduct(product);

  const handleSaveProduct = async () => {
    const updated = {
      ...editingProduct,
      price: Math.max(0, parseFloat(editingProduct.price)),
      discount: Math.max(0, parseFloat(editingProduct.discount)),
    };
    try {
      const res = await axios.put(`${API_URL}/${editingProduct.id}`, updated);
      setProducts(
        products.map((p) => (p.id === editingProduct.id ? res.data : p))
      );
      setEditingProduct(null);
      alert("✅ Продукт обновлён!");
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddProduct = async () => {
    if (!newProduct.title || !newProduct.price)
      return alert("Заполните название и цену");
    const productToAdd = {
      ...newProduct,
      price: Math.max(0, parseFloat(newProduct.price)),
      discount: Math.max(0, parseFloat(newProduct.discount)),
    };
    const res = await axios.post(API_URL, productToAdd);
    setProducts([...products, res.data]);
    setNewProduct({
      title: "",
      price: "",
      discount: "",
      description: "",
      image: "",
    });
    alert("✅ Продукт добавлен!");
  };

  // Users
  const handleDeleteUser = (email) => {
    if (!window.confirm("Удалить пользователя?")) return;
    const updated = users.filter((u) => u.email !== email);
    setUsers(updated);
    localStorage.setItem(USERS_KEY, JSON.stringify(updated));
  };

  const handleEditUser = (user) => setEditingUser(user);

  const handleSaveUser = () => {
    const updated = users.map((u) =>
      u.email === editingUser.email ? editingUser : u
    );
    setUsers(updated);
    localStorage.setItem(USERS_KEY, JSON.stringify(updated));
    setEditingUser(null);
    alert("✅ Пользователь обновлён!");
  };

  if (loading) return <h2 className="loading">Загрузка...</h2>;

  return (
    <div className="admin-panel">
      <h1>⚙️ Admin Panel</h1>

      {/* Manage Products */}
      <section className="admin-section">
        <h2>🛒 Manage Products</h2>
        <div className="add-product">
          <input
            type="text"
            placeholder="Title"
            value={newProduct.title}
            onChange={(e) =>
              setNewProduct({ ...newProduct, title: e.target.value })
            }
          />
          <input
            type="number"
            min="0"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
          />
          <input
            type="number"
            min="0"
            placeholder="Discount (%)"
            value={newProduct.discount}
            onChange={(e) =>
              setNewProduct({ ...newProduct, discount: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="Image URL"
            value={newProduct.image}
            onChange={(e) =>
              setNewProduct({ ...newProduct, image: e.target.value })
            }
          />
          <textarea
            placeholder="Description"
            value={newProduct.description}
            onChange={(e) =>
              setNewProduct({ ...newProduct, description: e.target.value })
            }
          ></textarea>
          <button onClick={handleAddProduct} className="add-btn">
            ➕ Add Product
          </button>
        </div>

        <div className="products-list">
          {products.map((product) =>
            editingProduct?.id === product.id ? (
              <div className="product-card edit-mode" key={product.id}>
                <input
                  type="text"
                  value={editingProduct.title}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      title: e.target.value,
                    })
                  }
                />
                <input
                  type="number"
                  min="0"
                  value={editingProduct.price}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      price: e.target.value,
                    })
                  }
                />
                <input
                  type="number"
                  min="0"
                  value={editingProduct.discount}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      discount: e.target.value,
                    })
                  }
                />
                <input
                  type="text"
                  value={editingProduct.image}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      image: e.target.value,
                    })
                  }
                />
                <textarea
                  value={editingProduct.description}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      description: e.target.value,
                    })
                  }
                />
                <button onClick={handleSaveProduct} className="save-btn">
                  💾 Save
                </button>
                <button
                  onClick={() => setEditingProduct(null)}
                  className="cancel-btn"
                >
                  ❌ Cancel
                </button>
              </div>
            ) : (
              <div className="product-card game-card" key={product.id}>
                <div className="game-image">
                  <img src={product.image} alt={product.title} />
                </div>
                <div className="product-info">
                  <h3>{product.title}</h3>
                  <p className="price">💲 {product.price}</p>
                  {product.discount > 0 && (
                    <p className="discount">🧾 {product.discount}% off</p>
                  )}
                  <p className="description">{product.description}</p>
                  <div className="actions">
                    <button
                      onClick={() => handleEditProduct(product)}
                      className="edit-btn"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="delete-btn"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* Promo Code Section */}
      <section className="admin-section">
        <h2>🎟️ Generate Promo Code</h2>
        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <button onClick={generatePromoCode} className="add-btn">
            Generate Promo Code
          </button>
          {promoCode && (
            <p style={{ fontSize: "1.2rem", color: "#facc15" }}>
              Promo Code: {promoCode}
            </p>
          )}
        </div>
      </section>

      {/* Manage Users */}
      <section className="admin-section">
        <h2>👥 Manage Users</h2>
        {users.length === 0 ? (
          <p>No users found</p>
        ) : (
          <div className="users-list">
            {users.map((user, idx) =>
              editingUser?.email === user.email ? (
                <div className="user-card edit-mode" key={idx}>
                  <input
                    type="text"
                    value={editingUser.username}
                    onChange={(e) =>
                      setEditingUser({
                        ...editingUser,
                        username: e.target.value,
                      })
                    }
                  />
                  <input
                    type="email"
                    value={editingUser.email}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, email: e.target.value })
                    }
                  />
                  <input
                    type="password"
                    value={editingUser.password}
                    onChange={(e) =>
                      setEditingUser({
                        ...editingUser,
                        password: e.target.value,
                      })
                    }
                  />
                  <button onClick={handleSaveUser} className="save-btn">
                    💾 Save
                  </button>
                  <button
                    onClick={() => setEditingUser(null)}
                    className="cancel-btn"
                  >
                    ❌ Cancel
                  </button>
                </div>
              ) : (
                <div className="user-card" key={idx}>
                  <p>👤 {user.username}</p>
                  <p>📧 {user.email}</p>
                  <button
                    onClick={() => handleEditUser(user)}
                    className="edit-btn"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDeleteUser(user.email)}
                    className="delete-btn"
                  >
                    🗑️ Delete
                  </button>
                </div>
              )
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminPanel;
