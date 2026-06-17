using domains.domains;
using Microsoft.AspNetCore.Mvc;
using services.DTOs;
using services.interfaces;
using System.IO;
using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;


namespace presentation.controllers
{
    [ApiController]
    [Route("api/quizzes")]
    public class QuizController(IQuizService quizService) : ControllerBase
    {
        [HttpPost]
        public async Task<IActionResult> CreateQuiz([FromBody] Quiz quiz)
        {
            var res = await quizService.CreateQuiz(quiz);
            return Ok(res);
        }

        [HttpDelete("files/{fileName}")]
        public IActionResult DeleteFile([FromRoute] string fileName)
        {
            var path = Path.Combine("wwwroot/uploads", fileName);

            if (System.IO.File.Exists(path))
            {
                System.IO.File.Delete(path);
            }

            return Ok();
        }

        [HttpPost("files/upload")]
        public async Task<IActionResult> UploadFile(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest("File is empty");

            var fileName = $"{Guid.NewGuid()}_{Path.GetFileName(file.FileName)}";
            var path = Path.Combine("wwwroot/uploads", fileName);

            Directory.CreateDirectory("wwwroot/uploads");

            using (var stream = new FileStream(path, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            var url = $"/uploads/{fileName}";

            return Ok(url);
        }

        [HttpDelete("{quizId}")]
        public async Task<IActionResult> DeleteQuizById([FromRoute] int quizId)
        {
            var result = await quizService.DeleteQuizById(quizId);
            return Ok(result);
        }

        [HttpGet("by-userid/{userId}")]
        public async Task<IActionResult> GetQuizzesByUserId([FromRoute] int userId)
        {
            var result = await quizService.GetQuizzesByUserId(userId);
            return Ok(result);
        }

        [HttpPost("create_new_empty_quiz/{userId}")]
        public async Task<IActionResult> CreateNewEmptyQuiz([FromRoute] int userId)
        {
            var result = await quizService.CreateEmptyQuiz(userId);
            return Ok(result);
        }

        [HttpPut]
        public async Task<IActionResult> UpdateQuiz([FromBody] UpdateQuiz req)
        {
            var result = await quizService.UpdateQuiz(req);
            return Ok(result);
        }

        [HttpGet("{quizId}")]
        public async Task<IActionResult> GetQuizById([FromRoute] int quizId)
        {
            var result = await quizService.GetQuizById(quizId);
            return Ok(result);
        }


        [HttpGet("get-info-about-quiz/{quizId}")]
        public async Task<IActionResult> GetInfoAboudQuizByQuizId([FromRoute] int quizId)
        {
            var result = await quizService.GetInfoAboutQuizByQuizId(quizId);
            return Ok(result);
        }
    }
}
