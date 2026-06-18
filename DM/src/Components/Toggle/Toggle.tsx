import { useState } from "react";
import "./Toggle.css";
type ToggleProps = {
  label?: string;
  initial?: boolean;
  onToggle?: (value: boolean) => void;
  onColor?: string;
  offColor?: string;
  disabled?: boolean;
};

const Toggle = ({
  label,
  initial = false,
  onToggle,
  onColor = "#28a745",
  offColor = "#ccc",
  disabled = false,
}: ToggleProps) => {
  const [isToggle, setIsToggle] = useState<boolean>(initial);

  const handleToggle = () => {
    if (disabled) return;

    const newValue = !isToggle;
    setIsToggle(newValue);

    if (onToggle) {
      onToggle(newValue);
    }
  };
  return (
    <div className={`toggle-container  ${disabled ? "toggle-disabled" : ""}`}>
      {label && <label className="toggle-label">{label}</label>}

      <div
        className={`toggle-switch ${isToggle ? "toggled" : ""}`}
        onClick={handleToggle}
        style={{
          backgroundColor: isToggle ? onColor : offColor,
          cursor: disabled ? "not-allowed" : "pointer",
        }}
      >
        <div className="toggle-thumb"></div>
      </div>
    </div>
  );
};

export default Toggle;
