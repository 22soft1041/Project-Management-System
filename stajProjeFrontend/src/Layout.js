import React from "react";

function Layout({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#e6f0ff", // soft açık mavi arka plan
        padding: "15px",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        style={{
          background: "#ffffff", // beyaz alan
          borderRadius: "15px",
          padding: "30px 35px",
          boxShadow: "0 6px 15px rgba(0,0,0,0.08)",
          width: "100%",
          maxWidth: "600px",
          textAlign: "center",
        }}
      >
        {children}
      </div>

      <style>{`
        input {
          width: 100%;
          padding: 10px 15px;
          margin-bottom: 15px;
          border-radius: 10px;
          border: 1px solid #ccc;
          font-size: 0.95rem;
          outline: none;
          transition: border 0.3s ease;
        }
        input:focus {
          border-color: #3399ff; /* soft mavi ton */
        }
        button {
          background-color: #3399ff; /* mavi buton */
          color: #fff;
          padding: 8px 15px; /* daha küçük */
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-weight: 500;
          font-size: 0.9rem;
          transition: background 0.3s ease;
        }
        button:hover {
          background-color: #287acc; /* koyu mavi hover */
        }
        ul {
          list-style: none;
          padding-left: 0;
          text-align: left;
        }
        li {
          margin-bottom: 8px;
        }
      `}</style>
    </div>
  );
}

export default Layout;
