import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, DollarSign, Percent, Calendar } from 'lucide-react';

interface FinanceCalculatorProps {
  price: number;
}

export default function FinanceCalculator({ price }: FinanceCalculatorProps) {
  const [downPayment, setDownPayment] = useState(price * 0.2);
  const [interestRate, setInterestRate] = useState(5.5);
  const [loanTerm, setLoanTerm] = useState(60);

  const calculateMonthlyPayment = () => {
    const principal = price - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm;
    
    const monthlyPayment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);

    return isNaN(monthlyPayment) ? 0 : monthlyPayment;
  };

  const monthlyPayment = calculateMonthlyPayment();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-3xl p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00D7FF]/20 to-[#8A2BE2]/20 border border-[#00D7FF]/30 flex items-center justify-center">
          <Calculator className="w-5 h-5 text-[#00D7FF]" />
        </div>
        <h3 className="text-white">Finance Calculator</h3>
      </div>

      <div className="space-y-4">
        {/* Down Payment */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-gray-400 flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Down Payment
            </label>
            <span className="text-white">${downPayment.toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="0"
            max={price}
            step="1000"
            value={downPayment}
            onChange={(e) => setDownPayment(parseInt(e.target.value))}
            className="w-full accent-[#00D7FF]"
          />
        </div>

        {/* Interest Rate */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-gray-400 flex items-center gap-2">
              <Percent className="w-4 h-4" />
              Interest Rate
            </label>
            <span className="text-white">{interestRate}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="15"
            step="0.1"
            value={interestRate}
            onChange={(e) => setInterestRate(parseFloat(e.target.value))}
            className="w-full accent-[#00D7FF]"
          />
        </div>

        {/* Loan Term */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-gray-400 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Loan Term
            </label>
            <span className="text-white">{loanTerm} months</span>
          </div>
          <input
            type="range"
            min="12"
            max="84"
            step="12"
            value={loanTerm}
            onChange={(e) => setLoanTerm(parseInt(e.target.value))}
            className="w-full accent-[#00D7FF]"
          />
        </div>

        {/* Monthly Payment Display */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <p className="text-sm text-gray-400 mb-2">Estimated Monthly Payment</p>
          <div className="text-3xl text-gradient mb-1">
            ${monthlyPayment.toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </div>
          <p className="text-xs text-gray-400">
            Total: ${((monthlyPayment * loanTerm) + downPayment).toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </p>
        </div>

        <button className="w-full py-3 bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] rounded-xl hover:shadow-lg hover:shadow-[#00D7FF]/30 transition-all text-white">
          Apply for Financing
        </button>
      </div>
    </motion.div>
  );
}
