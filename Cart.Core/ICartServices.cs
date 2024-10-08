using Cart.DB;
namespace Cart.Core
{
    public interface ICartServices
    {
        // bool CheckProductInDb(ShoppingCart product);
        List<ShoppingCart> GetCartItems();
        List<ShoppingCart> AddProducts(ShoppingCart product);
        void RevomeProducts(int id);
        // void UpdateQuantity(ShoppingCart product);
        decimal CartValue();
        decimal DonationValue();
        void ClearCart();
    }
}