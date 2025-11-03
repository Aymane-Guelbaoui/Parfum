import React, { useState, useEffect } from "react";
import CardProduit from "./CardProduit";

export default function Produits() {
  const [produits, setProduits] = useState([]);

  
  useEffect(() => {
    fetch("http://localhost:7777/produits")
      .then((res) => res.json())
      .then((data) => setProduits(data))
      .catch((err) => console.error("Erreur de chargement :", err));
  }, []);

  return (
    <div className="container mt-4 ">
      <h2 className="text-center mb-4">Nos Produits</h2>
      <div className="row ">
        {produits.length > 0 ? (
          produits.map((produit) => (
            <CardProduit
              key={produit.id}
              id={produit.id}
              CardTitle={produit.name}
              CardText={produit.description}
              imgSrc={produit.img}
              prix={produit.prix}
            />
          ))
        ) : (
          <p className="text-center text-muted">Aucun produit disponible...</p>
        )}
      </div>
    </div>
  );
}
