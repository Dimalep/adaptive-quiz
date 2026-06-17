using database;
using Microsoft.Extensions.DependencyInjection;
using services.Cache;
using services.interfaces;
using services.services;

namespace services;

public static class ServicesCollectionExtention
{
    public static IServiceCollection AddServices(this IServiceCollection services, string? connectionString, string quizServiceApi)
    {
        services.AddDatabaseContext(connectionString);

        services.AddScoped<IGameService, GameService>();
        services.AddScoped<IPlayerService, PlayerService>();
        services.AddScoped<IProgressService, ProgressService>();
        services.AddSingleton<Mapper>();

        services.AddHttpClient<QuizCacheService>(client =>
        {
            client.BaseAddress = new Uri(quizServiceApi);
        });

        return services;
    }
}
