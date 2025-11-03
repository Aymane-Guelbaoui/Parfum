import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function DetailsProduits() {
  const { id } = useParams();
  const [product, setProduct] = useState([]);
  console.log(id);

  useEffect(() => {
    fetch(`http://localhost:7777/produits?id=${id}`)
      .then((response) => {
        if (response.ok) {
          return response.json();
        }
      })
      .then((data) => {
        console.log(data);
        setProduct(data);
      });
  }, [id]);

  return (
    <div>
      <h1>DetailsProduits</h1>
      {product.map((ele) => {
        return(
      <div className="card text-center shadow-sm border-0 h-100 bg-primary">
        <img
          src={ele.img}
          className="card-img-top"
        />
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h5 className="card-title">{ele.name}</h5>
            <p className="card-text text-muted">{ele.description}</p>
            <p className="fw-bold text-danger mt-2">{ele.prix}dh</p>
          </div>
        </div>
      </div>
        )
      })}
    </div>
  );
}
