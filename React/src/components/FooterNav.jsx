import React from "react";
import styles from './FooterNav.module.css';

export default function FooterNav() {
  return (
    <footer className={styles.footer}>
        <div className={`${styles.footerItem} ${styles.footerItemActive}`}>
            <span className="material-symbols-rounded">home</span>
            <span className={styles.footerItemLabel}>Inicio</span>
        </div>
        <div className={styles.footerItem}>
            <span className="material-symbols-rounded">list</span>
            <span className={styles.footerItemLabel}>Movimientos</span>
        </div>
        <div className={styles.footerItem}>
            <span className="material-symbols-rounded">credit_card</span>
            <span className={styles.footerItemLabel}>Tarjetas</span>
        </div>
        <div className={styles.footerItem}>
            <span className="material-symbols-rounded">person</span>
            <span className={styles.footerItemLabel}>Perfil</span>
        </div>
    </footer>
  );
}
