using System.ComponentModel.DataAnnotations;

namespace Products.DB
{
    public class Product
    {
        [Key]
        public int Product_Index { get; set; }

        public string? Brand { get; set; }
        public string? Item { get; set; }
        public long UPC { get; set; }
        public decimal Retail_Price { get; set; }
        public string? Description { get; set; }
        public string? Img_URL { get; set; }

        public string? Product_Category { get; set; }
        public byte BrandID { get; set; }
    }
}
