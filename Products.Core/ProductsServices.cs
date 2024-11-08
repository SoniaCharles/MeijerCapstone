 using System.Linq;
using System.Collections.Generic;
using System;
using Microsoft.EntityFrameworkCore; 
using System.Linq.Expressions;
using Products.DB;
using FuzzySharp;


namespace Products.Core
{
    public class ProductsServices : IProductsServices
    {
        private ProductDbContext _context;
        public ProductsServices(ProductDbContext context) 
        {
            _context = context;
        }

        public Product CreateProduct(Product product)
        {
            _context.Add(product);
            _context.SaveChanges();

            return product;
        }

        public void DeleteProduct(Product product)
        {
            _context.Products.Remove(product);
            _context.SaveChanges();
        }

        public Product EditProduct(Product product)
        {
            var dbProduct = _context.Products.First(e => e.Product_Index == product.Product_Index);
            
            dbProduct.Brand = product.Brand;
            dbProduct.Item = product.Item;
            dbProduct.UPC = product.UPC;
            dbProduct.Retail_Price = product.Retail_Price;
            dbProduct.Description = product.Description;
            dbProduct.Img_URL = product.Img_URL;

            _context.SaveChanges();

            return dbProduct;
        }

       

        public Product GetProduct(int id)
        {
            return _context.Products.First(e => e.Product_Index == id);
        }

       

        public List<Product> GetProducts(string? brand, string? category, string? sort)
        {
            Expression<Func<Product, object>> orderBy = b => b.Product_Index;

            Expression<Func<Product, bool>> sqlWhereCategory = b => b.Product_Category == category;
            
            Expression<Func<Product, bool>> sqlWhereBrand = b => b.Brand == brand;
            
            var products = _context.Products.Where(b => b.Brand == "robby").ToList();

            if (sort == "alpha" || sort == "z_a"){
                orderBy = b => b.Item;
            } else if (sort == "pricel_h" || sort == "priceh_l"){
                orderBy = b => b.Retail_Price;
            } 

            if (category is null){
                sqlWhereCategory = b => true;
            }
            if (brand is null){
                sqlWhereBrand = b => true;
            }


            
            

            if (sort == "alpha" || sort == "pricel_h" || sort == "normal"){

            
                products = _context.Products
                                                
                                .Where(sqlWhereBrand)
                                .Where(sqlWhereCategory)                       
                                .Select(b => new Product
                                {
                                    Product_Index = Convert.ToInt32(b.Product_Index),
                                    //Brand = b.Brand,
                                    Item = b.Item,
                                    //UPC = Convert.ToInt64(b.UPC),
                                    Retail_Price = b.Retail_Price,
                                    //Description = b.Description,
                                    Img_URL = b.Img_URL,
                                    //Product_Category = b.Product_Category,
                                    //BrandID = Convert.ToInt32(b.BrandID),
                                }).OrderBy(orderBy).Take(40).ToList();
            }
            if (sort == "z_a" || sort == "priceh_l"){
                
                products = _context.Products                 
                            .Where(sqlWhereBrand)
                            .Where(sqlWhereCategory)                       
                            .Select(b => new Product
                            {
                                Product_Index = Convert.ToInt32(b.Product_Index),
                                //Brand = b.Brand,
                                Item = b.Item,
                                //UPC = Convert.ToInt64(b.UPC),
                                Retail_Price = b.Retail_Price,
                                //Description = b.Description,
                                Img_URL = b.Img_URL,
                                //Product_Category = b.Product_Category,
                                //BrandID = Convert.ToInt32(b.BrandID),
                            }).OrderByDescending(orderBy).Take(40).ToList(); 

            }                    
                           

            
            return products;                
        }

        public List<Product> GetProducts(string brand, string sort)
        {
            throw new NotImplementedException();
        }

        public Dictionary<string, string> GetProductsImgURL(List<string> products)
        {
            var productImageUrls = new Dictionary<string, string>();

            foreach (var product in products)
            {
                // Retrieve the first matching Img_URL for the current product or use an empty string if not found
                var imageUrl = _context.Products
                    .Where(p => p.Item == product)
                    .Select(p => p.Img_URL ?? string.Empty)
                    .FirstOrDefault();

                // Add the product and its image URL to the dictionary
                productImageUrls[product] = imageUrl;
            }

            return productImageUrls;
        }

        



public List<Product> SearchProducts(string searchTerm, string sort)
{
    Expression<Func<Product, object>> orderBy = b => b.Product_Index;
    if (sort == "alpha" || sort == "z_a") orderBy = b => b.Item;
    else if (sort == "pricel_h" || sort == "priceh_l") orderBy = b => b.Retail_Price;

    var allProducts = _context.Products.ToList();
    Console.WriteLine($"Total Products Retrieved: {allProducts.Count}");

    var matchedProducts = new List<Product>();

    foreach (var product in allProducts)
    {
        var score = Fuzz.PartialRatio(product.Item?.ToLower() ?? string.Empty, searchTerm?.ToLower() ?? string.Empty);

        Console.WriteLine($"Item: {product.Item}, Score: {score}");
        if (score > 70) // Adjust threshold
        {
            matchedProducts.Add(product);
        }
    }

    Console.WriteLine($"Matched Products Count: {matchedProducts.Count}");

    matchedProducts = sort switch
    {
        "alpha" or "pricel_h" or "normal" => matchedProducts.OrderBy(orderBy.Compile()).Take(40).ToList(),
        "z_a" or "priceh_l" => matchedProducts.OrderByDescending(orderBy.Compile()).Take(40).ToList(),
        _ => matchedProducts
    };

    return matchedProducts;
}





    }

    
}


