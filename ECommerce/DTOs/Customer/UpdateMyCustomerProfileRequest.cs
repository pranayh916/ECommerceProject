namespace ECommerce.DTOs.Customer
{
    public class UpdateMyCustomerProfileRequest
    {
        public string FullName { get; set; } = string.Empty;

        public string Phone { get; set; } = string.Empty;

        public string Address { get; set; } = string.Empty;
    }
}