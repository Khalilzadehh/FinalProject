import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import "./profile.css";

const Profile = () => {
  const navigate = useNavigate();
  const basketItems = useSelector((state) => state.basket.items);

  const storedUser = JSON.parse(localStorage.getItem("currentUser"));
  const [user, setUser] = useState(storedUser || null);
  const [editMode, setEditMode] = useState(false);

  const [username, setUsername] = useState(user?.username || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState(user?.password || "");
  const [profilePic, setProfilePic] = useState(
    user?.profilePic ||
      "https://i.pinimg.com/236x/dd/f0/11/ddf0110aa19f445687b737679eec9cb2.jpg"
  );

  const [wishlist, setWishlist] = useState(
    JSON.parse(localStorage.getItem("wishlist")) || []
  );

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  const handleSave = () => {
    const updatedUser = { ...user, username, email, password, profilePic };
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setEditMode(false);
    alert("✅ Profile updated successfully!");
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    navigate("/login");
  };

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setProfilePic(reader.result);
      reader.readAsDataURL(file);
    }
  };

  if (!user) return null;

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar-section">
            <img
              src={profilePic}
              alt="Profile"
              className="profile-avatar"
            />
            {editMode && (
              <label className="upload-btn">
                Change Picture
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProfilePicChange}
                  hidden
                />
              </label>
            )}
          </div>

          <div className="profile-info">
            <h1>{username}</h1>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        <div className="profile-section">
          <h2>Profile Info</h2>
          {editMode ? (
            <div className="edit-form">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
              />

              <div className="edit-buttons">
                <button className="save-btn" onClick={handleSave}>
                  Save
                </button>
                <button
                  className="cancel-btn"
                  onClick={() => setEditMode(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="info-display">
              <p><strong>Email:</strong> {email}</p>
              <p><strong>Password:</strong> {"*".repeat(password.length)}</p>
              <button className="edit-btn" onClick={() => setEditMode(true)}>
                Edit Profile
              </button>
            </div>
          )}
        </div>

        <div className="profile-section">
          <h2>Wishlist</h2>
          {wishlist.length === 0 ? (
            <p>Your wishlist is empty</p>
          ) : (
            <div className="wishlist-preview">
              {wishlist.map((game) => (
                <div
                  key={game.id}
                  className="wishlist-item"
                  onClick={() => navigate(`/detail/${game.id}`)}
                >
                  <img src={game.image} alt={game.title} />
                  <span>{game.title}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="profile-section">
          <h2>Basket</h2>
          {basketItems.length === 0 ? (
            <p>Your basket is empty</p>
          ) : (
            <div className="basket-preview">
              {basketItems.map((game) => (
                <div
                  key={game.id}
                  className="basket-item"
                  onClick={() => navigate(`/detail/${game.id}`)}
                >
                  <img src={game.image} alt={game.title} />
                  <span>{game.title}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
