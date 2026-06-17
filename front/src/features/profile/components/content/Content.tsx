import styles from "./Content.module.css";
import Search from "../../../../shared/icons/Search";
import { useProfileContext } from "../../ProfileProvider";
import QuizItem from "./components/quiz-item.tsx/QuizItem";
import GameItem from "./components/game-item/GameItem";
import { useState } from "react";

export default function Content() {
  const { myQuizzes, mode, games } = useProfileContext();

  const [searchValue, setSearchValue] = useState("");
  const [isNotCompleted, setIsNotCompleted] = useState(false);

  const quizzes = myQuizzes;

  // QUIZZES
  const filteredQuizzes = quizzes?.filter((quiz) =>
    (quiz.title + quiz.description)
      .toLowerCase()
      .includes(searchValue.toLowerCase()),
  );

  // GAMES
  const filteredGames = games?.filter((game) =>
    game.quiz.title.toLowerCase().includes(searchValue.toLowerCase()),
  );

  // NOT COMPLETED GAME
  const notCompletedGameList = filteredGames
    ?.filter((el) => el.status !== "completed")
    .map((el) => <GameItem key={el.id} game={el} />);

  // FILTERED AND SORTING AND SUCKING
  const list =
    mode === "quizzes" ? (
      !filteredQuizzes ? (
        <label>Загрузка квизов...</label>
      ) : filteredQuizzes.length === 0 ? (
        <label>Список пуст</label>
      ) : (
        filteredQuizzes
          ?.filter((el) => el.quantityQuestions !== 0)
          .map((el) => <QuizItem key={el.id} quiz={el} />)
      )
    ) : isNotCompleted ? (
      notCompletedGameList
    ) : !filteredGames ? (
      <label>Список пуст</label>
    ) : filteredGames.length === 0 ? (
      <label>Список пуст</label>
    ) : (
      filteredGames?.map((el) => <GameItem key={el.id} game={el} />)
    );

  return (
    <div className={styles.main}>
      <div className={styles.settings}>
        <div className={styles.search_block}>
          <Search />
          <input
            onChange={(e) => setSearchValue(e.target.value)}
            value={searchValue}
            placeholder="Поиск по названию квиза"
          />
        </div>

        {notCompletedGameList?.length !== 0 && mode === "history_games" && (
          <button
            className={styles.show_not_completed_btn}
            onClick={() => setIsNotCompleted((prev) => !prev)}
          >
            {isNotCompleted ? "Показывать все" : "Показывать не завершённые"}
          </button>
        )}

        {/* {mode === "quizzes" && (
          <button className={styles.create_btn} onClick={createQuiz}>
            + создать квиз
          </button>
        )} */}
      </div>

      <div className={styles.list} data-lenis-prevent>
        {list}
      </div>
    </div>
  );
}
