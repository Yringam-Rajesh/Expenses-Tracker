function Summary({expenses}){
    const total=expenses.reduce((sum,e) =>sum+e.amount,0);
    return(
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(59,130,246,0.08)]
">
            <h2 className="font-semibold mb-2">Summary</h2>
            <p className="text-xl font-bold">Rs.{total}</p>
        </div>
    )
}
export default Summary;