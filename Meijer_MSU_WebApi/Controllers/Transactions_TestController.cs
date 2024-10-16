using Microsoft.AspNetCore.Mvc;
using Products.Core;
using Transactions_Test.core;
using Transactions_Test.DB;



// sends http reqeusts to web app
namespace Meijer_MSU_WebApi.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class Transactions_TestController : ControllerBase
    {
        private ITransactions_TestServices _transactions_testServices;


        public Transactions_TestController(ITransactions_TestServices transactions_testServices)
        {
            _transactions_testServices = transactions_testServices;

        }

        [HttpGet]
        public IActionResult GetTransactions() 
        {
            return Ok(_transactions_testServices.GetTransactions());
        }

        [HttpGet("{transaction_number}", Name = "GetTransaction")]
        public IActionResult GetTransaction(int transaction_number)
        {
            return Ok(_transactions_testServices.GetTransaction(transaction_number));
            
        }

        [HttpPost]
        public IActionResult CreateTransaction(Transaction_Test transaction)
        {
            var newTransaction = _transactions_testServices.CreateTransaction(transaction);
            return CreatedAtRoute("GetTransaction", new { newTransaction.Transaction_Number }, newTransaction);
        }



    }
}