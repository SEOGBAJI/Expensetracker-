import supabase from './supabase-client';
import { useState } from 'react';


 const Transaction = ({ transactionData, setTransactionData, onSaved }) => {
  const [message, setMessage] = useState("");
  const [loadingForm, setLoadingForm] = useState(''); 
  const emptyForm = { amount: "", use: "", date: "" };
  const [incomeData, setIncomeData] = useState(emptyForm);
  const [expenseData, setExpenseData] = useState(emptyForm);
  


  const handleSubmit = async (e, type) => {
  e.preventDefault();
  setLoadingForm(type);
  setMessage('');

  const transactionData = type === 'income' ? incomeData : expenseData;
  const setTransactionData = type === 'income' ? setIncomeData : setExpenseData;

  const { data: { user } } = await supabase.auth.getUser();
  if(!user) {
    setLoadingForm("");
    return;
  }

  const transactionEntry = {
    amount: Number(transactionData.amount),
    type: type,
    user_id: user.id,
    use: transactionData.use,
    date: transactionData.date,
    
  };

  const { error } = await supabase.from('usertransaction').insert(transactionEntry);
  setLoadingForm('');
  if(error) {
    setMessage(error.message);
    return;
  }
  setMessage('Transaction added successfully');
  setTransactionData(emptyForm);
  onSaved();

}

const handleBudgetSubmit = async (e, type) => {
  e.preventDefault();
  setLoadingForm(type);
  setMessage('');

   const { data: { user } } = await supabase.auth.getUser();
  if(!user) {
    setLoadingForm('');
    return;
  }

  const { error } = await supabase.from('usertransaction').insert({
    amount: Number(transactionData.amount),
    user_id: user.id,
    type: type,
    date: transactionData.date,
  })
  setLoadingForm('');
  if(error) {
   setMessage(error.message);
   return;
  }
  setMessage('Budget added successfully');

 }

 


  return (
    <main className="transaction">
      <h1 style={{
         color: "#f4845f",
         textAlign: "center"
     }}>TRANSACTIONS</h1>
      <section className="t-forms">
        <form className="income-form" onSubmit={(e) => handleSubmit(e, 'income')}>
          <p className="transaction-text">
            ADD INCOME</p>
          <label htmlFor="amount" className="t-label"
            style={{
              color: "#f4845f",
              display: "block"
            }}>
            Amount</label>
          <input
           value={incomeData.amount}
           onChange={(e) => 
               setIncomeData({ ...incomeData, amount: e.target.value })}
           className="tran-input"
           id="amount"
           type="number" 
           placeholder="amount"
           required
          />
          <label htmlFor="income" className="t-label" 
           style={{
             color: "#f4845f",
             display: "block"
           }}>Income</label>
          <input
            value={incomeData.use}
            onChange={(e) => setIncomeData({ ...incomeData, use: e.target.value })}
            className="tran-input"
            id="income"
            type="text"
            placeholder="source"
            required
          />
          <label htmlFor="date" className="t-label" 
           style={{
             color: "#f4845f",
             display: "block"
           }}>Date</label>
          <input
             value={incomeData.date}
             onChange={(e) => 
              setIncomeData({ ...incomeData, date: e.target.value })}
            className="tran-input"
            id="date"
            type="date"
            required
          />
          <button className="t-btn" style={{
            backgroundColor: '#f48454',
            border: "none",
            borderRadius: "4px"
          }}
           disabled={loadingForm === "income"}
          type="submit"
          >
            {loadingForm === "income" ? "Adding transaction" : "Add"}
          </button>
        </form>
        
        <form className="expense-form" onSubmit={(e) => handleSubmit(e, 'expense')}>
          <p className="transaction-text">
            ADD EXPENSE</p>
          <label htmlFor="amount" className="t-label" 
            style={{
              color: "#f4845f",
              display: "block"
            }}>
            Amount</label>
          <input
           value={expenseData.amount}
             onChange={(e) => 
               setExpenseData({ ...expenseData, amount: e.target.value })}
           className="tran-input"
           id="amount"
           type="number" 
           placeholder="amount"
           required
          />
          <label htmlFor="expense" className="t-label"
            style={{
               color: "#f4845f",
               display: "block"
            }}>Expense</label>
          <input
            value={expenseData.use}
            onChange={(e) => 
               setExpenseData({ ...expenseData, use: e.target.value })}
            className="tran-input"
            id="expense"
            type="text"
            placeholder="use"
            required
          />
          <label htmlFor="date" className="t-label" 
           style={{
             color: "#f4845f",
             display: "block"
           }}>Date</label>
          <input
             value={expenseData.date}
             onChange={(e) => 
              setExpenseData({ ...expenseData, date: e.target.value })}
            className="tran-input"
            id="date"
            type="date"
            required
          />
          <button className="t-btn" style={{
            backgroundColor: '#f48454',
            border: "none",
            borderRadius: "4px"
          }}
          disabled={loadingForm === "expense"}
          type="submit"
          >
            {loadingForm === "expense" ? "Adding transaction" : "Add"}
          </button>
           
        </form>

           
         <form className="budget-form" onSubmit={(e) => handleBudgetSubmit(e, 'budget')}>
          <p className="transaction-text">
            ADD BUDGET</p>
          <label htmlFor="amount" className="t-label" 
            style={{
              color: "#f4845f",
              display: "block"
            }}>
            Budget Amount</label>
          <input
            value={transactionData.amount}
            onChange={(e) => 
               setTransactionData({ ...transactionData, amount: e.target.value })}
           className="tran-input"
           id="amount"
           type="number" 
           placeholder="amount"
           required
          />
           <label htmlFor="date" className="t-label" 
             style={{
              color: "#f4845f",
              display: "block"
             }}>Date</label>
          <input
             value={transactionData.date}
             onChange={(e) => 
              setTransactionData({ ...transactionData, date: e.target.value })}
              className="tran-input"
             id="date"
             type="date"
             required
          />
          <button className="t-btn" style={{
            backgroundColor: '#f48454',
            border: "none",
            borderRadius: "4px"
          }}
          disabled={loadingForm === "budget"}
          type="submit"
          >
            {loadingForm ? "Adding budget" : "Add"}
          </button>
         
        </form>
      </section>
         <p style={{
            color: "#f48454",
            fontSize: "25px",
            marginTop:  "7px",
            display: "block",
            textAlign: "center"
           }}
         >
          {message}
         </p>
    </main>
  )

 }


export default Transaction