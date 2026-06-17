import { useAiContext } from "../../../../../../AiContext";
import styles from "./ThemaBlock.module.css";

export default function ThemaBlock() {
  const { state, setIsOpenMW } = useAiContext();

  return (
    <div className={styles.main}>
      <section>
        <label className={styles.title}>Тема квиза: </label>
        <h3>{state.thema}</h3>
      </section>

      <button onClick={() => setIsOpenMW(true)}>Изменить</button>
    </div>
  );
}
