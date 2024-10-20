using Cart.DB;
namespace Cart.Core
{
    public interface ICartServices
    {
        List<ShoppingCart> GetCartItems();
        List<ShoppingCart> AddProducts(int id);
        void RevomeProducts(int id);
        void ReduceQuantity(int id);
        void IncreaseQuantity(int id);
        decimal CartValue();
        decimal DonationValue();
        void ClearCart();
        int ProductsQuantity();
        int mPerksPoints();
        List<string> TireOneBadges();
        decimal SubTotal();
        decimal EstimatedTotal();

    }
}