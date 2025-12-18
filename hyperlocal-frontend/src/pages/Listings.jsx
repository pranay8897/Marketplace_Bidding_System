import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function Listings(){
  const [listings, setListings] = useState([]);
  useEffect(()=>{
    API.get("/listings")
       .then(r => setListings(r.data))
       .catch(err => console.error(err));
  }, []);
  return (
    <div>
      <h3>Listings</h3>
      <div className="row">
        {listings.map(l => (
          <div className="col-md-4 mb-3" key={l.id}>
            <div className="card">
              <img src={l.images?.[0] || "/placeholder.png"} className="card-img-top" alt={l.title} />
              <div className="card-body">
                <h5>{l.title}</h5>
                <p>{l.description}</p>
                <p><b>Price:</b> ₹{l.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
