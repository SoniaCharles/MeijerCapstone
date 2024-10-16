using Transactions_Test.DB;

namespace Transactions_Test.core
{
    public interface ITransactions_TestServices
    {
        List<Transaction_Test> GetTransactions();

        Transaction_Test GetTransaction(int transaction_number);

        Transaction_Test CreateTransaction(Transaction_Test transaction);
    }
}
