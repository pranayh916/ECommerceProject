namespace ECommerce.DTOs.Customer
{
    public class CustomerResponse
    {
        public int Id { get; set; }

        public string FullName { get; set; } = string.Empty;

        public string Phone { get; set; } = string.Empty;

        public string Address { get; set; } = string.Empty;

        public int UserId { get; set; }
    }
}