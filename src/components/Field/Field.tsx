import Icon from "../Icon/Icon";
import "./Field.css";

export default function Field({
  icon, label, value, onChange, placeholder, type = "text",
}: {
  icon: string; label: string; value: string;
  onChange: (v: string) => void; placeholder: string; type?: string;
}) {
  return (
    <label className="field">
      <div className="field__label">
        <Icon name={icon} />
        {label}
      </div>
      <input
        className="field__input"
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}
