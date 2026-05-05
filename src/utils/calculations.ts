import type { LoanCalculation } from '../types';

export function calculateLoan(
  propertyPrice: number,
  downPayment: number,
  annualInterestRate: number,
  termYears: number
): LoanCalculation {
  const principal = propertyPrice - downPayment;
  const monthlyRate = annualInterestRate / 100 / 12;
  const numPayments = termYears * 12;

  let monthlyPayment = 0;
  if (monthlyRate === 0) {
    monthlyPayment = principal / numPayments;
  } else {
    monthlyPayment =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);
  }

  const totalPayment = monthlyPayment * numPayments;
  const totalInterest = totalPayment - principal;
  const ltvRatio = (principal / propertyPrice) * 100;

  // First month breakdown
  const firstMonthInterest = principal * monthlyRate;
  const firstMonthPrincipal = monthlyPayment - firstMonthInterest;

  return {
    monthlyPayment,
    totalPayment,
    totalInterest,
    ltvRatio,
    monthlyBreakdown: {
      principal: firstMonthPrincipal,
      interest: firstMonthInterest,
    },
  };
}
