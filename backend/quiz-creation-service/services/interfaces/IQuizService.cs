
using domains.domains;
using services.DTOs;

namespace services.interfaces
{
    public interface IQuizService
    {
        public Task<int> CreateQuiz(Quiz quiz);
        public Task<int> CreateEmptyQuiz(int userId);
        public Task<Quiz> UpdateQuiz(UpdateQuiz req);
        public Task<Quiz> DeleteQuizById(int quizId);
            

        public Task<Quiz?> GetQuizById(int quizId);
        public Task<InfoAboutQuiz> GetInfoAboutQuizByQuizId(int quizId);
        public Task<ICollection<Quiz>> GetQuizzesByUserId(int userId);
    }
}
