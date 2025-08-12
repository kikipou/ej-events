import { useState } from 'react'
import './App.css'
import ConcertCard from "./components/cards/concertCard.jsx";
import BuyButton from "./components/buttons/buyButton.jsx"

function App() {
  const [buy, setBuy] = useState([])

  const handleSaveBuy = (ticket) => {
    setBuy((prev) => {
      const exists = prev.some((p) => p.artist === ticket.artist);
      return exists ? prev : [...prev, ticket];
    });
  };

  return (
    <div className='app-container'>
      <ConcertCard artist="The Neighbourhood" price="450.000 COP" 
      onBuy={handleSaveBuy}/>
      <BuyButton />

      <section style={{ marginTop: 32 }}>
        <h2>Comprados</h2>
        {saved.length === 0 ? (
          <p>Nothing buy yet</p>
        ) : (
          <div className="cards">
            {buy.map((item) => (
              <Card                   
                artist={item.artist}
                price={item.price}
                onBuy={() => {}}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
