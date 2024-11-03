using Cart.DB;
namespace Cart.Core
{
    public interface ICartServices
    {

        List<ShoppingCart> GetCartItems(int userID);
        List<ShoppingCart> AddProducts(int id, int userID);
        List<ShoppingCart> RevomeProducts(int id, int userID);
        List<ShoppingCart> ReduceQuantity(int id, int userID);
        List<ShoppingCart> IncreaseQuantity(int id, int userID);

        decimal CartValue(int userID);
        decimal DonationValue(int userID);
        void ClearCart(int userID);
        int ProductsQuantity(int userID);
        int mPerksPoints(int userID);

        List<string> TireOneBadges(int userID);
        List<string> TireTwoBadges(int userID);
        List<string> TireThreeBadges(int userID);
        List<string> TireFourBadges(int userID);


        void StoreBadge(int userID, List<string> badges);
        decimal SubTotal(int userID);
        decimal EstimatedTotal(int userID);

        
       

    }
}