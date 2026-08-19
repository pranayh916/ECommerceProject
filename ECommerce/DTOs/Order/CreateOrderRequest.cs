using System.ComponentModel.DataAnnotations;

namespace ECommerce.DTOs.Order
{
    public class CreateOrderRequest
    {
        [Required]
        public int CustomerId { get; set; }

        [Required]
        [StringLength(250)]
        public string ShippingAddress { get; set; } = string.Empty;

        [Required]
        [MinLength(1)]
        public List<CreateOrderItemRequest> OrderItems { get; set; }
            = new List<CreateOrderItemRequest>();
    }

    public class CreateOrderItemRequest
    {
        [Required]
        public int ProductId { get; set; }

        [Range(1, int.MaxValue)]
        public int Quantity { get; set; }
    }
}