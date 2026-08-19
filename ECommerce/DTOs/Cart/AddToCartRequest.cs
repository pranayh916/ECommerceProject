using System.ComponentModel.DataAnnotations;

namespace ECommerce.DTOs.Cart
{
    public class AddToCartRequest
    {
        [Required]
        public int CustomerId { get; set; }

        [Required]
        public int ProductId { get; set; }

        [Range(1, int.MaxValue)]
        public int Quantity { get; set; }
    }
}