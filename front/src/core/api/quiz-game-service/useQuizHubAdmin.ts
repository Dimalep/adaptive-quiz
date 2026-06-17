import { useEffect, useRef, useState } from "react"
import * as signalR from "@microsoft/signalr";
import type { Player } from "./usePlayer";
import type { GameDTO } from "./useGame";
import type { ProgressForAdmin } from "./useProgress";

export default function useQuizHubAdmin(sessionKey?: string, admin?: Player) {
  const connectionRef = useRef<signalR.HubConnection | null>(null);
  
  const [currentGame, setCurrentGame] = useState<GameDTO>();
  const [players, setPlayers] = useState<Player[]>([]);
  const [progresses, setProgresses] = useState<ProgressForAdmin[]>([]);

  useEffect(() => {
    // console.log("Current game - ", currentGame);
    console.log("Current game started");
  }, [currentGame])

  useEffect(()=>{
    if(!sessionKey || !admin){
      console.log(sessionKey);
      console.log(admin);
      console.log("Error: sesion or admin is null");
      return;
    }

    const connection = new signalR.HubConnectionBuilder()
        .withUrl(`${import.meta.env.VITE_QUIZ_GAME_ADDRESS}quizHub`, { withCredentials: true })
        .withAutomaticReconnect()
        .build();

    connectionRef.current = connection;

    const start = async () => {
      try{
        await connection.start();
        await connection.invoke("ConnectToQuiz", sessionKey, admin);
        await connection.invoke("GetProgressesForAdmin", sessionKey);
      }catch(err){
        console.log(err);
      }
    }
    
    connection.on("UserJoined", (player: Player, allPlayers: Player[]) => {
      console.log("user join: ", player);
      setPlayers(allPlayers);
    });

    connection.on("UserLeft", (player: Player, allPlayer: Player[]) => {
      console.log("user left: ", player);
      setPlayers(allPlayer);
    })

    connection.on("GameLaunched", (game: GameDTO) => {
      setCurrentGame(game);
    });

    connection.on("ProgressUpdatedForAdmin", (progresses: ProgressForAdmin[]) => {
      setProgresses(progresses);
    })

    connection.on("GameCompleted", (game: GameDTO) => {
      setCurrentGame(game);
    });

    connection.on("GameOpen", (game: GameDTO) => {
      setCurrentGame(game);
    });

    connection.on("GameClose", (game: GameDTO) => {
      setCurrentGame(game);
    });

    connection.on("UpdatedPlayers", (players: Player[]) => {
      setPlayers(players);
    });
    connection.on("UpdatedPlayerCaller", (player: Player) => {
        localStorage.setItem("currentPlayer", JSON.stringify(player));
    });

    start();
    return() => {
      connection.off("UserJoined");
      connection.off("ProgressUpdatedForAdmin");
      connection.off("GameLaunched");
      connection.off("GameCompleted");
      connection.off("UserLeft");
      connection.stop();
    }
  },[sessionKey, admin])

  return {
    connection: connectionRef.current,
    players,
    currentGame,
    setCurrentGame,
    setProgresses,
    progresses
  }
}
