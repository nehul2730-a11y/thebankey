import React from "react";
import { Link } from "react-router-dom";
import promoFestive from "../assets/images/promo_festive_offer.jpg";
import promoBom from "../assets/images/promo_bom_triple_dhamaka.jpg";
import promoCbi from "../assets/images/promo_cbi_grih_lakshmi.jpg";
import "./ActiveOffers.css";

const ActiveOffers = () => {
  const offers = [
    {
      id: "festive-offer",
      badge: "Special Festive Offer",
      title: "Home & Vehicle Loan Scheme",
      rate: "7.00% p.a. starting rate",
      fee: "Zero Processing & Account Handling Fees",
      image: promoFestive,
      tagline: "Great Homes, Better Future",
      benefits: [
        "Attractive interest rates from 7.00% p.a.",
        "Zero processing and account handling fees",
        "Flexible repayment tenures",
        "Quick and easy paperless processing"
      ]
    },
    {
      id: "triple-dhamaka",
      badge: "Bank of Maharashtra Offer",
      title: "Triple Dhamaka Offer",
      rate: "7.00% p.a. (CIBIL 800+)",
      fee: "100% Processing Fee Waiver",
      image: promoBom,
      tagline: "Big Savings. Big Dreams. Now Within Reach!",
      benefits: [
        "100% waiver of processing fees",
        "100% waiver of account handling charges",
        "Interest rate starts @ 7.00% p.a.",
        "Offer valid till 31st December 2026"
      ]
    },
    {
      id: "grih-lakshmi",
      badge: "Central Bank of India Offer",
      title: "Cent Grih Lakshmi Home Loan",
      rate: "Starting from 7.00% p.a.",
      fee: "Nil Processing Charges till 31/12/2026",
      image: promoCbi,
      tagline: "Turn your dream of owning a home into reality",
      benefits: [
        "Exclusive interest rate benefits for women borrowers",
        "Flexible repayment options designed for your financial comfort",
        "Quick loan processing with minimal documentation",
        "Zero processing charges valid till 31st December 2026"
      ]
    }
  ];

  return (
    <section className="active-offers section py-5">
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-lg-8 text-center">
            <span className="section__header-sub-title headingFour">Special Promotions</span>
            <h2 className="section__content-title mt-2">Active Loan Offers & Schemes</h2>
            <p className="section__content-text text-muted">
              Unlock exclusive benefits on home and vehicle loans with our special partner schemes. Take advantage of waiver options and starting interest rates as low as 7.00% p.a.
            </p>
          </div>
        </div>

        <div className="row g-4 justify-content-center">
          {offers.map((offer) => (
            <div key={offer.id} className="col-lg-6">
              <div className="offer-card h-100">
                <div className="row g-0 h-100">
                  <div className="col-md-5 offer-img-col">
                    <div className="offer-img-wrapper">
                      <img src={offer.image} alt={offer.title} className="offer-banner-img" />
                      <div className="offer-img-overlay">
                        <span className="badge" style={{ backgroundColor: "#074C3E" }}>{offer.badge}</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-7 d-flex flex-column">
                    <div className="offer-card-body p-4 d-flex flex-column h-100">
                      <span className="offer-badge-text text-uppercase tracking-wider fw-bold mb-2" style={{ color: "#074C3E" }}>
                        {offer.badge}
                      </span>
                      <h4 className="offer-card-title h5 mb-3">{offer.title}</h4>
                      <p className="offer-tagline text-muted small italic mb-3">"{offer.tagline}"</p>

                      <div className="offer-highlights mb-4">
                        <div className="d-flex align-items-center mb-2">
                          <i className="bi bi-percent me-2 fs-5" style={{ color: "#074C3E" }}></i>
                          <span><strong>Rate:</strong> {offer.rate}</span>
                        </div>
                        <div className="d-flex align-items-center mb-3">
                          <i className="bi bi-cash-stack me-2 fs-5" style={{ color: "#074C3E" }}></i>
                          <span><strong>Fees:</strong> {offer.fee}</span>
                        </div>
                      </div>

                      <div className="offer-benefits mb-4 flex-grow-1">
                        <h5 className="small text-uppercase fw-bold text-muted mb-2">Key Benefits:</h5>
                        <ul className="list-unstyled mb-0">
                          {offer.benefits.map((benefit, i) => (
                            <li key={i} className="mb-2 d-flex align-items-start small text-muted">
                              <i className="bi bi-check-circle-fill me-2 mt-0.5" style={{ color: "#074C3E" }}></i>
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="offer-cta pt-3 border-top mt-auto">
                        <Link to="/contact" className="btn_theme w-100 justify-content-center">
                          Claim Offer Now
                          <i className="bi bi-arrow-up-right ms-2" />
                          <span style={{ top: "41.3729px", left: "-4.85938px" }}></span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ActiveOffers;
