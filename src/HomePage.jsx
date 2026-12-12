
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUpLong, faDownLong, faMoneyBills } from '@fortawesome/free-solid-svg-icons';
import { useState, useEffect } from 'react';
import supabase from './supabase-client'
import './HomePage.css'
import Transaction from './Transaction';
import History from './History';
import { Chart as Chartjs } from 'chart.js/auto';
import { Bar } from 'react-chartjs-2';

const HomePage = () => {
  const [transactions, setTransactions] = useState([]);
  const [fullName, setFullName] = useState('');
  const [refresh, setRefresh] = useState(0);
  const [transactionData, setTransactionData] = useState({
    amount: "",
    date: "",
    use: "",
  })

  useEffect(() => {
    const getName = async () => {
     const { data: { user }} = await supabase.auth.getUser();
     if (!user) return;

     const { data, error } = await supabase
     .from('Formdetails')
     .select('Fullname')
     .eq('User_id', user.id)
     .single();

     if(error) {
      console.log(error.message)
      return;
     }
     setFullName(data.Fullname);
    };
    getName();
  }, [])


   useEffect(() => {
     const getTransactions = async () => {
    
    const {data, error } = await supabase
    .from('usertransaction')
    .select('*')
    .order('date', { ascending: false });

    if (error) {
      console.log(error.message);
      return;
    }
    setTransactions(data);
  }
  getTransactions();
 }, [refresh]); 
 
 const totalIncome = transactions
  .filter(transaction => transaction.type === 'income')
  .reduce((total, transaction) => total + transaction.amount, 0);

  const totalExpense = transactions
  .filter(transaction => transaction.type === 'expense')
  .reduce((total, transaction) => total + transaction.amount, 0);

  const totalBalance = totalIncome - totalExpense;

  const budget = transactions
  .filter(transaction => transaction.type === 'budget')
  .reduce((total, transaction) => total + transaction.amount, 0);

  const handleDelete = async (id) => {
    const { error } = await supabase
    .from('usertransaction')
    .delete()
    .eq('id', id);

    if(error) {
      console.log(error.message);
      return;
    }
    setRefresh((r) => r + 1);
  }

  const monthNames = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
    const totals = {};
    monthNames.forEach(month => {
      totals[month] = 0;
  })

  transactions.forEach(t => {
    const monthIndex = new Date(t.date).getMonth();
    const monthName = monthNames[monthIndex];

    if (t.type === "income") {
      totals[monthName] += t.amount;
    } else if (t.type === "expense") {
     totals[monthName] -= t.amount; 
    }
  })


  return (
    <main className="homepage-name">
      <header className="homeheader">
        <p style={{
           fontSize: "25px",
           marginLeft: "10px",
           fontWeight: "10px",
           color: "#F4845F",
           backgroundColor: "black",
           padding: "8px",
           borderRadius: "4px"
        }}>
          WELCOME, {fullName}</p>
        <p style={{
           fontSize: "25px",
           marginRight: "10px",
           fontWeight: "10px",
           color: "#F4845F",
           backgroundColor: "black",
           padding: "8px",
           borderRadius: "4px"
        }}>
          EXPENSETRACKER</p>
      </header>

      <section className="numbersection">
        <h1>TOTAL BALANCE</h1>
        <p style={{fontSize: "35px"}}>₦{totalBalance.toFixed(2)}</p>
        <div className="numbers">
          <p className="income">
             <span>
               <FontAwesomeIcon icon={faDownLong} className="icons" />
             </span>
            INCOME<br /><span style={{fontSize: "30px"}}>₦{totalIncome.toFixed(2)}</span>
          </p>
          <div className="divider"></div>
          <p className="expense">
            <span>
               <FontAwesomeIcon icon={faUpLong} className="icons" />
             </span>
            EXPENSE<br /><span style={{fontSize: "30px"}}> ₦{totalExpense.toFixed(2)}</span>
          </p>
          <div className="divider"></div>
          <p className="budget">
            <span>
               <FontAwesomeIcon icon={faMoneyBills} className="icons" />
             </span>
            BUDGET<br /><span style={{fontSize: "30px"}}>₦{budget.toFixed(2)}</span>
          </p>
        </div>
      </section>
      <Transaction
      transactionData={transactionData}
      setTransactionData={setTransactionData}
      onSaved={() => setRefresh((r) => r + 1)}
       />
      <History
       transactions={transactions} 
       handleDelete={handleDelete}     
      />
      <div className="barchart">
        <Bar
        data={{
          labels: Object.keys(totals),
          datasets: [
            {
              label: "My transaction record",
              backgroundColor: "#f48454",
              data: Object.values(totals),
            },
          ]
        }}
         />
      </div>
    </main>
  )
}

export default HomePage