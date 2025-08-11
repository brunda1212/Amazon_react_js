import React from "react";
import { useState, useEffect } from "react";

function Home() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const displaying_poducts = async () => {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.products);
    };
    displaying_poducts();
  }, []);

  return (
    <div>
      <ul style={{ backgroundColor: "gray",display: "grid",gridTemplateColumns: "repeat(3,1fr)",}}>
        {products.map((items) => {
          return (
            <div
              style={{
                backgroundColor: "white",
                margin: "5px",
                borderRadius: "7px",
                padding: "5px",
                textAlign:"center"
        
              }}
            >
              <li key={items.id}>
              
                <img src={items.thumbnail}/>
                  <h1 style={{fontWeight:"bold"}}>{items.title} </h1>
                <h2 style={{fontSize:"29px"}}>${items.price}</h2>
                <p> DESCRIPTION: {items.description}</p>
                <p style={{fontWeight:"700"}}>Rating: {items.rating}</p>
              </li>
            </div>
          );
        })}
      </ul>
    </div>
  );
}

export default Home;
