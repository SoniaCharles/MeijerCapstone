using System.ComponentModel.DataAnnotations;

namespace Products.DB
{
    public class Product
    {
        [Key]
        public int Id { get; set; }

        public string Brand { get; set; }
        public string Item_Name { get; set; }
        public int UPC { get; set; }
        public double Retail_Price { get; set; }
        public string Description { get; set; }
        public string Img_URL { get; set; }
    }
}
