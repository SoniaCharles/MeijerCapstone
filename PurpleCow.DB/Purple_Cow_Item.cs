using System.ComponentModel.DataAnnotations;

namespace PurpleCow.DB
{
    public class Purple_Cow_Item
    {
        [Key]
        public int Id { get; set; }

        public int Product_Index { get; set; }
        public string Brand { get; set; }
        public string Description { get; set; }
        public int UPC { get; set; }
        public double Retail_Price { get; set; }
        public string Product_Description { get; set; }

        public string Image_URL { get; set; }
        public string Product_Category {  get; set; }

    }
}
