import React, { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  const API_URL = "https://pizza.sulla.hu/pizza";

  useEffect(() => {
    fetch(API_URL)
      .then((response) => (response.ok ? response.json() : []))
      .then((tartalom) => setData(tartalom))
  }, []);

  console.log(data);
  return (
    <div style={styles.container}>
      {data.map(item => (
        <div key={item.id} style={styles.card}>
          <img src={item.image_url} alt={item.name} style={styles.image} />
          <h3>{item.name}</h3>
        </div>
      ))}
    </div>
  );
}

export default App;

const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
    padding: "20px"
  },
  card: {
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    background: "#fafafa",
    color: "black",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px"
  }
};
