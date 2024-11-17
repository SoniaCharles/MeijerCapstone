using System;
using System.ComponentModel.DataAnnotations;

namespace Customers.DB
{
    public class Customer
    {
        [Key]
      
        public byte CustomerID { get; set; } 

        [Required]
        [StringLength(100)]
        public string FirstName { get; set; } 

        [Required]
        [StringLength(100)]
        public string LastName { get; set; } 

        [Required]
        [EmailAddress]
        public string Email { get; set; } 

        [Required]
        [StringLength(128)] //Adjusted for hashing algorithm
        public string Password { get; set; } 

        [Required]
        public DateTime Birthdate { get; set; } 

        [Required]
        [StringLength(15)]
        public long Phone1 { get; set; } 

        [StringLength(50)] 
        public string Street_Name { get; set; } 

        [StringLength(50)]
        public string City { get; set; } 

        public int Zip_Code { get; set; } 

        [StringLength(50)]
        public string? State { get; set; } 

        [Range(-90, 90)]
        public double Latitude { get; set; } 

        [Range(-180, 180)]
        public double Longitude { get; set; }

        // New properties for password reset functionality
        public string? ResetPasswordToken { get; set; } // Token for password reset
        public DateTime? ResetPasswordTokenExpiration { get; set; } // Token expiration time

    }
}
