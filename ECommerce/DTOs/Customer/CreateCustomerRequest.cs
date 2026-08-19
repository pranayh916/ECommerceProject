using System.ComponentModel.DataAnnotations;

namespace ECommerce.DTOs.Customer
{
    public class CreateCustomerRequest
    {
        [Required]
        [StringLength(100)]
        public string FullName { get; set; } = string.Empty;

        [Required]
        [Phone]
        public string Phone { get; set; } = string.Empty;

        [StringLength(250)]
        public string Address { get; set; } = string.Empty;

        [Required]
        public int UserId { get; set; }
    }
}