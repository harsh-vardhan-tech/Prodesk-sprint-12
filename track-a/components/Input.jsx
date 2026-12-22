"use client";

import { useId } from "react";

export default function Input({
  label = "Label",
  placeholder = "",
  type = "text",
  helperText = "",
  error = "",
  disabled = false,
  value,
  onChange
}) {
  const inputId = useId();

  return (
    <div className="ui-field">
      <label className="ui-field__label" htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        className={`ui-field__control ${error ? "ui-field__control--error" : ""}`}
      />
      {error ? (
        <p className="ui-field__error" role="alert">
          {error}
        </p>
      ) : helperText ? (
        <p className="ui-field__helper">{helperText}</p>
      ) : null}
    </div>
  );
}
