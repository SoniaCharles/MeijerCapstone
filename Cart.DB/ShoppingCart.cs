using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Cart.DB
{
    public class ShoppingCart
    {
        public byte CustomerID {get; set;}
        public int ProductIndex {get; set;}
        public int BrandID {get; set;}
        public string Brand {get; set;}
        public string ProductName {get; set;}
        public decimal RetailPrice {get; set;}
        public int? ProductQuantity {get; set;} = 1;
        public string Image_URL {get; set;}
        public string? ProductCategory {get; set;}

    }
}