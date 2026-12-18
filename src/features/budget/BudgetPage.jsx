
import { useDispatch, useSelector } from "react-redux";
import { Wallet, TrendingUp, AlertTriangle } from "lucide-react";

import {
  budgetChanged,
  selectTotalBudget,
  selectTotalSpending,
  selectRemainingBudget,
  selectIsOverBudget,
  selectBudgetPercentage,
} from "./budgetSlice";

import { selectCurrency } from "../preferences/preferencesSlice";
import { formatCurrency } from "../../utils/currency";

export default function BudgetPage() {
  const dispatch = useDispatch();

  const totalBudget = useSelector(selectTotalBudget);
  const totalSpending = useSelector(selectTotalSpending);
  const remainingBudget = useSelector(selectRemainingBudget);
  const isOverBudget = useSelector(selectIsOverBudget);
  const percentage = useSelector(selectBudgetPercentage);
  const currency = useSelector(selectCurrency);

  return (
    <main className="p-6 md:p-8 space-y-6">
      <section>
        <h1 className="text-3xl font-bold text-slate-900">
          Trip Budget
        </h1>

        <p className="text-slate-500 mt-2">
          Manage your travel expenses and stay within your budget.
        </p>
      </section>

      <section className="bg-white border rounded-xl p-6">
        <label
          htmlFor="total-budget"
          className="block font-semibold mb-3"
        >
          Set your total trip budget (RWF)
        </label>

        <input
          id="total-budget"
          type="number"
          min="0"
          step="1000"
          value={totalBudget}
          onChange={(event) =>
            dispatch(budgetChanged(event.target.value))
          }
          className="w-full sm:max-w-md border rounded-lg px-4 py-3"
        />

        <p className="text-sm text-slate-500 mt-2">
          Your budget is stored in RWF. The displayed values change
          when you select another currency.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border rounded-xl p-5">
          <Wallet className="text-emerald-700" size={24} />

          <p className="text-sm text-slate-500 mt-3">
            Total budget
          </p>

          <p className="text-2xl font-bold mt-1">
            {formatCurrency(totalBudget, currency)}
          </p>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <TrendingUp className="text-blue-700" size={24} />

          <p className="text-sm text-slate-500 mt-3">
            Planned spending
          </p>

          <p className="text-2xl font-bold mt-1">
            {formatCurrency(totalSpending, currency)}
          </p>
        </div>

        <div className="bg-white border rounded-xl p-5">
          <Wallet className="text-purple-700" size={24} />

          <p className="text-sm text-slate-500 mt-3">
            Remaining budget
          </p>

          <p className={`text-2xl font-bold mt-1 ${
            isOverBudget ? "text-red-600" : "text-emerald-700"
          }`}>
            {formatCurrency(remainingBudget, currency)}
          </p>
        </div>
      </section>

      <section className="bg-white border rounded-xl p-6">
        <div className="flex justify-between items-center gap-3 mb-3">
          <h2 className="font-semibold">
            Budget usage
          </h2>

          <span className="text-sm text-slate-500">
            {percentage.toFixed(1)}%
          </span>
        </div>

        <div
          className="w-full h-4 bg-slate-100 rounded-full overflow-hidden"
          role="progressbar"
          aria-label="Budget used"
          aria-valuenow={Math.min(percentage, 100)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full rounded-full transition-all ${
              isOverBudget ? "bg-red-600" : "bg-emerald-600"
            }`}
            style={{
              width: `${Math.min(percentage, 100)}%`,
            }}
          />
        </div>

        {isOverBudget && (
          <div
            role="alert"
            className="mt-5 flex gap-3 items-start text-red-700 bg-red-50 border border-red-200 rounded-lg p-4"
          >
            <AlertTriangle size={22} />

            <div>
              <p className="font-semibold">
                Budget exceeded!
              </p>

              <p className="text-sm mt-1">
                You have exceeded your budget by{" "}
                {formatCurrency(Math.abs(remainingBudget), currency)}.
                Consider removing activities or increasing your budget.
              </p>
            </div>
          </div>
        )}

        {!isOverBudget && (
          <p className="text-sm text-emerald-700 mt-4">
            You are currently within your trip budget.
          </p>
        )}
      </section>
    </main>
  );
}
