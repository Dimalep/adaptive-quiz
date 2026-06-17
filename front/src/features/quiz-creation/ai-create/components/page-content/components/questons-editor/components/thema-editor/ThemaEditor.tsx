import { useAiContext } from "../../../../../../AiContext";
import styles from "./ThemaEditor.module.css";

interface Props {
  onClose: () => void;
}

export default function ThemaEditor({ onClose }: Props) {
  const { state, dispatch } = useAiContext();

  return (
    <div className={styles.main}>
      <section>
        <h4>Тема: {state.thema}</h4>
        <h4 onClick={onClose}>Закрыть</h4>
      </section>

      <p>Изменение темы приведет к удалению всех текущих вопрсов</p>

      <button onClick={() => dispatch({ type: "SET_THEMA", payload: "" })}>
        Изменить тему
      </button>
    </div>
  );
}
