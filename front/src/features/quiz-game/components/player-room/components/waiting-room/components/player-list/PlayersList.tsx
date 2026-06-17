import MainContainerGame from "../../../../../../common-components/main-container-game/MainContainerGame";
import { useQuizGamePlayerContext } from "../../../../../../quiz-game-context/QuizGamePlayerContext";
import PlayerItem from "./player-item/PlayerItem";

export default function PlayersList() {
  const { players, currentPlayer } = useQuizGamePlayerContext();

  if (!players || !currentPlayer) {
    return null;
  }

  const me = players.find((el) => el.id === currentPlayer.id);

  const listWithoutMe = players.filter((el) => el.id !== currentPlayer.id);

  return (
    <MainContainerGame title="Список игроков">
      {me && <PlayerItem player={me} />}
      {listWithoutMe &&
        listWithoutMe?.map((e, index) => <PlayerItem key={index} player={e} />)}
    </MainContainerGame>
  );
}
