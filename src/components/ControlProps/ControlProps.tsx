import { useState } from "react";

type ToggleProps = {
  isToggled?: boolean;
  onToggle?: (value: boolean) => void;
};

export const Toggle: React.FC<ToggleProps> = ({
  isToggled = false,
  onToggle,
}) => {
  const [internalToggle, setInternalToggle] = useState(isToggled);

  const toggle = () => {
    const newValue = !internalToggle;
    setInternalToggle(newValue);
    if (onToggle) {
      onToggle(newValue);
    }
  };

  return <button onClick={toggle}>{internalToggle ? "ON" : "OFF"}</button>;
};

export const ParentComponent = () => {
  const [isToggled, setIsToggled] = useState(false);

  return (
    <div>
      <p>The toggle is {isToggled ? "ON" : "OFF"}</p>
      <Toggle isToggled={isToggled} onToggle={setIsToggled} />
    </div>
  );
};
