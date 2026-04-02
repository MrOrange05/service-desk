using Microsoft.AspNetCore.Identity;
using ServiceDesk.API.Models;

namespace ServiceDesk.API.Data;

/// <summary>
/// Класс для инициализации базы данных тестовыми данными.
/// Вызывается только в режиме разработки.
/// </summary>
public static class DbInitializer
{
    /// <summary>
    /// Создает роли Student, Operator, Admin, если их нет.
    /// </summary>
    public static async Task SeedRolesAsync(IServiceProvider serviceProvider)
    {
        var roleManager = serviceProvider.GetRequiredService<RoleManager<IdentityRole>>();
        
        string[] roleNames = { "Student", "Operator", "Admin" };
        
        foreach (var roleName in roleNames)
        {
            if (!await roleManager.RoleExistsAsync(roleName))
            {
                await roleManager.CreateAsync(new IdentityRole(roleName));
            }
        }
    }
    
    /// <summary>
    /// Создает тестовых пользователей, если их нет.
    /// </summary>
    public static async Task SeedUsersAsync(IServiceProvider serviceProvider)
    {
        var userManager = serviceProvider.GetRequiredService<UserManager<ApplicationUser>>();
        
        var users = new[]
        {
            new { Email = "admin@demo.com", Password = "Admin123!", DisplayName = "Admin", Role = "Admin" },
            new { Email = "operator1@demo.com", Password = "Operator123!", DisplayName = "Operator One", Role = "Operator" },
            new { Email = "operator2@demo.com", Password = "Operator123!", DisplayName = "Operator Two", Role = "Operator" },
            new { Email = "student1@demo.com", Password = "Student123!", DisplayName = "Student One", Role = "Student" },
            new { Email = "student2@demo.com", Password = "Student123!", DisplayName = "Student Two", Role = "Student" },
            new { Email = "student3@demo.com", Password = "Student123!", DisplayName = "Student Three", Role = "Student" }
        };
        
        foreach (var userData in users)
        {
            var user = await userManager.FindByEmailAsync(userData.Email);
            if (user == null)
            {
                user = new ApplicationUser
                {
                    UserName = userData.Email,
                    Email = userData.Email,
                    DisplayName = userData.DisplayName
                };
                
                var result = await userManager.CreateAsync(user, userData.Password);
                
                if (result.Succeeded)
                {
                    await userManager.AddToRoleAsync(user, userData.Role);
                }
            }
        }
    }
}