
import React from 'react';
import { ArrowUpCircle, ArrowDownCircle, Banknote, TrendingUp, TrendingDown } from 'lucide-react';

interface SummaryCardsProps {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ totalBalance, totalIncome, totalExpense }) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(val);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Balance Card */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-gray-100 border border-gray-100 relative overflow-hidden group hover:scale-[1.02] transition-all duration-300">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700 opacity-50" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-100">
              <Banknote className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Global Balance</span>
              <div className="flex items-center gap-1 text-emerald-500">
                <TrendingUp className="w-3 h-3" />
                <span className="text-[10px] font-bold">+2.4%</span>
              </div>
            </div>
          </div>
          <h3 className={`text-4xl font-black tracking-tighter ${totalBalance >= 0 ? 'text-gray-900' : 'text-rose-600'}`}>
            {formatCurrency(totalBalance)}
          </h3>
          <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-tight">Available across all linked accounts</p>
        </div>
      </div>

      {/* Income Card */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-gray-100 border border-gray-100 relative overflow-hidden group hover:scale-[1.02] transition-all duration-300">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700 opacity-50" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="p-3 bg-emerald-500 rounded-2xl shadow-lg shadow-emerald-100">
              <ArrowUpCircle className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Revenue</span>
              <div className="flex items-center gap-1 text-emerald-500">
                <TrendingUp className="w-3 h-3" />
                <span className="text-[10px] font-bold">+12.5%</span>
              </div>
            </div>
          </div>
          <h3 className="text-4xl font-black tracking-tighter text-emerald-600">
            {formatCurrency(totalIncome)}
          </h3>
          <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-tight">Cumulative income this month</p>
        </div>
      </div>

      {/* Expense Card */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-xl shadow-gray-100 border border-gray-100 relative overflow-hidden group hover:scale-[1.02] transition-all duration-300">
        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700 opacity-50" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="p-3 bg-rose-500 rounded-2xl shadow-lg shadow-rose-100">
              <ArrowDownCircle className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Outflow</span>
              <div className="flex items-center gap-1 text-rose-500">
                <TrendingDown className="w-3 h-3" />
                <span className="text-[10px] font-bold">-4.2%</span>
              </div>
            </div>
          </div>
          <h3 className="text-4xl font-black tracking-tighter text-rose-600">
            {formatCurrency(totalExpense)}
          </h3>
          <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-tight">Monthly expenditure tracking</p>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
