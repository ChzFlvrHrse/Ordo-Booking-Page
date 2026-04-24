import Icon from "../Icon/Icon";
import "./BackButton.css";

export default function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="back-button" onClick={onClick}>
      <Icon name="arrow-left" /> Back
    </button>
  );
}
