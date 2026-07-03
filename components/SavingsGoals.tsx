
import React, { useState } from 'react';
import { Target, Plus, TrendingUp, Trophy, X, ChevronRight } from 'lucide-react';

interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
  category: string;
  deadline: string;
}

const SavingsGoals: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: '1',
      name: 'Emergency Fund',
      target: 500000,
      current: 125000,
      category: 'Safety',
      deadline: '2025-12-31'
    },
    {
      id: '2',
      name: 'New MacBook Pro',
      target: 250000,
      current: 180000,
      category: 'Electronics',
      deadline: '2025-08-15'
    }
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newGoal, setNewGoal] = useState({
    name: '',
    target: '',
    category: 'General',
    deadline: ''
  });

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.name || !newGoal.target) return;

    const goal: Goal = {
      id: Math.random().toString(36).substr(2, 9),
      name: newGoal.name,
      target: parseFloat(newGoal.target),
      current: 0,
      category: newGoal.category,
      deadline: newGoal.deadline || new Date().toISOString().split('T')[0]
    };

    setGoals([...goals, goal]);
    setIsAdding(false);
    setNewGoal({ name: '', target: '', category: 'General', deadline: '' });
  };

  return (
    <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight flex items-center gap-2">
            <Target className="w-6 h-6 text-indigo-600" />
            Savings Goals
          </h2>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Manifest your future</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-all"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-6">
        {goals.map(goal => {
          const progress = (goal.current / goal.target) * 100;
          return (
            <div key={goal.id} className="group cursor-pointer">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-indigo-50 transition-colors">
                    <Trophy className={`w-4 h-4 ${progress >= 100 ? 'text-yellow-500' : 'text-gray-400 group-hover:text-indigo-600'}`} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-gray-900 uppercase tracking-tight">{goal.name}</p>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{goal.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-gray-900">₹{goal.current.toLocaleString()}</p>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">of ₹{goal.target.toLocaleString()}</p>
                </div>
              </div>

              <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden shadow-inner">
                <div
                  className="absolute top-0 left-0 h-full bg-indigo-600 transition-all duration-1000 shadow-[0_0_10px_rgba(79,70,229,0.4)]"
                  style={{ width: `${Math.min(100, progress)}%` }}
                />
              </div>

              <div className="flex items-center justify-between mt-2">
                <span className="text-[9px] font-black text-indigo-600 uppercase tracking-widest">{Math.round(progress)}% Complete</span>
                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                  Target: {new Date(goal.deadline).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                  <ChevronRight className="w-2 h-2" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {isAdding && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in duration-300">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-indigo-600 text-white">
              <h3 className="text-sm font-black uppercase tracking-widest">Set New Target</h3>
              <button onClick={() => setIsAdding(false)}><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleAddGoal} className="p-6 space-y-4">
              <input
                type="text"
                placeholder="Goal Name (e.g., Dream Home)"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none text-xs font-bold"
                value={newGoal.name}
                onChange={e => setNewGoal({...newGoal, name: e.target.value})}
                required
              />
              <input
                type="number"
                placeholder="Target Amount (INR)"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none text-xs font-bold"
                value={newGoal.target}
                onChange={e => setNewGoal({...newGoal, target: e.target.value})}
                required
              />
              <input
                type="date"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none text-xs font-bold"
                value={newGoal.deadline}
                onChange={e => setNewGoal({...newGoal, deadline: e.target.value})}
              />
              <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-indigo-700 transition-all">
                Create Goal
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavingsGoals;
