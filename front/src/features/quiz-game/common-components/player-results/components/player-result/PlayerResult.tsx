import type { ResultUI } from "../../PlayerResults";
import styles from "./PlayerResult.module.css";

interface Props {
  progress: ResultUI;
  isShowRes?: boolean;
  isStatus?: boolean;
}

export default function PlayerResult({
  progress,
  isShowRes = false,
  isStatus = false,
}: Props) {
  return (
    <div className={styles.item}>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: 10,
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div className={styles.info}>
          <div className={styles.left}>
            <div className={styles.avatar}>
              {progress.playerName[0]?.toUpperCase()}
            </div>

            <span className={styles.nickname}>{progress.playerName}</span>
          </div>
          {isStatus && (
            <div className={styles.status}>
              {progress.status === "waiting"
                ? "в комнате ожидания"
                : progress.status === "in_game"
                  ? "в игре"
                  : "завершил"}
            </div>
          )}
        </div>

        <span className={styles.result_value}>{progress.result}</span>
      </div>

      {isShowRes && (
        <div className={styles.result}>
          <div className={styles.dop_result_div}>
            <label className={styles.dop_result}>
              Время прохождения: {progress.time}
            </label>
          </div>
          <div className={styles.dop_result_div}>
            <label className={styles.dop_result}>
              Статус:{" "}
              {progress.status === "completed"
                ? "заврешено"
                : progress.status === "waiting"
                  ? "в комнате ожидания"
                  : "в игре"}
            </label>
          </div>
          <div className={styles.dop_result_div}>
            <label className={styles.dop_result}>
              Покинул вкладку: {progress.leaveCount} раз
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
