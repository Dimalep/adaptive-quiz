import { useRef } from "react";
import styles from "./AutoTextarea.module.css";

interface Props {
  title?: string;
  value: string;
  setValue: (value: string) => void;
  onBlur?: React.FocusEventHandler<HTMLTextAreaElement>;
}

export default function AutoTextarea({
  title,
  value,
  setValue,
  onBlur,
}: Props) {
  const ref = useRef<HTMLTextAreaElement>(null);

  const resize = () => {
    if (!ref.current) return;
    ref.current.style.height = "auto";
    ref.current.style.height = ref.current.scrollHeight + "px";
  };

  return (
    <div className={styles.main}>
      {title && <label className={styles.title}>{title}</label>}
      <textarea
        ref={ref}
        onInput={resize}
        className={styles.textarea}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Введите текст..."
        onBlur={onBlur}
      />
    </div>
  );
}
