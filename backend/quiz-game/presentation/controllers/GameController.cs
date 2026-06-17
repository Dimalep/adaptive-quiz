using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using services.interfaces;

namespace presentation.controllers
{
    [ApiController]
    [Route("api/games")]
    public class GameController : ControllerBase
    {
        private readonly IGameService _gameService;

        public GameController(IGameService gameService)
        {
            _gameService = gameService;
        }

        [AllowAnonymous]
        [HttpGet("by-id/{gameId}")]
        public async Task<IActionResult> GetGameById([FromRoute] int gameId)
        {
            var res = await _gameService.GetGameById(gameId);
            return Ok(res);
        }

        [AllowAnonymous]
        [HttpDelete("{gameId}")]
        public async Task<IActionResult> DeleteGameById([FromRoute] int gameId)
        {
            await _gameService.DeleteGameById(gameId);
            return Ok();
        }

        [AllowAnonymous]
        [HttpGet("userid={userId}")]
        public async Task<IActionResult> GetGamesByUserId([FromRoute] int userId)
        {
            var res = await _gameService.GetGamesByUserId(userId);
            return Ok(res);
        }

        [AllowAnonymous]
        [HttpGet("quizid={quizId}/userid={userId}")]
        public async Task<ActionResult> GetGameByQuizIdAndUserId([FromRoute] int quizId, [FromRoute] int userId)
        {
            var result = await _gameService.GetGameByQuizIdAndUserId(quizId, userId);
            return Ok(result);
        }


        [AllowAnonymous]
        [HttpGet("{sessionKey}")]
        public async Task<IActionResult> GetQuizSessionByKey([FromRoute] string sessionKey)
        {
            var result = await _gameService.GetGameByKey(sessionKey);
            return Ok(result);
        }

        [AllowAnonymous]
        [HttpPost("init/{quizId}/{userId}")]
        public async Task<IActionResult> InitialGame([FromRoute] int quizId, [FromRoute] int userId)
        {
            var result = await _gameService.InitialGame(quizId, userId);
            return Ok(result);
        }

        [AllowAnonymous]
        [HttpPut("complete-by-id/{gameId}")]
        public async Task<IActionResult> CompleteGame([FromRoute] int gameId)
        {
            var res = await _gameService.CompleteById(gameId);
            return Ok(res);
        }
    }
}
