using application;
using application.DTOs.jwt;
using infrastructure;
using Microsoft.EntityFrameworkCore;
using presentation.extensions;
using presentation.middleware.exception;
using DotNetEnv;

Env.Load();

var builder = WebApplication.CreateBuilder(args);

builder.Configuration.AddEnvironmentVariables();

// CORS
builder.Services.AddFrontendCors();

// JWT
var jwtKey = builder.Configuration["Jwt:Key"];

if(string.IsNullOrWhiteSpace(jwtKey)){
    throw new Exception("Jwt key cannot by null or empty");
}

builder.Services.AddJwtAuth(jwtKey);

// Options
builder.Services.Configure<JwtOptionsDTO>(builder.Configuration.GetSection("Jwt"));

// App services
builder.Services.AddAppServices(builder.Configuration.GetConnectionString("DefaultConnection"));

// Controllers
builder.Services.AddControllers();

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Build
var app = builder.Build();

app.UseCors("AllowFrontend");

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// Middleware
app.UseMiddleware<ExceptionHandlingMiddleware>();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
app.MapGet("/api/health", () => Results.Ok("OK"));

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<DatabaseContext>();
    db.Database.Migrate();
}

app.Run();