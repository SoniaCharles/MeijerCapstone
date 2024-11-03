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
        public string Street_Name { get; set; }
        public string City { get; set; }
        public string State { get; set; }
        public int Zip_Code { get; set; }
    }
}
