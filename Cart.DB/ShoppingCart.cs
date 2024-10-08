using System.ComponentModel.DataAnnotations;

namespace Cart.DB
{
    public class ShoppingCart
    {
        public int ProductIndex {get; set;}
        public string Brand {get; set;}
        public string ProductName {get; set;}
        public decimal RetailPrice {get; set;}
        public int BrandID {get; set;}
        public int ProductQuantity {get; set;}

    }
}