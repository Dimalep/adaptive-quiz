using domains.domains;
using services.DTOs;

namespace services.interfaces
{
    public interface IQuizGeneratorService
    {
        public Task<Quiz> GenerateQuizByThema(string thema, int quizId);

        public Task<ICollection<Question>> GenerateAddintionalQuestions(AddQuestionRequestDTO req);
    }
}
