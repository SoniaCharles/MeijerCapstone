using System.ComponentModel.DataAnnotations;


namespace Meijer_MSU_WebApi.Models
{

    public class mPerksResponse
    {
        public int ? mPerksPoints {get; set;}
        public decimal? Donation {get; set;}
        public string? Level {get; set;}
        public int? Streak {get; set;}
    }

}