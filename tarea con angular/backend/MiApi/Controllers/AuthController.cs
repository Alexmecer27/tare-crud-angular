using Microsoft.AspNetCore.Mvc;

namespace MiApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginDto dto)
        {
            if (dto.Username == "admin" && dto.Password == "P@ssw0rd")
            {
                var cookieOptions = new CookieOptions
                {
                    HttpOnly = true,
                    Secure = true,
                    SameSite = SameSiteMode.Strict,
                    Expires = DateTimeOffset.UtcNow.AddHours(1)
                };
                Response.Cookies.Append("AuthToken", "fake-token-123", cookieOptions);
                return Ok(new { message = "Logged" });
            }
            return Unauthorized(new { message = "Credenciales inválidas" });
        }

        [HttpPost("logout")]
        public IActionResult Logout()
        {
            Response.Cookies.Delete("AuthToken");
            return Ok();
        }

        [HttpGet("check")]
        public IActionResult Check()
        {
            if (Request.Cookies.TryGetValue("AuthToken", out var _))
                return Ok(new { authenticated = true });
            return Unauthorized(new { authenticated = false });
        }
    }

    public record LoginDto(string Username, string Password);
}