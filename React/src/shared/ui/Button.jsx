import React from "react";
import styles from './Button.module.css';

export default function Button({variant = "primary", children}) {
  return (
        <button className={`${styles.button} ${styles[`button--${variant}`]}`}>{children}</button>
  );
}
