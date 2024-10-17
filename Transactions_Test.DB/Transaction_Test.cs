using System.ComponentModel.DataAnnotations;

namespace Transactions_Test.DB
{
    public class Transaction_Test
    {
        [Key]
        public int Id { get; set;}
        public string? Products_Purchased { get; set; }
        public string? Brands_Purchased { get; set; }
        public string? Date_Time { get; set;}
        public int Customer_ID { get; set;}
        public string? Coupons_Used { get; set; }
        public double Discount { get; set; }
        public double Amount_Donated { get; set; }
        public double Total {  get; set; }


    }
}
