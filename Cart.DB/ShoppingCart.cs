using System.ComponentModel.DataAnnotations;

namespace Cart.DB
{
    public class ShoppingCart
    {
        [Key]
        public int BrandID {get; set;}

        public int ProductIndex {get; set;}
        public int CustomerID {get; set;}
        public string Brand {get; set;}
        public string ProductName {get; set;}
        public decimal RetailPrice {get; set;}
        public int ProductQuantity {get; set;} = 1;
        public string Image_URL {get; set;}

    }
}