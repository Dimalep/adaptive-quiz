import { useEffect, useState } from "react";
import { useQuizGamePlayerContext } from "../../../../../quiz-game-context/QuizGamePlayerContext";
import AnswerItem from "./answer-item/AnswerItem";
import styles from "./QuestionCard.module.css";
import type { Answer } from "../../../../../../quiz-creation/manual-create/create-context/reducer";
import ModalWindow from "../../../../../../../shared/components/modal-window/ModalWindow";
import FullWindowLoading from "../../../../../../../shared/components/full-window-loading/FullWindowLoading";
import CompleteCard from "./complete-card/CompleteCard";
import MediaWindow from "./media-window/MediaWindow";

export default function QuestionCard() {
  const {
    curQuestion,
    toAnswer,
    finishGame,
    pastAnswers,
    // openPrevQuestion,
    // openNextQuestion,
    // nextAnswers,
    // answersHistory,
  } = useQuizGamePlayerContext();

  const [loading, setLoading] = useState(false);
  const [isOpenConfirm, setIsOpenConfirm] = useState(false);
  const [emptyAnswer, setEmptyAnswer] = useState(false);
  const [isOpenMedia, setIsOpenMedia] = useState(false);
  //   const [isOpenHisotry, setIsOpenHistory] = useState(false);

  const showEmptyAnswerMessage = () => {
    setEmptyAnswer(true);

    setTimeout(() => {
      setEmptyAnswer(false);
    }, 2500);
  };

  // multiple
  const [answers, setAnswers] = useState<Answer[]>([]);

  // single
  const [answer, setAnswer] = useState<Answer | undefined>();

  useEffect(() => {
    setAnswers([]);
    setAnswer(undefined);
  }, [curQuestion]);

  // useEffect(() => {
  //   setAnswers([]);
  //   setAnswer(undefined);

  //   if (!curQuestion) return;

  //   const historyItem = answersHistory.find(
  //     (a) => a.questionId === curQuestion.id,
  //   );

  //   if (!historyItem) return;

  //   // radio/buttons
  //   if (curQuestion.type === "buttons") {
  //     const selected = curQuestion.answers.find(
  //       (a) => a.id === historyItem.answerId[0],
  //     );

  //     if (selected) {
  //       setAnswer(selected);
  //     }
  //   }

  //   // checkboxes
  //   if (curQuestion.type === "checkboxes") {
  //     const selectedAnswers = curQuestion.answers.filter((a) =>
  //       historyItem.answerId.includes(a.id),
  //     );

  //     setAnswers(selectedAnswers);
  //   }
  // }, [curQuestion, answersHistory]);

  const answersManager = (value: Answer) => {
    const isExists = answers.some((a) => a.id === value.id);

    if (isExists) {
      setAnswers((prev) => prev.filter((a) => a.id !== value.id));
      return;
    }

    setAnswers((prev) => [...prev, value]);
  };

  if (!curQuestion) {
    return (
      <div className={styles.main}>
        <CompleteCard />
      </div>
    );
  }

  const toAnswerHandler = () => {
    if (curQuestion.type === "buttons") {
      if (!answer) {
        showEmptyAnswerMessage();
        return;
      }

      setLoading(true);
      toAnswer([answer.id]);
      setLoading(false);
    }

    if (curQuestion.type === "checkboxes") {
      if (answers.length === 0) {
        showEmptyAnswerMessage();
        return;
      }

      setLoading(true);
      toAnswer(answers.map((a) => a.id));
      setLoading(false);
    }
  };

  const isButtons = curQuestion.type === "buttons";

  console.log(pastAnswers);

  return (
    <div className={styles.main}>
      {/* <section className={styles.arrows_section}>
        {pastAnswers.length > 1 && (
          <div
            className={`${styles.arrow_prev} ${styles.arrow}`}
            onClick={openPrevQuestion}
          >
            {"<"}
          </div>
        )}
        {nextAnswers.length !== 0 && (
          <div
            className={`${styles.arrow_next} ${styles.arrow}`}
            onClick={openNextQuestion}
          >
            {">"}
          </div>
        )}
      </section> */}

      <div className={styles.question_content}>
        <div className={styles.question_text}>
          <div className={styles.question_title}>
            <label>Вопрос:</label>
          </div>

          <label className={styles.question}>{curQuestion.text}</label>
        </div>

        {curQuestion.imageUrl !== undefined && (
          <button className={styles.media} onClick={() => setIsOpenMedia(true)}>
            Посмотреть медиа
          </button>
        )}

        <div className={styles.answers}>
          {curQuestion.answers.map((el) => (
            <AnswerItem
              key={el.id}
              answer={el}
              onSelect={() => {
                if (isButtons) {
                  setAnswer(el);
                  return;
                }

                answersManager(el);
              }}
              isSelect={
                isButtons
                  ? answer?.id === el.id
                  : answers.some((a) => a.id === el.id)
              }
              type={isButtons ? "radio" : "checkbox"}
            />
          ))}
        </div>

        <section className={styles.buttons_section}>
          <button className={styles.give_answer_btn} onClick={toAnswerHandler}>
            Дать ответ
          </button>

          <button
            onClick={() => setIsOpenConfirm(true)}
            className={styles.finish}
          >
            Завершить
          </button>
        </section>
      </div>

      {/* MODAL WINDOWS */}
      {isOpenMedia && (
        <MediaWindow
          fileUrl={curQuestion.imageUrl}
          onClose={() => setIsOpenMedia(false)}
        />
      )}

      {emptyAnswer && (
        <div className={styles.message}>
          <label>Вы не выбрали ответ</label>
        </div>
      )}

      <ModalWindow
        isOpen={isOpenConfirm}
        onClose={() => setIsOpenConfirm(false)}
      >
        <div className={styles.confirm}>
          <div className={styles.confirm_content}>
            <div>
              <p className={styles.text}>
                После завершения ответы изменить будет нельзя.
              </p>
            </div>

            <div className={styles.actions}>
              <button
                className={styles.cancel}
                onClick={() => setIsOpenConfirm(false)}
              >
                Отмена
              </button>

              <button className={styles.confirmBtn} onClick={finishGame}>
                Завершить
              </button>
            </div>
          </div>
        </div>
      </ModalWindow>

      {loading && <FullWindowLoading />}

      {/* {isOpenHisotry && (
        <AnswersHistory onClose={() => setIsOpenHistory(false)} />
      )} */}
    </div>
  );
}
