import React from "react";
import styles from './MovementItem.module.css';
import { formatDateShort, formatTime } from "../utils/dateTime";
import { formatCurrency } from "../utils/formatCurrency";

export default function MovementItem({ movement }) {
    return (
        <div className={styles.movementItem}>
            <div className="u-flex u-items-center u-gap-12">
                <div className={`${styles.movementItem__iconContainer} ${styles[`movementItem__iconContainer--${movement.type}`]}`}>
                    <span className="material-symbols-rounded">{movement.type === 'income' ? 'arrow_downward' : 'arrow_upward'}</span>
                </div>
                <div>
                    <p className={styles.movementItem__concept}>{movement.title}</p>
                    <p className={styles.movementItem__date}>{formatDateShort(movement.date)} - {formatTime(movement.date)}</p>
                </div>
            </div>
            <p className={`${styles.movementItem__amount} ${styles[`movementItem__amount--${movement.type}`]}`}>{movement.type === 'income' ? '+' : '-'} ${formatCurrency(movement.amount)}</p>
        </div>
    );
}
