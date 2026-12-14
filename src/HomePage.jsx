
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUpLong, faDownLong, faMoneyBills } from '@fortawesome/free-solid-svg-icons';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import supabase from './supabase-client'
import './HomePage.css'
import Transaction from './Transaction';
import History from './History';
import { Chart as chartjs } from 'chart.js/auto';
import { Bar } from 'react-chartjs-2';

const HomePage = () => {
  const [loading, setLoading] = useState(false);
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

  const thisMonth = new Date().toLocaleDateString('en-CA').slice(0, 7); 
  const budgetRows = transactions.filter((t) => t.type === 'budget');
  const budget = Number(budgetRows[0]?.amount ?? 0);
  const hasBudget = budgetRows.length > 0;
  const budgetThisMonth = budgetRows.some((t) => t.date.startsWith(thisMonth));
  

const monthExpense = transactions
  .filter((t) => t.type === 'expense' && t.date.startsWith(thisMonth))
  .reduce((sum, t) => sum + Number(t.amount), 0);

const overBudget = budget > 0 && monthExpense > budget;
const nearBudget = budget > 0 && !overBudget && monthExpense >= budget * 0.8;
const overBy = monthExpense - budget;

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

   const navigate = useNavigate();
  const handleLogout = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signOut();
    setLoading(false);
    if(error) {
      return;
    }
    navigate('/login')
  }

  const monthNames = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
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
        <p className="nameheader">
          WELCOME, {fullName}</p>
        <div className="thediv">
          <p className="headerTitle">
          EXPENSETRACKER</p>
          <button className="logoutbtn"
            onClick={handleLogout}
            disabled={loading}
          >
            {loading ? "logging out" : "logout"}
          </button>
        </div>
      </header>
      
      <section className="numbersection">
        <h1>TOTAL BALANCE</h1>
        <p style={{fontSize: "35px"}}>₦{totalBalance.toFixed(2)}</p>
        
          <div className="numbers">
            <p className="income">
             <span>
               <FontAwesomeIcon icon={faDownLong} className="icons" />
             </span>
            INCOME<br /><span className="digits">₦{totalIncome.toFixed(2)}</span>
          </p>
          <div className="divider"></div>
          <p className="expense">
            <span>
               <FontAwesomeIcon icon={faUpLong} className="icons" />
             </span>
            EXPENSE<br /><span className="digits">₦{totalExpense.toFixed(2)}</span>
          </p>
          <div className="divider"></div>
          <p className="budget">
            <span>
               <FontAwesomeIcon icon={faMoneyBills} className="icons" />
             </span>
            BUDGET<br />
            <span className="digits">₦{budget.toFixed(2)}</span>
          </p>
         </div>
         {overBudget && (
           <p className="budget-warning">
            ⚠ You have gone over your budget by ₦{overBy.toFixed(2)} this month
           </p>
         )}

         {nearBudget && (
          <p className="budget-caution">
            You have used {Math.round((monthExpense / budget) * 100)}% of this month's budget
          </p>
         )}
        
        
       </section>
      <Transaction
        transactionData={transactionData}
        setTransactionData={setTransactionData}
        onSaved={() => setRefresh((r) => r + 1)}
        hasBudget={hasBudget}
        budgetThisMonth={budgetThisMonth}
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
          options={{
    plugins: {
      legend: {
        labels: {
          color: "#f48454",   
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#f48454",   
        },
      },
      y: {
        ticks: {
          color: "#f48454",   
        },
      },
    },
  }} 
         />
      </div>
    </main>
  )
}

export default HomePage