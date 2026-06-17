using domains.domains;

namespace services.DTOs
{
    public record InfoAboutQuiz
    {
        public int Id { get; set; }
        public string? Title { get; set; }
        public string? Description { get; set; }
        public int QuantityQuestions { get; set; }
    }

    public record UpdateQuiz
    {
        public Quiz Quiz { get; set; } = null!;
        public int UserId { get; set; }
    }
}
