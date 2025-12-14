const categories=["All","Food","Travel","Shopping","Bills","Other"];
function ExpensesFilter({filter,setFilter}){
    return(
       <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 flex justify-between items-center">
            <span>Filter :</span>
            <select
            className="p-2 rounded bg-gray-800 text-white border border-white/20"
            value={filter}
            onChange={(e)=>setFilter(e.target.value)}
            >
             {categories.map((c)=>(
                <option key={c}>{c}</option>
             ))}   
            </select>
        </div>
    )
}
export default ExpensesFilter;