import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="not-found__inner">
        <div className="not-found__code">404</div>
        <p className="not-found__text">This booking page doesn't exist.</p>
      </div>
    </div>
  );
}
