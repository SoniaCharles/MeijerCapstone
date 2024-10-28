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

        [HttpGet("transactions/count")]
        public IActionResult GetNumberOfTransactions() 
        {
            return Ok(_transactions_testServices.GetNumberOfTransactions());
        }

        [HttpGet("{id}", Name = "GetTransaction")]
        public IActionResult GetTransaction(int id)
        {
            return Ok(_transactions_testServices.GetTransaction(id));
        }

        [HttpGet("transactions/{customerId}", Name = "GetCustomersTransactions")]
        public IActionResult GetCustomersTransactions(int customerId)
        {
            return Ok(_transactions_testServices.GetCustomersTransactions(customerId));
        }


        [HttpPost]
        public IActionResult CreateTransaction(Transaction_Test transaction)
        {
            var newTransaction = _transactions_testServices.CreateTransaction(transaction);
<<<<<<< HEAD
            return CreatedAtRoute("GetTransaction", new { id = newTransaction.TransactionID }, newTransaction);
=======
            return CreatedAtRoute("GetTransaction", new { id = newTransaction.TransactionId }, newTransaction);
>>>>>>> 1a0f7ccf022a88e15eefe650bc3ca018862c80e5
        }



    }
}