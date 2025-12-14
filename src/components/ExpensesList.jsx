function ExpensesList({expenses, onDelete}){
    if(expenses.length == 0){
        return(
            <div className="bg-gray-800 p-4 rounded-xl text-gray-400">
                No expenses yet
            </div>
        );
    }
        return(
            <div className="bg-gray-800 p-4 rounded-xl">
                <h2 className="font-semibold mb-2">Expenses</h2>
                <ul className="space-y-2">
                {expenses.map((e)=>(
                   <li className="flex justify-between items-center bg-white/5 border border-white/10 rounded-xl px-4 py-3">                    <span>{e.title}</span>
                    <span>RS.{e.amount}</span>
                    <button className="bg-red-500/80 hover:bg-red-600 text-white w-8 h-8 rounded-full" onClick={()=>onDelete(e.id)}>Del</button>
                    </li>
                ))}
                </ul>
            </div>
        );
    }


export default ExpensesList;