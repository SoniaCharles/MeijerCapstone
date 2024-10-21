using System;
using System.ComponentModel.DataAnnotations;

namespace Customers.DB
{
    public class Customer // Changed from Customers to Customer
    {
        [Key]
        public short CustomerID { get; set; } // Unique identifier for the Customer

        [Required] // Ensures this field is required
        [StringLength(100)] // Sets a maximum length for the First Name
        public string FirstName { get; set; } // Customer's first name

        [Required] // Ensures this field is required
        [StringLength(100)] // Sets a maximum length for the Last Name
        public string LastName { get; set; } // Customer's last name

        [Required] // Ensures this field is required
        [EmailAddress] // Validates that this field is a valid email address
        public string Email { get; set; } // Customer's email

        [Required] // Ensures this field is required
        public string Password { get; set; } // Hashed password for security

        [Required] // Ensures this field is required
        public DateTime Birthdate { get; set; } // Customer's date of birth

        [Required] // Ensures this field is required
        [StringLength(15)] // Optional: Set a maximum length for the phone number
        public long Phone1 { get; set; } // Customer's phone number
    }
}
