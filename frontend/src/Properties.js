// Properties.js
import React, { useEffect, useState } from "react";
import api from "../api";

function Properties() {
  const [properties, setProperties] = useState([]);

  // Fetch properties from backend
  useEffect(() => {
    const fetchProperties = async () => {
      const response = await api.get("/properties");
      setProperties(response.data);
    };
    fetchProperties();
  }, []);

  return (
    <div>
      <h2>Property Listings</h2>
      <ul>
        {properties.map((p) => (
          <li key={p.id}>
            {p.title} - {p.location}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Properties;
