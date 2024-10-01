using System.ComponentModel.DataAnnotations;

namespace Brands.DB
{
    public class Brand
    {
        [Key]
        public int BrandId { get; set; }

        public string BrandName { get; set; }

    }
}
