using Products.DB;


namespace Products.Core
{
    public interface IProductsServices
    {
        List<Product> GetProducts(string? brand, string? category, string? sort);
        List<Product> GetProducts(string brand, string sort);

        Dictionary<string, string> GetProductsImgURL(List<string> products);
        List<Product> SearchProducts(string searchTerm, string sort);
        Product GetProduct(int id);
        Product CreateProduct(Product product);
        void DeleteProduct(Product product);
        Product EditProduct(Product product);

       
    }
}
