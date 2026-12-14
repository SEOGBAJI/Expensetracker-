import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashCan } from '@fortawesome/free-solid-svg-icons';

const History = ({ transactions, handleDelete}) => {
  const [filter, setFilter] =  useState('all');
  
  const history = transactions.filter(
    (t) => t.type !== 'budget' && (filter === 'all' || t.type === filter)
  )
  return (
    <main className="history">
      <div className="historyheading">
        <h1 style={{color: "#f48454"}}>HISTORY</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="history-options" required>
           <option value="all">ALL</option>
           <option value="income">Income</option>
           <option value="expense">Expenses</option>
        </select>
      </div>
      <div className="vertical"></div>
      <section className="historysection" style={{color: "#f48454"}}> 
        <ul className="historylist" style={{listStyle: "none"}}>
          {history.map((t) => (
            <li key={t.id} style={{display: "flex", justifyContent: "space-between"}}>
             <div>
              <span className="history-span">{t.type} ({t.use})</span>
             </div>
             <div style={{display: "flex", justifyContent: "space-between", gap: "10px"}}>
               <span  className="history-span">₦{t.amount}</span>
               <span  className="history-span">{t.date}</span>
               <button style={{
                  color: "#f48454",
                  marginRight: "5px",
                  marginBottom: "5px",
                  background: "none",
                  border: "none",
                  fontSize: "20px",
                  }}
                  onClick={() => handleDelete(t.id)}
                  >
                 <FontAwesomeIcon icon={faTrashCan} className="icons" />
                </button>
             </div>
            </li>
          ))}
        </ul>
        {history.length === 0 && <p style={{fontSize: "25px", textAlign: "center"}}>No transaction yet</p>}
      </section>
    </main>
  )
}

export default History