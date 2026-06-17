import MainContainerGame from "../../../../../../common-components/main-container-game/MainContainerGame";
import { useQuizGameAdminContext } from "../../../../../../quiz-game-context/QuizGameAdminContext";
import PlayerItem from "./components/PlayerItem";

export default function PlayersList() {
  const { players } = useQuizGameAdminContext();

  return (
    <MainContainerGame title="Список игроков">
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {!players || players.length === 0 ? (
          <label style={{ color: "rgba(245, 245, 245, 0.747)" }}>
            Список пуст
          </label>
        ) : (
          players?.map((el) => <PlayerItem player={el} />)
        )}
      </div>
    </MainContainerGame>
  );
}
