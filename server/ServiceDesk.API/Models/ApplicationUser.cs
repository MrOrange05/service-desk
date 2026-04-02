using Microsoft.AspNetCore.Identity;

namespace ServiceDesk.API.Models;

/// <summary>
/// Пользователь приложения. Расширяет стандартный IdentityUser.
/// Добавляет поле DisplayName для отображаемого имени.
/// </summary>
public class ApplicationUser : IdentityUser
{
    /// <summary>
    /// Отображаемое имя пользователя (в шапке, профиле и т.д.)
    /// </summary>
    public string DisplayName { get; set; } = string.Empty;
}