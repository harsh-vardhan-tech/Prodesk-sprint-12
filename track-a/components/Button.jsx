"use client";

export default function Button({
  label = "Button",
  variant = "primary",
  size = "md",
  disabled = false,
  type = "button",
  onClick
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`ui-btn ui-btn--${variant} ui-btn--${size}`}
    >
      {label}
    </button>
  );
}
