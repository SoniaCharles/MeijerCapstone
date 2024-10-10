using Cart.DB;
namespace Cart.Core
{
    public interface ICartServices
    {
        // bool CheckProductInDb(ShoppingCart product);
        List<ShoppingCart> GetCartItems();
        List<ShoppingCart> AddProducts(int id);
        void RevomeProducts(int id);
        void ReduceQuantity(int id);
        decimal CartValue();
        decimal DonationValue();
        void ClearCart();
    }
}