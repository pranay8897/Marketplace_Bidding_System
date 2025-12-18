import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

export default function ListingDetails(){
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [bids, setBids] = useState([]);
  useEffect(()=> {
    API.get(`/listings/${id}`).then(r=>setListing(r.data));
    API.get(`/listings/${id}/bids`).then(r=>setBids(r.data)).catch(()=>{});
    // websocket
    const token = sessionStorage.getItem("jwt_token");
    const stompClient = new Client({
      // using sockjs factory because Spring STOMP endpoint uses SockJS
      webSocketFactory: () => new SockJS(import.meta.env.VITE_WS_URL || "http://localhost:8091/ws"),
      connectHeaders: { Authorization: token ? `Bearer ${token}` : "" },
      onConnect: () => {
        stompClient.subscribe(`/topic/listing/${id}/bids`, (message) => {
          const body = JSON.parse(message.body);
          setBids(prev => [body, ...prev]);
        });
      },
      onStompError: (frame) => {
        console.error("STOMP error", frame);
      }
    });
    stompClient.activate();
    return () => stompClient.deactivate();
  }, [id]);

  if (!listing) return <div>Loading...</div>;
  return (
    <div>
      <h3>{listing.title}</h3>
      <p>{listing.description}</p>
      <h5>Bids</h5>
      <ul>
        {bids.map(b => <li key={b.id}>{b.userId}: ₹{b.amount}</li>)}
      </ul>
    </div>
  );
}
