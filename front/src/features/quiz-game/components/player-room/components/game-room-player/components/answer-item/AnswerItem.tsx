import type { Answer } from "../../../../../../../quiz-creation/manual-create/create-context/reducer";
import styles from "./AnswertItem.module.css";

interface Props {
  answer: Answer;
  onSelect: () => void;
  isSelect: boolean;
  type: "radio" | "checkbox";
}

export default function AnswerItem({
  answer,
  isSelect,
  onSelect,
  type,
}: Props) {
  return (
    <div
      className={`
        ${styles.main}
        ${isSelect ? styles.select : ""}
      `}
      onClick={onSelect}
    >
      <input className={styles.radio} type={type} checked={isSelect} readOnly />

      <label className={styles.label}>{answer.text}</label>
    </div>
  );
}
