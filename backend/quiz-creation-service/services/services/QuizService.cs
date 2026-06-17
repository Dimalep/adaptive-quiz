using domains;
using domains.domains;
using Microsoft.EntityFrameworkCore;
using services.DTOs;
using services.interfaces;
using System.Diagnostics;

namespace services.services
{
    public class QuizService(DatabaseContext db) : IQuizService
    {
         public async Task<int> CreateEmptyQuiz(int userId)
         {
             var newQuiz = new Quiz
             {
                 Title = string.Empty,
                 Description = string.Empty,
                 QuantityQuestions = 0,
                 UserId = userId,
             };

             var createdQuiz = await db.Quizzes.AddAsync(newQuiz);
             await db.SaveChangesAsync();
             
             return createdQuiz.Entity.Id;
        }

        public async Task<Quiz> UpdateQuiz(UpdateQuiz req)
        {
            Console.WriteLine($"{req.Quiz.Id} {req.Quiz.Description} {req.UserId}");
            
            var updatingQuiz = await GetQuizById(req.Quiz.Id);

            if (updatingQuiz == null)
            {
                throw new Exception($"Quiz with id {req.Quiz.Id} not found");
            }
            
            Debug.WriteLine($"{updatingQuiz.Id} {updatingQuiz.Description}");
            
            updatingQuiz.Description = req.Quiz.Description;
            updatingQuiz.Title = req.Quiz.Title;
            updatingQuiz.UserId = req.UserId;
            updatingQuiz.Questions = req.Quiz.Questions;
            updatingQuiz.QuantityQuestions = req.Quiz.Questions.Count();
            
            await db.SaveChangesAsync();

            Console.WriteLine($"{updatingQuiz.Id} {updatingQuiz.Description} {updatingQuiz.UserId}");

            return updatingQuiz;
        }

        public async Task<Quiz> DeleteQuizById(int quizId)
        {
            var quiz = await db.Quizzes.FirstOrDefaultAsync(q => q.Id == quizId);
            if (quiz == null)
                throw new ArgumentException("Not found quiz");

            var deletedQuiz = db.Quizzes.Remove(quiz);
            await db.SaveChangesAsync();

            return deletedQuiz.Entity;
        }

        public async Task<Quiz?> GetQuizById(int quizId)
        {
            var quiz = await db.Quizzes
                .FirstOrDefaultAsync(q => q.Id == quizId);
            
            return quiz;
        }

        public async Task<Quiz> GetQuizByIdWithShuffledQuestions(int quizId)
        {
            var quiz = await db.Quizzes
                .FirstOrDefaultAsync(q => q.Id == quizId);
            
            if (quiz == null)
                throw new ArgumentException("Quiz not found");
            
            var shuffled = quiz.Questions
                .OrderBy(q => Guid.NewGuid())
                .ToList();
            
            for (int i = 0; i < shuffled.Count; i++)
            {
                shuffled[i].Index = i;
            }
            
            quiz.Questions = shuffled;
            await db.SaveChangesAsync();
            
            return quiz;
        }
        
        public async Task<ICollection<Quiz>> GetQuizzesByUserId(int userId)
        {
            return await db.Quizzes
                .Where(q => q.UserId == userId)
                .ToListAsync();
        }

        // Get only info about quiz with no questions
        public async Task<InfoAboutQuiz> GetInfoAboutQuizByQuizId(int quizId)
        {
            var quiz = await GetQuizById(quizId);
            if (quiz == null)
                throw new Exception($"Error get info about quiz. Not found quiz by id {quizId}");

            return new InfoAboutQuiz
            {
                Id = quiz.Id,
                Title = quiz.Title,
                Description = quiz.Description,
                QuantityQuestions = quiz.QuantityQuestions,
            };
        }

        public async Task<int> CreateQuiz(Quiz quiz)
        {
            if (quiz == null)
                throw new Exception("Error create new quiz. Quiz cannot be null");

            Console.WriteLine($"Quiz id: {quiz.Id}");

            var existsQuiz = await db.Quizzes.FirstOrDefaultAsync(q => q.Id == quiz.Id);

            if(existsQuiz != null)
            {
                existsQuiz.Description = quiz.Description;
                existsQuiz.Title = quiz.Title;
                existsQuiz.UserId = quiz.UserId;
                existsQuiz.Questions = quiz.Questions;
                existsQuiz.QuantityQuestions = quiz.Questions.Count();

                await db.SaveChangesAsync();

                return existsQuiz.Id;
            }


            quiz.QuantityQuestions = quiz.Questions.Count();

            var createdQuiz = await db.Quizzes.AddAsync(quiz);
            await db.SaveChangesAsync();

            return createdQuiz.Entity.Id;
        }
    }
}
