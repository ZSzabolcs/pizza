import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';

const API_BASE_URL = "https://pizza.sulla.hu/pizza";

// ----------------------------------------------------
// 1. KOMPONENS: PizzaDetails (Részletes oldal logikája)
// ----------------------------------------------------
function PizzaDetails() {
  const { id } = useParams();
  const [pizza, setPizza] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    const API_URL_ID = `${API_BASE_URL}/${id}`;

    fetch(API_URL_ID)
      .then((response) => {
        if (!response.ok) {
          // Ha az ID nem létezik, a szerver 404-et adhat vissza
          throw new Error(`A pizza ID ${id} nem található!`);
        }
        return response.json();
      })
      .then((data) => {
        setPizza(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, [id]);

  if (isLoading) {
    return <div style={{textAlign: 'center', marginTop: '50px'}}>Részletek betöltése...</div>;
  }

  if (error) {
    return <div style={{textAlign: 'center', color: 'red', marginTop: '50px'}}>{error}</div>;
  }

  return (
    <div style={detailsStyles.detailsContainer}>
        <Link to="/" style={detailsStyles.backButton}>&larr; Vissza a listához</Link>
        <div style={detailsStyles.card}>
            <img src={pizza.image_url} alt={pizza.name} style={detailsStyles.image} />
            <div style={detailsStyles.content}>
                <h2>{pizza.name}</h2>
                <p><strong>Ár:</strong> {pizza.price} Ft</p>
                <p><strong>Leírás:</strong> {pizza.description || 'Nincs részletes leírás.'}</p>
                <p><strong>Értékelés:</strong> {pizza.rating} / 5</p>
            </div>
        </div>
    </div>
  );
}

// ----------------------------------------------------
// 2. KOMPONENS: PizzaList (Lista nézet logikája)
// ----------------------------------------------------
function PizzaList() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(API_BASE_URL)
      .then((response) => (response.ok ? response.json() : []))
      .then((tartalom) => {
        setData(tartalom);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Hiba a lekérés során:", error);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return <div style={{textAlign: 'center', marginTop: '50px'}}>Pizzák betöltése...</div>;
  }

  return (
    <div style={listStyles.container}>
      {data.map(item => (
        // Link a részletes oldalra: /pizza/id
        <Link to={`/pizza/${item.id}`} key={item.id} style={listStyles.cardLink}>
          <div style={listStyles.card}>
            <img src={item.image_url} alt={item.name} style={listStyles.image} />
            <h3>{item.name}</h3>
            <p style={{fontSize: '0.9em', color: '#666'}}>Kattints a részletekért!</p>
          </div>
        </Link>
      ))}
    </div>
  );
}


// ----------------------------------------------------
// 3. KOMPONENS: App (A fő router és navigáció)
// ----------------------------------------------------
function App() {
  return (
    <Router>
      <header style={appStyles.header}>
        <Link to="/" style={appStyles.navLink}>
          <h1>🍕 Pizza Webshop</h1>
        </Link>
      </header>
      <div style={appStyles.content}>
        <Routes>
          <Route path="/" element={<PizzaList />} />
          <Route path="/pizza/:id" element={<PizzaDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

// ----------------------------------------------------
// 4. STÍLUSOK (külön objektumokba szervezve)
// ----------------------------------------------------
const appStyles = {
    header: {
        backgroundColor: '#4A90E2',
        padding: '15px 30px',
        color: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '20px',
    },
    navLink: {
        color: 'white',
        textDecoration: 'none',
    },
    content: {
        padding: '0 20px',
    }
};

const listStyles = {
    container: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "20px",
        padding: "20px"
    },
    cardLink: {
        textDecoration: 'none',
        color: 'inherit',
    },
    card: {
        padding: "15px",
        borderRadius: "10px",
        border: "1px solid #ccc",
        background: "#fff",
        color: "black",
        textAlign: "center",
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
    },
    image: {
        width: "100%",
        height: "180px",
        objectFit: "cover",
        borderRadius: "8px",
        marginBottom: "10px",
    }
};

const detailsStyles = {
    detailsContainer: {
        maxWidth: '800px',
        margin: '0 auto',
        padding: '20px',
    },
    backButton: {
        display: 'inline-block',
        marginBottom: '20px',
        textDecoration: 'none',
        color: '#4A90E2',
        fontWeight: 'bold',
        padding: '5px 10px',
        border: '1px solid #4A90E2',
        borderRadius: '5px',
    },
    card: {
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '10px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden',
        border: '1px solid #ddd',
        backgroundColor: '#fff',
    },
    image: {
        width: '100%',
        height: '300px',
        objectFit: 'cover',
    },
    content: {
        padding: '20px',
        color: 'black',
    }
};