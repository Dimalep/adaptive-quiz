using application.DTOs.auth;
using application.interfaces;
using domain.models;
using infrastructure;
using Microsoft.EntityFrameworkCore;
using MailKit.Security;
using MimeKit;
using MailKit.Net.Smtp;


namespace application.services
{
    public class EmailService : IEmailService
    {
        private readonly DatabaseContext _db;

        public EmailService(DatabaseContext db)
        {
            _db = db;
        }

        // Save email confirm code in db
        public async Task SaveEmailCode(EmailCode emailCode)
        {
            if (emailCode == null)
                throw new Exception("Error save emailCode. The emailCode cannot by null");

            await _db.EmailCodes.AddAsync(emailCode);
            await _db.SaveChangesAsync();
        }

        // Confirmation email
        public async Task<AuthByEmailResponse> Confirmation(AuthByEmailResquest req)
        {
            var emailCode = await _db.EmailCodes.OrderByDescending(ec => ec.Id).FirstOrDefaultAsync(ec => ec.Email == req.Email);

            if(emailCode == null)
            {
                throw new Exception("Error confirm email. Not found emailCode entity");
            }

            Console.WriteLine($"from db - {emailCode.Code} | user - {req.Code}");

            if(emailCode.Code != req.Code)
            {
                throw new Exception("Error confirm email. Confirm code is invalid");
            }

            emailCode.IsUsed = true;
            await _db.SaveChangesAsync();

            return new AuthByEmailResponse 
            {
                Email = req.Email,
                AnonUserId = req.AnonUserId
            };
        }
        
        public async Task SendAsync(string to)
        {
            var code = new Random().Next(100000, 999999).ToString();

            // письмо
            var message = new MimeMessage();

            message.From.Add(new MailboxAddress("ATS", "dlepeskin7@gmail.com"));
            message.To.Add(MailboxAddress.Parse(to));
            message.Subject = "Код подтверждения";

            message.Body = new TextPart("plain")
            {
                Text = $"Ваш код подтверждения: {code}"
            };

            // сохраняем код в БД ПЕРЕД отправкой
            await SaveEmailCode(new EmailCode
            {
                Email = to,
                Code = code,
                IsUsed = false
            });

            try
            {
                using var client = new SmtpClient();

                await client.ConnectAsync(
                    "smtp.gmail.com",
                    587,
                    SecureSocketOptions.StartTls
                );

                await client.AuthenticateAsync(
                    "dlepeskin7@gmail.com",
                    "urqs pbfw zwft jwrn"
                );

                await client.SendAsync(message);

                await client.DisconnectAsync(true);
            }
            catch (Exception ex)
            {
                Console.WriteLine("EMAIL SEND ERROR:");
                Console.WriteLine(ex.ToString());

                throw new Exception("Failed to send email code", ex);
            }
        }
    }
}
