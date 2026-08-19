namespace ECommerce.DTOs.Cart
{
    public class CartResponse
    {
        public int Id { get; set; }

        public int CustomerId { get; set; }

        public List<CartItemResponse> Items { get; set; }
            = new List<CartItemResponse>();

        public decimal TotalAmount =>
            Items.Sum(item => item.TotalPrice);
    }

    public class CartItemResponse
    {
        public int Id { get; set; }

        public int ProductId { get; set; }

        public string ProductName { get; set; } = string.Empty;

        public decimal UnitPrice { get; set; }

        public int Quantity { get; set; }

        public decimal TotalPrice { get; set; }
    }
}