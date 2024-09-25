using Brands.DB;

namespace Brands.Core
{
    // interface used to declare functions we use to interact with our db
    public interface IBrandsServices
    {
        List<Brand> GetBrands();
        Brand GetBrand(int id);
    }
}
