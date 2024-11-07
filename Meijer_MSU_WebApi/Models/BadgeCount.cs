 using System.ComponentModel.DataAnnotations;

namespace Meijer_MSU_WebApi.Models
{
    public class BadgeCount
    {
        public List<string> Badges_Earned {get; set;}
        public int Pc_count {get; set;}
        public int Fd_count {get; set;}
        public int Fs_count {get; set;}
        public int Tg_count {get; set;}
    }

}