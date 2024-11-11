using Cart.DB;
namespace Cart.Core
{
    public interface ICartServices
    {
        // Features of the cart.
        List<ShoppingCart> GetCartItems(int userID);
        List<ShoppingCart> AddProducts(int id, int userID);
        List<ShoppingCart> RevomeProducts(int id, int userID);
        List<ShoppingCart> ReduceQuantity(int id, int userID);
        List<ShoppingCart> IncreaseQuantity(int id, int userID);
        decimal CartValue(int userID);
        void ClearCart(int userID);
        int ProductsQuantity(int userID);
        decimal DonationValue(int userID);
        int mPerksPoints(int userID);
        decimal SubTotal(int userID);
        decimal EstimatedTotal(int userID);

        // Badge Algorithms. 
        List<string> TireOneBadges(int userID);
        List<string> TireTwoBadges(int userID);
        List<string> TireThreeBadges(int userID);

        // Function to save the badges into the database.
        void StoreBadge(int userID, List<string> badges);
    }
}
