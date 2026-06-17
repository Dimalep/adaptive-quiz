using database;
using Microsoft.Extensions.DependencyInjection;
using services.interfaces;
using services.services;
using System.Net.Http.Headers;

namespace services;

public static class ServicesCollectionExtentions
{
    public static IServiceCollection AddServices(this IServiceCollection services, string? connectionString, string? aiToken)
    {
        services.AddQuizCreationDbContext(connectionString);

        services.AddScoped<IQuizService, QuizService>();
        services.AddHttpClient<IQuizGeneratorService, QuizGeneratorService>(client =>
        {
            client.BaseAddress = new Uri("https://openrouter.ai");

            client.DefaultRequestHeaders.Add("HTTP-Referer", "http://localhost");
            client.DefaultRequestHeaders.Add("X-Title", "QuizApp");

            client.DefaultRequestHeaders.Authorization =
                new AuthenticationHeaderValue("Bearer", aiToken);
        }).ConfigureHttpClient(client =>
        {
            client.Timeout = TimeSpan.FromMinutes(5);
        });

        return services;
    }
}
