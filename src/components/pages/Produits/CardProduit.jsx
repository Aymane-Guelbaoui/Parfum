import React from "react";
import { useNavigate } from "react-router-dom";

const CardProduit = ({ CardTitle, CardText, imgSrc, prix, id }) => {
  const navigate = useNavigate()

  const handleBtnClick = (id) => {
    navigate(`/Produits/${id}`) ;
  }

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-3">
      <div className="card text-center shadow-sm border-0 h-100 bg-primary">
        <img
          src={imgSrc}
          className="card-img-top"
          alt={CardTitle || "Produit"}
        />
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h5 className="card-title">{CardTitle}</h5>
            <p className="card-text text-muted">{CardText}</p>
            <p className="fw-bold text-danger mt-2">{prix}dh</p>
          </div>
          <button type="button" className="btn btn-dark mt-3" onClick={() => {
            handleBtnClick(id)
          }}>
            Voir Détails
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardProduit;
