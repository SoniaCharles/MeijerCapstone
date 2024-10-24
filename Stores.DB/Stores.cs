using System;
using System.ComponentModel.DataAnnotations;

namespace Stores.DB
{
    public class Store
    {
        public short StoreId { get; set; } 
        public string Store_Address { get; set; }
        public string CITY { get; set; }
        public string STATE { get; set; }
        public int ZIPCODE { get; set; }
        public string PHONE { get; set; }
    }
}
