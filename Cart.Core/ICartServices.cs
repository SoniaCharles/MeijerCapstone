using Cart.DB;
namespace Cart.Core
{
    public interface ICartServices
    {
        List<ShoppingCart> GetCartItems(int userID);
        List<ShoppingCart> AddProducts(int id, int userID);
        void RevomeProducts(int id, int userID);
        void ReduceQuantity(int id, int userID);
        void IncreaseQuantity(int id, int userID);
        decimal CartValue(int userID);
        decimal DonationValue(int userID);
        void ClearCart(int userID);
        int ProductsQuantity(int userID);
        int mPerksPoints(int userID);
        List<string> TireOneBadges(int userID);
        decimal SubTotal(int userID);
        decimal EstimatedTotal(int userID);

    }
}