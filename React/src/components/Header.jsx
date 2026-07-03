import React from "react";
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={`${styles.header} u-flex u-items-center u-justify-between`}>
        <button className={styles.header__button}>
            <span className="material-symbols-rounded">menu</span>
        </button>
        <h1 className={styles.header__title}>Mis movimientos</h1>
        <button className={styles.header__button}>
            <span className="material-symbols-rounded">notifications</span>
        </button>
    </header>
  );
}
