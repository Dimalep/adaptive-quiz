using domains.domains;

namespace services.DTOs
{
    public record GameDTO
    {
        public int Id { get; set; }
        public DateTime CreateAt { get; set; }
        public DateTime CompleteAt { get; set; }
        public string Key { get; set; } = null!;
        public int QuizId { get; set; }
        public Status Status { get; set; }
    }

    public record GameResponse 
    {
        public int Id { get; set; }
        public string Key { get; set; } = null!;
        public Status Status { get; set; }
        public int QuizId { get; set; }
        public int UserId { get; set; }
        public DateTime CreateAt { get; set; }
        public DateTime CompleteAt { get; set; }
    }

    // FOR HISTORY
    public record GameHistory
    {
        public int Id { get; set; }
        public string Key { get; set; } = null!;
        public QuizHistory Quiz { get; set; } = null!;
        public double AvgResult { get; set; }
        public Status Status { get; set; }
        public DateTime CreateAt { get; set; }
        public DateTime CompleteAt { get; set; }
    }
}
