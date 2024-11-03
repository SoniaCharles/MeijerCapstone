using Transactions_Test.DB;

namespace Transactions_Test.core
{
    public interface ITransactions_TestServices
    {
        List<Transaction_Test> GetTransactions();

        List<Transaction_Test> GetCustomersTransactions(int customerId);

        Transaction_Test CreateTransaction(Transaction_Test transaction);

        Transaction_Test GetTransaction(int id);

        int GetNumberOfTransactions();
    }
}
