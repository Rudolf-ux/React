import "./Card.css";

export default function Card({ card }) {
  return (
    <div className="box">
      <div className="title">{cards.title}</div>
      <div className="subtitle">{cards.subtitle}</div>
    </div>
  );
}
