import React, { useState } from "react";
import styles from './BalanceCard.module.css';
import { getHoyOAyer, formatTime } from "../shared/utils/dateTime";
import { formatCurrency } from "../shared/utils/formatCurrency";

export default function BalanceCard({totalBalance, lastUpdate}) {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className={`${styles.balanceCard} u-flex u-justify-between u-items-center`}>
        <div>
            <p className={styles.balanceCard__label}>Saldo disponible</p>
            <p className={styles.balanceCard__amount}>{showBalance ? '$ '+formatCurrency(totalBalance) : "$ *********"}</p>
            <p className={styles.balanceCard__lastUpdate}>Última actualización: {getHoyOAyer(lastUpdate)} {formatTime(lastUpdate)}</p>
        </div>
        <button className={styles.balanceCard__button} onClick={() => setShowBalance((prev) => !prev)}>
            <span className="material-symbols-rounded">
                {showBalance ? "visibility" : "visibility_off"}
            </span>
        </button>
    </div>
  );
}
