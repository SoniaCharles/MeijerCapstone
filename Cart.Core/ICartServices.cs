using Cart.DB;
namespace Cart.Core
{
    public interface ICartServices
    {
        List<CartProduct> GetCartItems();
        void AddProducts(CartProduct product);
        void RevomeProducts(int id);
        decimal CartValue();
        decimal DonationValue();
        void ClearCart();
    }
}