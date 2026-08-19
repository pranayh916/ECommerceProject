using System.ComponentModel.DataAnnotations;

namespace ECommerce.DTOs.User
{
    public class UpdateUserRequest
    {
        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        [StringLength(150)]
        public string Email { get; set; } = string.Empty;

        [StringLength(50)]
        public string Role { get; set; } = "Customer";

        public bool IsActive { get; set; }
    }
}