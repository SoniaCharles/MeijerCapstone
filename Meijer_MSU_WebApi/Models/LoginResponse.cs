using System.ComponentModel.DataAnnotations;

namespace Meijer_MSU_WebApi.Models
{
    public class LoginResponse
    {
        public short CustomerID {get; set;} // user's id
        public string FirstName { get; set; } // User's first name
        public StoreInfo NearestStore { get; set; } // Nearest store information
    }

    public class StoreInfo
    {
        public string Store_Address { get; set; }
        public string CITY { get; set; }
        public string STATE { get; set; }
        public int ZIPCODE { get; set; }
    }
}
