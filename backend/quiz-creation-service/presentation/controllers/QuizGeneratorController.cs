using Microsoft.AspNetCore.Mvc;
using services.DTOs;
using services.interfaces;

namespace presentation.controllers
{
    [ApiController]
    [Route("api/generator")]
    public class QuizGeneratorController(IQuizGeneratorService quizGeneratorService) : ControllerBase
    {
        [HttpPost("add-questions")]
        public async Task<IActionResult> GenerateAddintionalQuestions(
            [FromBody] AddQuestionRequestDTO req
            )
        {
            var res = await quizGeneratorService.GenerateAddintionalQuestions(req);
            return Ok(res);
        }

        [HttpPost("by-thema")]
        public async Task<IActionResult> GenerateQuizByThema([FromBody] GenerateQuizRequest req)
        {
            var res = await quizGeneratorService.GenerateQuizByThema(req.Thema, req.QuizId);
            
            return Ok(res);
        }
    }
}
