using Products.DB;


namespace Products.Core
{
    public interface IProductsServices
    {
        List<Product> GetProducts(string brand, string category);
        Product GetProduct(int id);
        Product CreateProduct(Product product);
        void DeleteProduct(Product product);
        Product EditProduct(Product product);

       
    }
}
