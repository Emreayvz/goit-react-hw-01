import Transaction from "./TransactionHistory.module.css";

const TransactionHistory = ({ items }) => {
  return (
    <table className={Transaction.transactionHistory}>
      <thead>
        <tr className={Transaction.transactionHistory__head}>
          <th className={Transaction.transactionHistory_item}>Type</th>
          <th className={Transaction.transactionHistory_item}>Amount</th>
          <th className={Transaction.transactionHistory_item}>Currency</th>
        </tr>
      </thead>

      <tbody>
        {items.map((item, index) => {
          return (
            <tr key={index} className={Transaction.transaction__list}>
              <td className={Transaction.transaction__item}>{item.type}</td>
              <td className={Transaction.transaction__item}>{item.amount}</td>
              <td className={Transaction.transaction__item}>{item.currency}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
export default TransactionHistory;
