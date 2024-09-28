using Products.DB;


namespace Products.Core
{
    public interface IProductsServices
    {
        List<Product> GetProducts();
        Product GetProduct(int id);
        Product CreateProduct(Product product);
        void DeleteProduct(Product product);
        Product EditProduct(Product product);

       
    }
}
