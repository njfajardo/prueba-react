import React from "react";
import MovementItem from "../shared/ui/MovementItem";
import Button from "../shared/ui/Button";
import styles from './MovementList.module.css';

export default function MovementList({ movements }) {
  return (
    <div className={`${styles.movementList} u-pb-64`}>
        <div className="u-flex u-justify-between u-items-center">
            <h2 className={styles.movementList__title}>Movimientos recientes</h2>
            <a href="#" className={styles.movementList__viewMore}>Ver todos</a>
        </div>
        {movements.map((movement) => (
            <MovementItem key={movement.id} movement={movement} />
        ))}
        <Button variant="secondary">Ver más movimientos</Button>
    </div>
  );
}
