using Brands.DB;

namespace Brands.Core
{
    public class BrandsServices : IBrandsServices
    {
        private BrandDbContext _context;
        // db context we can interact with
        public BrandsServices(BrandDbContext context) 
        {
            _context = context;
        }

        // GetBrand queries dictionary by index
        // i think this function can be written in less lines and with better runtime
        public Brand GetBrand(int id)
        {
            var brands = _context.Brands
                .Select(b => new Brand
                {
                    // converts tinyint to int
                    BrandId = Convert.ToInt32(b.BrandId),
                    BrandName = b.BrandName

                })
                .ToList();
            foreach (var brand in brands)
            {
                if (brand.BrandId == id)
                {
                    return brand;
                }

            }
            return new Brand();
        }

        public List<Brand> GetBrands()
        {
            // .select projects each element of a sequence into a new form
            return _context.Brands
                .Select(b => new Brand
                {
                    // convert tinyint to int
                    BrandId = Convert.ToInt32(b.BrandId),
                    BrandName = b.BrandName
                    
                })
                .ToList();
        }
    }
}
