import { useEffect, useState } from "react";
import styles from "./FullWindowLoading.module.css";

export default function FullWindowLoading({ timeout = 60000 }) {
  const [isSlow, setIsSlow] = useState(false);
  const [isFailed, setIsFailed] = useState(false);

  useEffect(() => {
    const slowTimer = setTimeout(() => {
      setIsSlow(true);
    }, 10000); // через 3 сек показываем "долго грузит"

    const failTimer = setTimeout(() => {
      setIsFailed(true);
    }, timeout); // например 8 сек → ошибка

    return () => {
      clearTimeout(slowTimer);
      clearTimeout(failTimer);
    };
  }, [timeout]);

  return (
    <div className={styles.overlay}>
      {!isFailed ? (
        <div className={styles.content}>
          <div className={styles.loader}>
            <div className={styles.dot}></div>
            <div className={styles.dot}></div>
            <div className={styles.dot}></div>
          </div>

          <p className={styles.text}>
            {isSlow ? "Долго грузится, подождите..." : "Загрузка..."}
          </p>
        </div>
      ) : (
        <div className={styles.error}>
          <h4>Что-то пошло не так</h4>
          <p>Попробуйте обновить страницу</p>
        </div>
      )}
    </div>
  );
}
