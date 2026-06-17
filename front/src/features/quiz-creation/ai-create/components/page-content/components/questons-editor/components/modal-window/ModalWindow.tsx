import { useAiContext } from "../../../../../../AiContext";
import CurrentQuestionEditor from "../current-question-editor/CurrentQuestionEditor";
import QuizDescriptionEditor from "../quiz-description-editor/QuizDescriptionEditor";
import ThemaEditor from "../thema-editor/ThemaEditor";
import styles from "./ModalWindow.module.css";

interface Props {
  selectedObject: "description" | "questoin" | "thema" | null;
}

export default function ModalWindow({ selectedObject }: Props) {
  const { isOpenMW, setIsOpenMW } = useAiContext();

  if (!isOpenMW) return null;

  if (isOpenMW && selectedObject === "description")
    return (
      <div className={styles.main}>
        <QuizDescriptionEditor onClose={() => setIsOpenMW(false)} />
      </div>
    );

  if (isOpenMW && selectedObject === "questoin")
    return (
      <div className={styles.main}>
        <CurrentQuestionEditor onClose={() => setIsOpenMW(false)} />
      </div>
    );

  if (isOpenMW && selectedObject === "thema")
    return (
      <div className={styles.main}>
        <ThemaEditor onClose={() => setIsOpenMW(false)} />
      </div>
    );
}
