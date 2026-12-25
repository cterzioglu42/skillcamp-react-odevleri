import { createElement } from "react";

const base = {
  font: "inherit",
  padding: "6px 16px",
  borderRadius: 6,
  cursor: "pointer",
  border: "1px solid transparent",
  background: "transparent",
  color: "#1f2430",
};

const variants = {
  primary: { background: "#1677ff", borderColor: "#1677ff", color: "#fff" },
  default: { background: "#fff", borderColor: "#d9d9d9" },
  dashed: { background: "#fff", border: "1px dashed #d9d9d9" },
  text: {},
  link: { color: "#1677ff" },
};

export default function Button({ type = "default", htmlType = "button", disabled = false, style, children, ...props }) {
  return createElement(
    "button",
    {
      ...props,
      type: htmlType,
      disabled,
      style: {
        ...base,
        ...(variants[type] ?? variants.default),
        ...(disabled ? { opacity: 0.5, cursor: "not-allowed" } : null),
        ...style,
      },
    },
    children
  );
}
