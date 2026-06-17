using domains.domains;
using services.DTOs;

namespace services.interfaces
{
    public interface IGameService
    {
        public Task<Game?> GetGameById(int gameId);
        public Task DeleteGameById(int gameId); 
        public Task<GameResponse> GetGameByKey(string sessionKey);
        public Task<GameResponse> GetGameByQuizIdAndUserId(int quizId, int userId);
        public Task<ICollection<GameHistory>> GetGamesByUserId(int userId);

        #region admin function
        public Task<Game> InitialGame(int quizId, int userId);
        public Task<Game> Launch(double lifetime, string sessionKey);
        public Task<Game> Complete(string sessionKey);
        public Task<Game> CompleteById(int gameId);
        public Task<Game> OpenForConnect(string sessionKey);
        public Task<Game> CloseForConnect(string sessionKey);
        public Task<Game> Restart(string sessionKey);
        #endregion
        
        public Task<GameDTO> UpdateQuizSession(GameDTO game);
    }
}
