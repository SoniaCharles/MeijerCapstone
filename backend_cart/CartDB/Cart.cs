using System.ComponentModel.DataAnnotations;

namespace backend_cart.CartDB
{
    public class Cart
    {
        public int ProductIndex {get; set;}
        public string Brand {get; set;} = string.Empty;
        public string ProductName {get; set;} = string.Empty;
        public decimal RetailPrice {get; set;}
        public int BrandID {get; set;}
        public int ProductQuantity {get; set;}

    }
}