import { useState } from "react";
import styles from "./Connect.module.css";
import FullWindowLoading from "../../../../shared/components/full-window-loading/FullWindowLoading";
import useGame from "../../../../core/api/quiz-game-service/useGame";
import { useNavigate } from "react-router-dom";

export default function Connect() {
  const [loading, setLoading] = useState(false);
  const [sessionKey, setSessionKey] = useState("");

  const { getGameBySessionKey } = useGame();
  const navigate = useNavigate();

  const submitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (sessionKey.length === 0) {
      alert("Введите код");
      return;
    }

    if (sessionKey.length < 6) {
      alert("Неверный код");
      return;
    }

    setLoading(true);
    const game = await getGameBySessionKey(sessionKey.trim());
    setLoading(false);

    if (game) {
      if (game.status == "closed") {
        alert("Quiz closed for connection");
        return;
      }

      navigate(`/quiz/game/player/${game.key}`);
    } else {
      alert("Комната не найдена");
    }
  };

  return (
    <div className={styles.main}>
      <form onSubmit={submitHandler}>
        <input
          maxLength={6}
          placeholder="Код комнаты"
          value={sessionKey}
          onChange={(e) => setSessionKey(e.target.value.replace(/\D/g, ""))}
        />

        <button className={styles.connect_btn}>Начать</button>
      </form>
      {loading && <FullWindowLoading />}
    </div>
  );
}
