import DrawLine from "./DrawLine.jsx";

export default function PageHead({ eyebrow, title, text }) {
  return (
    <header className="pageband">
      <div className="container pageband__inner">
        <p className="pageband__kicker">{eyebrow}</p>
        <h1>{title}</h1>
        {text ? <p className="pageband__line">{text}</p> : null}
        <DrawLine className="pageband__rule" />
      </div>
    </header>
  );
}
