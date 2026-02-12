import "./Category.css";

export default function Category({ title, subtitle }) {
  return (
    <div className="box">
      <div className="title">{title}</div>
      <div className="subtitle">{subtitle}</div>
    </div>
  );
}
