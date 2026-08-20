using ECommerce.Models;
using ECommerce.Repository;

namespace ECommerce.Services
{
    public class ShippingService
    {
        private readonly IShippingRepository _shippingRepository;
        private readonly IOrderRepository _orderRepository;

        public ShippingService(
            IShippingRepository shippingRepository,
            IOrderRepository orderRepository)
        {
            _shippingRepository = shippingRepository;
            _orderRepository = orderRepository;
        }

        // ==========================================
        // GET ALL SHIPPING
        // ==========================================
        public async Task<IEnumerable<Shipping>> GetAllAsync()
        {
            return await _shippingRepository.GetAllAsync();
        }

        // ==========================================
        // GET SHIPPING BY ID
        // ==========================================
        public async Task<Shipping?> GetByIdAsync(int id)
        {
            return await _shippingRepository.GetByIdAsync(id);
        }

        // ==========================================
        // GET SHIPPING BY ORDER ID
        // ==========================================
        public async Task<Shipping?> GetByOrderIdAsync(
            int orderId)
        {
            return await _shippingRepository
                .GetByOrderIdAsync(orderId);
        }

        // ==========================================
        // CREATE SHIPPING
        // ==========================================
        public async Task<Shipping> CreateAsync(
            Shipping shipping)
        {
            if (shipping.OrderId <= 0)
            {
                throw new Exception(
                    "OrderId is required.");
            }

            if (string.IsNullOrWhiteSpace(
                shipping.CourierName))
            {
                throw new Exception(
                    "Courier name is required.");
            }

            // Check order exists
            var order =
                await _orderRepository
                    .GetByIdAsync(
                        shipping.OrderId);

            if (order == null)
            {
                throw new Exception(
                    "Order not found.");
            }

            // Check shipping already exists
            var existing =
                await _shippingRepository
                    .GetByOrderIdAsync(
                        shipping.OrderId);

            if (existing != null)
            {
                throw new Exception(
                    "Shipping already exists for this order.");
            }

            shipping.Status = "Pending";

            var createdShipping =
                await _shippingRepository
                    .AddAsync(shipping);

            // Order remains Pending
            order.Status = "Pending";

            await _orderRepository
                .UpdateAsync(order);

            return createdShipping;
        }

        // ==========================================
        // UPDATE SHIPPING STATUS
        // ==========================================
        public async Task<Shipping?> UpdateAsync(
            int id,
            Shipping shipping)
        {
            var existingShipping =
                await _shippingRepository
                    .GetByIdAsync(id);

            if (existingShipping == null)
            {
                return null;
            }

            var order =
                await _orderRepository
                    .GetByIdAsync(
                        existingShipping.OrderId);

            if (order == null)
            {
                throw new Exception(
                    "Related order not found.");
            }

            existingShipping.CourierName =
                shipping.CourierName;

            existingShipping.TrackingNumber =
                shipping.TrackingNumber;

            existingShipping.Status =
                shipping.Status;

            // ======================================
            // SHIPPED
            // ======================================
            if (shipping.Status.Equals(
                "Shipped",
                StringComparison.OrdinalIgnoreCase))
            {
                if (!existingShipping.ShippedDate.HasValue)
                {
                    existingShipping.ShippedDate =
                        DateTime.UtcNow;
                }

                existingShipping.DeliveredDate =
                    null;

                order.Status = "Shipped";
            }

            // ======================================
            // DELIVERED
            // ======================================
            else if (shipping.Status.Equals(
                "Delivered",
                StringComparison.OrdinalIgnoreCase))
            {
                if (!existingShipping.ShippedDate.HasValue)
                {
                    existingShipping.ShippedDate =
                        DateTime.UtcNow;
                }

                if (!existingShipping.DeliveredDate.HasValue)
                {
                    existingShipping.DeliveredDate =
                        DateTime.UtcNow;
                }

                order.Status = "Delivered";
            }

            // ======================================
            // PENDING
            // ======================================
            else
            {
                existingShipping.Status = "Pending";

                existingShipping.ShippedDate =
                    null;

                existingShipping.DeliveredDate =
                    null;

                order.Status = "Pending";
            }

            await _shippingRepository
                .UpdateAsync(existingShipping);

            await _orderRepository
                .UpdateAsync(order);

            return existingShipping;
        }

        // ==========================================
        // DELETE SHIPPING
        // ==========================================
        public async Task<bool> DeleteAsync(int id)
        {
            return await _shippingRepository
                .DeleteAsync(id);
        }
    }
}