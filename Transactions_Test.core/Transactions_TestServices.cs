using System.Linq;
using System.Collections.Generic;
using Transactions_Test.DB;

namespace Transactions_Test.core
{
    public class Transactions_TestServices : ITransactions_TestServices
    {
        private Transactions_TestDbContext _context;
        public Transactions_TestServices(Transactions_TestDbContext context) 
        {
            _context = context; 
        }

        public Transaction_Test CreateTransaction(Transaction_Test transaction)
        {
            _context.Add(transaction);
            _context.SaveChanges();

            return transaction;
        }

        public List<Transaction_Test> GetCustomersTransactions(int customerId)
        {
            return _context.Transactions_Test
                .Where(t => t.CustomerId == customerId)
                .ToList();
        }

        public int GetNumberOfTransactions()
        {
            // int i = 0;
            // foreach(Transaction_Test transaction in _context.Transactions_Test.ToList() )
            // {
            //     i++;
            // }

            return _context.Transactions_Test.Count();
        }

        public Transaction_Test GetTransaction(int id)
        {
            return _context.Transactions_Test.First(e => e.TransactionId == id );
        }

        public List<Transaction_Test> GetTransactions()
        {
            return _context.Transactions_Test.ToList();
        }
    }
}
