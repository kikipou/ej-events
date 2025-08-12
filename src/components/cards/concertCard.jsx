import "./concertCard.css";

const ConcertCard = ({ artist, price, onBuy }) => {
    const [bought, setBuy] = useState(false);

    const handleBuy = () => {
        onBuy?.({ artist, price });
        setBuy(true);
        console.log(`You bought: ${artist}`);
    };

    return (
    <div className="ticket">
        <h2>{artist}</h2>
        <p>{price}</p>
        <button onClick={handleBuy} disabled={bought}>
            {bought ? 'Comprado!' : 'Comprar'}
        </button>
    </div>
    );
};

export default ConcertCard;