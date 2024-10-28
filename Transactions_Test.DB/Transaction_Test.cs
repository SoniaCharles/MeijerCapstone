using System.ComponentModel.DataAnnotations;

namespace Transactions_Test.DB
{
    public class Transaction_Test
    {
        [Key]
        public int TransactionId { get; set;}
        public int? CustomerId { get; set; }
        public string? Brands_Purchased { get; set; }
        public string? Date_Time { get; set;}
        public string? Coupons { get; set; }
        public decimal? Discount { get; set; }
        public int? mPerks_points { get; set; }
        public decimal? Donation { get; set; }
        public decimal? Total {  get; set; }
        public string? Products_Purchased { get; set; }
        public string? Product_Prices{ get; set; }

        


    }
}
