import React from "react";
import logo from "./logo.svg"; // logo React có sẵn trong CRA
import './Exercise2.css';
function Exercise2() {
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <img src={logo} alt="React Logo" style={{ width: "1600px" }} 
      
      />
    <hr
        style={{
          width: "60%",
          margin: "10px auto",
          border: "none",
          borderTop: "2px solid #00bfff",
        }}
      />
      <p
        style={{
          fontFamily: "'Brush Script MT', cursive",
          fontSize: "20px",
          fontStyle: "italic",
          color: "#00bfff",
          margin: "5px 0",
        }}
      >
        This is the React logo!
      </p>

      <p
        style={{
          fontStyle: "italic",
          fontSize: "12px",
          color: "gray",
          margin: "0 0 10px 0",
        }}
      >
        (I don’t know why it is here either)
      </p>

      

      <p style={{ fontSize: "14px", marginTop: "10px" }}>
        The library for web and native user interfaces
      </p>
    </div>
  );
}

export default Exercise2;
