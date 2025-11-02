import React, { useState } from "react";
import { useSelector } from "react-redux";
import "./search.css";

const Search = () => {
  const products = useSelector((state) => state.products?.items || []);
  const [query, setQuery] = useState("");
  const [sortType, setSortType] = useState("default");

  const handleSortChange = (e) => {
    setSortType(e.target.value);
  };

  const filteredProducts = products
    .filter((product) =>
      product.title.toLowerCase().includes(query.toLowerCase())
    )
    .sort((a, b) => {
      if (sortType === "a-z") return a.title.localeCompare(b.title);
      if (sortType === "z-a") return b.title.localeCompare(a.title);
      if (sortType === "price-high") return b.price - a.price;
      if (sortType === "price-low") return a.price - b.price;
      return 0;
    });

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
      <select value={sortType} onChange={handleSortChange} className="sort-select">
        <option value="default">Default</option>
        <option value="a-z">A → Z</option>
        <option value="z-a">Z → A</option>
        <option value="price-high">Most Expensive</option>
        <option value="price-low">Cheapest</option>
      </select>

      <div className="search-results">
        {filteredProducts.length === 0 ? (
          <p>No products found</p>
        ) : (
          filteredProducts.map((product) => (
            <div className="search-item" key={product.id}>
              <img src={product.image} alt={product.title} />
              <div className="info">
                <h4>{product.title}</h4>
                <p>💲 {product.price}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Search;
