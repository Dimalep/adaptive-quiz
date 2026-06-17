import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import styles from "./SettingsMW.module.css";

interface Props {
  isShowRes: boolean;
  grade3: number;
  grade4: number;
  grade5: number;
  options: number[];
  isOpen: boolean;
  isLive: boolean;
  setIsOpen: (value: boolean) => void;
  setGrade3: (value: number) => void;
  setGrade4: (value: number) => void;
  setGrade5: (value: number) => void;
  setResultType: (type: "precent" | "quantity" | "grade") => void;
  setIsShowResult: Dispatch<SetStateAction<boolean>>;
}

export default function SettingsMW({
  isShowRes,
  grade3,
  grade4,
  grade5,
  isOpen,
  options,
  isLive,
  setIsOpen,
  setGrade4,
  setGrade5,
  setGrade3,
  setResultType,
  setIsShowResult,
}: Props) {
  const [localType, setLocalType] = useState<"precent" | "quantity" | "grade">(
    "quantity",
  );

  // закрытие по ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  if (!isOpen) return null;

  const applySettings = () => {
    setResultType(localType);
    setIsOpen(false);
  };

  return (
    <div className={styles.overlay} onClick={() => setIsOpen(false)}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* HEADER */}
        <div className={styles.header}>
          <h3>Настройки</h3>
          <button className={styles.close} onClick={() => setIsOpen(false)}>
            ×
          </button>
        </div>

        {/* CONTENT */}
        <div className={styles.content}>
          <div className={styles.section}>
            <span className={styles.label}>Тип результата</span>

            <div className={styles.buttons}>
              <button
                className={localType === "precent" ? styles.active : ""}
                onClick={() => setLocalType("precent")}
              >
                %
              </button>

              <button
                className={localType === "quantity" ? styles.active : ""}
                onClick={() => setLocalType("quantity")}
              >
                Количество
              </button>

              <button
                className={localType === "grade" ? styles.active : ""}
                onClick={() => setLocalType("grade")}
              >
                Оценка
              </button>
            </div>
          </div>

          {/* GRADE SETTINGS */}
          {localType === "grade" && (
            <div className={styles.gradeBlock}>
              <div className={styles.gradeItem}>
                <span>Оценка 5</span>
                <select
                  value={grade5}
                  onChange={(e) => setGrade5(Number(e.target.value))}
                >
                  {options.map((o) => (
                    <option key={o} value={o}>
                      {o}%
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.gradeItem}>
                <span>Оценка 4</span>
                <select
                  value={grade4}
                  onChange={(e) => setGrade4(Number(e.target.value))}
                >
                  {options.map((o) => (
                    <option key={o} value={o}>
                      {o}%
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.gradeItem}>
                <span>Оценка 3</span>
                <select
                  value={grade3}
                  onChange={(e) => setGrade3(Number(e.target.value))}
                >
                  {options.map((o) => (
                    <option key={o} value={o}>
                      {o}%
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* SORT */}
          {/* <div>
            <span className={styles.label}>Сортировать</span>
          </div> */}
          {!isLive && <div
            className={`
              ${styles.section}
              ${styles.buttons}
            `}
          >
            <span className={styles.label}>Дополнительно</span>
            <button
              className={`
                ${isShowRes ? styles.active : ""}
              `}
              onClick={() => setIsShowResult((prev: boolean) => !prev)}
            >
              Показывать расшириную статистику
            </button>
          </div>}
        </div>

        {/* FOOTER */}
        <div className={styles.footer}>
          <button className={styles.cancel} onClick={() => setIsOpen(false)}>
            Отмена
          </button>

          <button className={styles.apply} onClick={applySettings}>
            Применить
          </button>
        </div>
      </div>
    </div>
  );
}
