import type { ButtonHTMLAttributes, ReactElement } from "react";

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  type?: "primary" | "default" | "dashed" | "text" | "link";
  htmlType?: "button" | "submit" | "reset";
}

export default function Button(props: ButtonProps): ReactElement;
