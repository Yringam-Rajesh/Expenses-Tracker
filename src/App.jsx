import { useState, useEffect } from 'react'
import './index.css'
import ExpensesForm from './components/ExpensesForm'
import ExpensesList from './components/ExpensesList'
import ExpensesFilter from './components/ExpensesFilter'
import Summary from './components/Summary'

const KEY="expense-data";

function App() {
  const[expenses,setExpenses]=useState([]);
  const[filter,setFilter]=useState("All");

  useEffect(()=>{
    const data=JSON.parse(localStorage.getItem(KEY))
    if(data) setExpenses(data);
  },[])
  
  useEffect(()=>{
    localStorage.setItem(KEY,JSON.stringify(expenses));
  },[expenses]);

    const addExpense = (expense) =>{
      setExpenses([...expenses,{...expense,id:Date.now()}])
    };

  const deleteExpense=(id)=>{
    setExpenses(expenses.filter((e)=>e.id!==id));
  };

  const filtered =
  filter === "All"
  ?expenses :expenses.filter((e)=>e.category === filter);

  return (
    
   <div className="min-h-screen from-[#020617] via-[#020617] to-[#020617] text-slate-200">
     <h1 className='text-3xl font-bold text-center'>Expense Tracker</h1>
     <p className='text-center text-gray-400 mb-6'>Track your spending smartly</p>
     <div className="max-w-6xl mx-auto mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className='md:col-span-2 space-y-4'>
          <ExpensesForm onAddExpense={addExpense}/>
          <ExpensesList expenses={filtered} onDelete={deleteExpense} />
          <ExpensesFilter filter={filter} setFilter={setFilter} />
        </div>
        <Summary expenses={expenses} />

     </div>
    </div>
  );
      
}

export default App;
