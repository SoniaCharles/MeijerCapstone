using backend_cart.CartDB;

namespace backend_cart.CartCore
{
    public interface ICartService
    {
        List<Cart> GetCartItems();
        void AddProducts(Cart product);
        void RevomeProducts(int id);
        decimal CartValue();
        decimal DonationValue();
        void ClearCart();
    

    }
}