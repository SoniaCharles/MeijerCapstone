using System;
using System.ComponentModel.DataAnnotations;

namespace Stores.DB
{
    public class Store
    {
        [Key]
        public byte StoreID { get; set; } 

        [Required]
        [StringLength(50)]
        public string Street_Name { get; set; } 

        [Required]
        [StringLength(50)]
        public string City { get; set; } 

        [Required]
        [StringLength(50)]
        public string State { get; set; } 

        [Required]
        public int Zip_Code { get; set; } 

        [Required]
        [StringLength(50)]
        public string Phone { get; set; } 

        [Range(-90, 90)]
        public double Latitude { get; set; } 

        [Range(-180, 180)]
        public double Longitude { get; set; }
    }
}
