import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual emphasis of the button.
   * @default "primary"
   */
  variant?: "primary" | "secondary" | "ghost" | "danger";
  /**
   * Size of the button.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Render a leading icon.
   */
  leadingIcon?: ReactNode;
  /**
   * Render a trailing icon.
   */
  trailingIcon?: ReactNode;
  /**
   * Show a loading spinner and disable the button.
   */
  loading?: boolean;
  /**
   * Stretch to fill container width.
   */
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    leadingIcon,
    trailingIcon,
    loading = false,
    fullWidth = false,
    disabled,
    children,
    className,
    ...rest
  },
  ref
) {
  const classes = [
    "ds-btn",
    `ds-btn--${variant}`,
    `ds-btn--${size}`,
    fullWidth && "ds-btn--full",
    loading && "ds-btn--loading",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      data-component="Button"
      data-variant={variant}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {leadingIcon ? <span className="ds-btn__icon ds-btn__icon--leading">{leadingIcon}</span> : null}
      <span className="ds-btn__label">{children}</span>
      {trailingIcon ? <span className="ds-btn__icon ds-btn__icon--trailing">{trailingIcon}</span> : null}
      {loading ? <span className="ds-btn__spinner" aria-hidden /> : null}
    </button>
  );
});
