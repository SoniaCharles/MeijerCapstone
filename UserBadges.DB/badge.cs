using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace UserBadges.DB
{
    public class badge
    {
        [Key]
        public int BadgeIndex {get; set;}
        
        public string Badges {get; set;}
        public byte userID {get; set;}
        public int Teir {get; set;}

    }
}