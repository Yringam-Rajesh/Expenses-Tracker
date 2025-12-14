import React,{ useState} from 'react';

const categories=["Food","Travel","shopping","Bills","Others"]

function ExpensesForm({onAddExpense}){
    const[title,setTitle]=useState("");
    const[amount,setAmount]=useState("");
    const[category,setcategory]=useState("");
    const[date,setDate]=useState("");

    const submit = (e) =>{
        e.preventDefault();
        if(!title || !amount ||!date) return alert("fill all fields");
        onAddExpense({
            title,
            amount : Number(amount),
            category,
            date,
        });
        setTitle("");
        setAmount("");
        setDate("");
    };
    return(
        <form onSubmit={submit} 
        className="bg-gray-800 p-4 rounded-xl space-y-3"
        >
        <h2 className='font-semibold text-lg'>Add Expense</h2>
        <input
        className="w-full px-4 py-3 rounded-xl bg-[#020617] border border-white/10 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder='Title'
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        />

        <input
        className="w-full px-4 py-3 rounded-xl bg-[#020617] border border-white/10 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        type="number"
        placeholder='Amount'
        value={amount}
        onChange={(e)=>setAmount(e.target.value)}
        />

        <select
        className="w-full px-4 py-3 rounded-xl bg-[#020617] border border-white/10 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={category}
        onChange={(e)=>setcategory(e.target.value)}
        >
            {categories.map((c)=>(
                <option key={c}>{c}</option>
            ))}

        </select>

        <input
        className="w-full px-4 py-3 rounded-xl bg-[#020617] border border-white/10 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        type="date"
        value={date}
        onChange={(e)=>setDate(e.target.value)}
        />

        <button className='w-full bg-blue-600 py-2 rounded font-semibold'>
         Add Expense   
        </button>


        </form>
    )


}

export default ExpensesForm;