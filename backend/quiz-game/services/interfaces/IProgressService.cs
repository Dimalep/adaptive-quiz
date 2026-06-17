using domains.domains;
using services.DTOs;

namespace services.interfaces
{
    public interface IProgressService
    {
        public Task<LeaveCountDTO> LeaveCount(int progressId);

        public Task<Progress> CreateProgress(int playerId, string sessionKey);
        
        public Task<CurrentPlayerProgress> PlayerStarted(int playerId, string sessionKey);
        
        
        public Task<Progress> Finish(int playerId, string sessionKey);
        public Task<ICollection<Progress>> Restart(int gameId);
        

        public Task<ToAnswerProgressResponse> ToAnswer(ToAnswerProgressRequest answer);
        
        public Task<Progress?> GetById(int progressId);
        public Task<Progress?> GetProgressByPlayerIdAndGameId(int playerId, int gameId); 
        
        public Task<ICollection<ProgressForAdmin>> GetProgressesBySessionKey(string sessionKey);
        
    }
}