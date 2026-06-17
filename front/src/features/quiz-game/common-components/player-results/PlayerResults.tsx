import { useState } from "react";
import type { ProgressForAdmin } from "../../../../core/api/quiz-game-service/useProgress";
import SettingsIco from "../../../../shared/icons/SettingsIco";
import styles from "./PlayerResult.module.css";
import SettingsMW from "./components/settings/SettingsMW";
import PlayerResult from "./components/player-result/PlayerResult";
import Search from "../../../../shared/icons/Search";

export type ResultType = "precent" | "quantity" | "grade";

export type ResultUI = {
  playerName: string;
  result: string;
  time: string;
  percent: number;
  status: string;
  leaveCount: number;
};

interface Props {
  progresses: ProgressForAdmin[] | undefined;
  isSearch?: boolean;
  isStatus?: boolean;
}

export default function PlayerResults({
  progresses,
  isSearch = false,
  isStatus = false,
}: Props) {
  const [resultType, setResultType] = useState<ResultType>("quantity");
  const [grade5, setGrade5] = useState(80);
  const [grade4, setGrade4] = useState(60);
  const [grade3, setGrade3] = useState(40);

  const [isShowRes, setIsShowRes] = useState(false);

  const [isOpen, setIsOpen] = useState(false);

  const options = [90, 80, 70, 60, 50, 40, 30, 20, 10];

  //#region
  const [searchValue, setSearchValue] = useState("");

  if (!progresses) return null;

  const filteredProgresses = progresses.filter((p) =>
    p.player.nickname.toLowerCase().includes(searchValue.toLowerCase()),
  );
  //#endregion

  function formatDuration(ms: number) {
    const minutes = Math.max(1, Math.floor(ms / 60000));
    return `${minutes} мин`;
  }

  const filteredList: ResultUI[] = filteredProgresses.map((p) => {
    let result = "";

    const total = p.quantityAnsweredQuestions;
    const correct = p.quantityCorrectAnswers;

    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

    if (resultType === "quantity") {
      result = `${correct} из ${total}`;
    }

    if (resultType === "precent") {
      result = `${percent}%`;
    }

    if (resultType === "grade") {
      if (percent >= grade5) result = "5";
      else if (percent >= grade4) result = "4";
      else if (percent >= grade3) result = "3";
      else result = "2";
    }

    const time =
      p?.createAt && p?.completeAt
        ? new Date(p.completeAt).getTime() - new Date(p.createAt).getTime()
        : null;

    return {
      playerName: p.player.nickname,
      result,
      time: `${!time ? "-" : formatDuration(time)}`,
      percent: percent,
      status: p.status,
      leaveCount: p.leaveCount,
    };
  });

  const sortedList = [...filteredList].sort((a, b) => b.percent - a.percent);

  return (
    <div>
      <div className={styles.main}>
        <div className={styles.filter}>
          <button
            className={styles.settings_btn}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <SettingsIco />
          </button>

          {/* SEARCH */}
          {isSearch && (
            <div className={styles.search_block}>
              <div className={styles.header}>
                <Search />
              </div>
              <div className={styles.content}>
                <input
                  placeholder="Поиск по имени..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                />
              </div>
            </div>
          )}
        </div>

        {/* list */}
        {!filteredList || filteredList.length === 0 ? (
          <label>Список пуст</label>
        ) : (
          <>
            <div className={styles.list_header}>
              <label>игрок</label>
              <label>
                {resultType === "grade"
                  ? "оценка"
                  : resultType === "precent"
                    ? "результат"
                    : "результат"}
              </label>
            </div>
            {sortedList.map((el, index) => (
              <PlayerResult
                key={index}
                progress={el}
                isShowRes={isShowRes}
                isStatus={isStatus}
              />
            ))}
          </>
        )}
      </div>
      {/* settings model window*/}
      <SettingsMW
        isShowRes={isShowRes}
        setIsShowResult={setIsShowRes}
        setResultType={setResultType}
        options={options}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        grade3={grade3}
        grade4={grade4}
        grade5={grade5}
        setGrade5={setGrade5}
        setGrade4={setGrade4}
        setGrade3={setGrade3}
        isLive={isSearch}
      />
    </div>
  );
}
