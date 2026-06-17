using domains.domains;
using services.DTOs;
using services.interfaces;
using System.Text;
using System.Text.Json;

namespace services.services
{
    public class QuizGeneratorService(HttpClient httpClient) : IQuizGeneratorService
    {
        private readonly string generateQuizByThemaPrompt =
            @"Сгенерируй квиз в формате JSON.

            Верни ТОЛЬКО JSON без текста и объяснений.

            Требования:
            - 4 вопроса
            - 4 варианта ответа на каждый вопрос
            - 1 правильный ответ
            - без изображений
            - index начинается с 1
            - на русском языке

            Формат:
            {
              ""userId"": 1,
              ""title"": ""string"",
              ""description"": ""string"",
              ""quantityQuestions"": 4,
              ""questions"": [
                {
                  ""index"": 1,
                  ""text"": ""string"",
                  ""type"": ""buttons"",
                  ""complexity"": 1,
                  ""answers"": [
                    {
                      ""index"": 1,
                      ""text"": ""string"",
                      ""isCorrect"": true
                    }
                  ]
                }
              ]
            }

            Ответ должен быть строго валидным JSON.
            Не используй markdown.
            Сгенерируй короткие вопросы (до 80 символов)";

        public async Task<ICollection<Question>> GenerateAddintionalQuestions(AddQuestionRequestDTO req)
        {
            int existsQuestionsCount = req.ExistsQuestionsText.Count;

            var prompt = $@"
                Сгенерируй {req.QuantityQuestions} новых вопросов для квиза на тему.

                Верни ТОЛЬКО JSON.

                Условия:
                - не повторяй вопросы
                - вопросы должны отличаться от уже существующих
                - index начинается с {existsQuestionsCount + 1}
                - короткие вопросы (до 80 символов)
                - сложность вопросов должна быть {req.Complexity}, учитывая что (1 - минимальная сложность, а 3 - максимамльная)
                - колоичество ответов минимум 4
                - на русском языке

                Существующие вопросы:
                {string.Join("\n", req.ExistsQuestionsText)}

                Формат:
                [
                  {{
                    ""index"": {existsQuestionsCount + 1},
                    ""text"": ""string"",
                    ""type"": ""buttons"",
                    ""complexity"": 1,
                    ""answers"": [
                      {{
                        ""index"": 1,
                        ""text"": ""string"",
                        ""isCorrect"": true
                      }}
                    ]
                  }}
                ]

                Ответ строго JSON.
                Верни МАССИВ JSON [].
                НЕ используй объект с полем ""questions"".
                НЕ добавляй текст до или после JSON.
                НЕ используй markdown.";

            // SEND QUESTIONS
            var requestBody = new
            {
                model = "deepseek/deepseek-chat",
                messages = new[]
                {
                    new {
                        role = "user",
                        content = $"{prompt}\n\nТема: {req.Topic}"
                    }
                },
                max_tokens = 1250
            };

            var json = JsonSerializer.Serialize(requestBody);

            var response = await httpClient.PostAsync(
                "/api/v1/chat/completions",
                new StringContent(json, Encoding.UTF8, "application/json")
            );

            var result = await response.Content.ReadAsStringAsync();

            if (!response.IsSuccessStatusCode)
                throw new Exception(result);

            // PASING RESPONSE
            using var doc = JsonDocument.Parse(result);

            var content = doc.RootElement
                .GetProperty("choices")[0]
                .GetProperty("message")
                .GetProperty("content")
                .GetString();

            var cleanJson = ExtractJson(content!);

            List<AiQuestionDto>? aiQuestions = null;

            var options = new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true
            };

            try
            {
                // пробуем как массив
                aiQuestions = JsonSerializer.Deserialize<List<AiQuestionDto>>(cleanJson, options);
            }
            catch
            {
                // fallback: объект с questions
                try
                {
                    var wrapper = JsonSerializer.Deserialize<QuestionsWrapper>(cleanJson, options);
                    aiQuestions = wrapper?.Questions;
                }
                catch
                {
                    Console.WriteLine("BAD JSON:");
                    Console.WriteLine(cleanJson);
                    throw;
                }
            }

            if (aiQuestions == null || !aiQuestions.Any())
                throw new Exception("Failed to parse AI questions");


            var questions = aiQuestions.Select(q => new Question
            {
                Id = Guid.NewGuid().ToString(),
                Index = q.Index,
                Text = q.Text,
                Type = q.Type,
                Complexity = q.Complexity,
                Answers = q.Answers.Select(a => new Answer
                {
                    Id = Guid.NewGuid().ToString(),
                    Index = a.Index,
                    Text = a.Text,
                    IsCorrect = a.IsCorrect
                }).ToList()
            }).ToList();

            var random = new Random();

            foreach (var question in questions)
            {
                question.Answers = question.Answers
                    .OrderBy(a => random.Next())
                    .ToList();

                for (int i = 0; i < question.Answers.Count; i++)
                {
                    question.Answers[i].Index = i + 1;
                }
            }

            questions = questions
                .Where(q => !req.ExistsQuestionsText.Contains(q.Text))
                .ToList();

            return questions;
        }

        public async Task<Quiz> GenerateQuizByThema(string topic, int quizId)
        {
            Console.WriteLine($"Topic {topic}");
            
            var prompt = $@"
                ТЫ — строгий генератор учебных тестов.

                ТВОЯ РОЛЬ:
                Ты создаёшь экзаменационные вопросы для образовательного квиза.

                ГЛАВНАЯ ЗАДАЧА:
                Сгенерировать вопросы ТОЛЬКО по теме: ""{topic}"".

                ЖЁСТКИЕ ОГРАНИЧЕНИЯ

                1. Все вопросы должны быть строго и напрямую связаны с темой ""{topic}"".
                2. Запрещено:
                   - любые вопросы вне темы
                   - общие или абстрактные вопросы
                   - смежные темы
                3. Если вопрос нельзя однозначно отнести к теме — НЕ генерируй его.

                ТРЕБОВАНИЯ К КВИЗУ

                - 4 вопроса
                - каждый вопрос имеет 4 варианта ответа
                - ровно 1 правильный ответ
                - язык: русский
                - короткие вопросы (до 80 символов)
                - index начинается с 1
                - type всегда ""buttons""
                - complexity: от 1 до 3

                ФОРМАТ ОТВЕТА (СТРОГО)

                Верни ТОЛЬКО валидный JSON.

                НЕ используй:
                - markdown
                - комментарии
                - объяснения
                - текст до или после JSON

                Формат:

                {{
                  ""userId"": 1,
                  ""title"": ""Квиз по теме {topic}"",
                  ""description"": ""Вопросы по теме {topic}"",
                  ""quantityQuestions"": 4,
                  ""questions"": [
                    {{
                      ""index"": 1,
                      ""text"": ""string"",
                      ""type"": ""buttons"",
                      ""complexity"": 1,
                      ""answers"": [
                        {{
                          ""index"": 1,
                          ""text"": ""string"",
                          ""isCorrect"": true
                        }},
                        {{
                          ""index"": 2,
                          ""text"": ""string"",
                          ""isCorrect"": false
                        }},
                        {{
                          ""index"": 3,
                          ""text"": ""string"",
                          ""isCorrect"": false
                        }},
                        {{
                          ""index"": 4,
                          ""text"": ""string"",
                          ""isCorrect"": false
                        }}
                      ]
                    }}
                  ]
                }}

                КРИТЕРИЙ КАЧЕСТВА

                Каждый вопрос должен проверять реальные знания по теме ""{topic}"".
                Не допускаются случайные или косвенные вопросы.
                ";
            
            var requestBody = new
            {
                model = "deepseek/deepseek-chat",
                messages = new[]
                {
                    new
                    {
                        role = "user",
                        content = prompt
                    }
                },
                max_tokens = 1200,
            };
            
            var json = JsonSerializer.Serialize(requestBody);

            var response = await httpClient.PostAsync(
                "/api/v1/chat/completions",
                new StringContent(json, Encoding.UTF8, "application/json")
            );

            var result = await response.Content.ReadAsStringAsync();

            if (!response.IsSuccessStatusCode)
            {
                var error = await response.Content.ReadAsStringAsync();
                throw new Exception($"OpenRouter error: {error}");
            }

            //достаём content
            using var doc = JsonDocument.Parse(result);

            var content = doc.RootElement
                .GetProperty("choices")[0]
                .GetProperty("message")
                .GetProperty("content")
                .GetString();

            if (string.IsNullOrEmpty(content))
                throw new Exception("AI returned empty response");

            //чистим JSON (на случай мусора)
            var cleanJson = ExtractJson(content);

            //парсим в DTO
            var aiQuiz = JsonSerializer.Deserialize<AiQuizDto>(cleanJson,
                new JsonSerializerOptions
                {
                    PropertyNameCaseInsensitive = true
                });

            if (aiQuiz == null)
                throw new Exception("Failed to deserialize AI quiz");

            //маппим в доменную модель
            var quiz = new Quiz
            {
                Id = quizId,
                UserId = aiQuiz.UserId,
                Title = aiQuiz.Title,
                Description = aiQuiz.Description,
                QuantityQuestions = aiQuiz.Questions.Count,
                Questions = aiQuiz.Questions.Select(q => new Question
                {
                    Id = Guid.NewGuid().ToString(),
                    Index = q.Index,
                    Text = q.Text,
                    Type = q.Type,
                    Complexity = q.Complexity,
                    Answers = q.Answers.Select(a => new Answer
                    {
                        Id = Guid.NewGuid().ToString(),
                        Index = a.Index,
                        Text = a.Text,
                        IsCorrect = a.IsCorrect
                    }).ToList()
                }).ToList()
            };

            //*
            var random = new Random();

            foreach (var question in quiz.Questions)
            {
                question.Answers = question.Answers
                    .OrderBy(a => random.Next())
                    .ToList();

                for (int i = 0; i < question.Answers.Count; i++)
                {
                    question.Answers[i].Index = i + 1;
                }
            }
            //

            return quiz;
        }

        private string ExtractJson(string input)
        {
            if (string.IsNullOrWhiteSpace(input))
                throw new Exception("Empty AI response");

            var startArr = input.IndexOf('[');
            var startObj = input.IndexOf('{');

            if (startArr != -1 && (startArr < startObj || startObj == -1))
            {
                var end = input.LastIndexOf(']');
                return input.Substring(startArr, end - startArr + 1);
            }

            if (startObj != -1)
            {
                var end = input.LastIndexOf('}');
                return input.Substring(startObj, end - startObj + 1);
            }

            throw new Exception("No JSON found in AI response");
        }
    }

    class QuestionsWrapper
    {
        public List<AiQuestionDto> Questions { get; set; } = [];
    }
}
