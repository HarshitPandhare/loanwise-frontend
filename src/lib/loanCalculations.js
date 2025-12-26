// Loan calculation utilities for Loanzy

// Employment type multipliers for loan amount
const EMPLOYMENT_MULTIPLIERS = {
  salaried: 1.0,
  'self-employed': 0.85,
  business: 0.9,
  freelancer: 0.75,
  retired: 0.6,
};

// Loan type configurations
const LOAN_CONFIGS = {
  personal: {
    name: 'Personal Loan',
    minRate: 10.5,
    maxRate: 18,
    maxTenure: 60,
    minTenure: 12,
    incomeMultiplier: 15,
    maxAmount: 4000000,
  },
  home: {
    name: 'Home Loan',
    minRate: 8.5,
    maxRate: 11,
    maxTenure: 360,
    minTenure: 60,
    incomeMultiplier: 60,
    maxAmount: 100000000,
  },
  vehicle: {
    name: 'Vehicle Loan',
    minRate: 8,
    maxRate: 14,
    maxTenure: 84,
    minTenure: 12,
    incomeMultiplier: 4,
    maxAmount: 5000000,
  },
  education: {
    name: 'Education Loan',
    minRate: 9,
    maxRate: 14,
    maxTenure: 180,
    minTenure: 36,
    incomeMultiplier: 20,
    maxAmount: 7500000,
  },
  business: {
    name: 'Business Loan',
    minRate: 14,
    maxRate: 24,
    maxTenure: 60,
    minTenure: 12,
    incomeMultiplier: 18,
    maxAmount: 5000000,
  },
};

// Calculate EMI using standard formula
export function calculateEMI(principal, annualRate, tenureMonths) {
  if (principal <= 0 || tenureMonths <= 0) return 0;
  
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return principal / tenureMonths;
  
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths) / 
              (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  
  return Math.round(emi);
}

// Calculate total interest payable
export function calculateTotalInterest(principal, emi, tenureMonths) {
  return Math.round(emi * tenureMonths - principal);
}

// Calculate maximum affordable EMI based on income and expenses
export function calculateMaxAffordableEMI(monthlyIncome, existingEMIs = 0, maxEMIPercentage = 40) {
  const availableIncome = monthlyIncome - existingEMIs;
  return Math.round(availableIncome * (maxEMIPercentage / 100));
}

// Calculate eligible loan amount based on user inputs
export function calculateEligibleAmount(inputs) {
  const { 
    monthlyIncome, 
    existingEMIs = 0, 
    employmentType = 'salaried',
    creditScore = 700,
    loanType = 'personal',
    desiredTenure = 36
  } = inputs;

  const config = LOAN_CONFIGS[loanType];
  if (!config) return null;

  // Base eligibility calculation
  const employmentMultiplier = EMPLOYMENT_MULTIPLIERS[employmentType] || 0.8;
  
  // Credit score factor (higher score = better terms)
  let creditFactor = 0.7;
  if (creditScore >= 750) creditFactor = 1.0;
  else if (creditScore >= 700) creditFactor = 0.9;
  else if (creditScore >= 650) creditFactor = 0.8;
  else if (creditScore >= 600) creditFactor = 0.7;
  else creditFactor = 0.5;

  // Calculate max affordable EMI (40% of income minus existing EMIs)
  const maxEMI = calculateMaxAffordableEMI(monthlyIncome, existingEMIs, 40);
  
  // Get interest rate based on credit score
  const interestRate = getInterestRate(creditScore, loanType);
  
  // Calculate loan amount from EMI capacity
  const tenure = Math.min(Math.max(desiredTenure, config.minTenure), config.maxTenure);
  const loanFromEMI = calculateLoanFromEMI(maxEMI, interestRate, tenure);
  
  // Income-based loan amount
  const incomeBasedAmount = monthlyIncome * config.incomeMultiplier * employmentMultiplier * creditFactor;
  
  // Final eligible amount is minimum of EMI-based and income-based
  let eligibleAmount = Math.min(loanFromEMI, incomeBasedAmount, config.maxAmount);
  eligibleAmount = Math.max(0, eligibleAmount);

  return {
    eligibleAmount: Math.round(eligibleAmount),
    maxEMI,
    interestRate,
    tenure,
    loanType,
    config,
    creditFactor,
  };
}

// Calculate loan amount from EMI
export function calculateLoanFromEMI(emi, annualRate, tenureMonths) {
  if (emi <= 0 || tenureMonths <= 0) return 0;
  
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return emi * tenureMonths;
  
  const principal = emi * (Math.pow(1 + monthlyRate, tenureMonths) - 1) / 
                    (monthlyRate * Math.pow(1 + monthlyRate, tenureMonths));
  
  return Math.round(principal);
}

// Get interest rate based on credit score and loan type
export function getInterestRate(creditScore, loanType) {
  const config = LOAN_CONFIGS[loanType];
  if (!config) return 12;

  const range = config.maxRate - config.minRate;
  
  if (creditScore >= 800) return config.minRate;
  if (creditScore >= 750) return config.minRate + range * 0.2;
  if (creditScore >= 700) return config.minRate + range * 0.4;
  if (creditScore >= 650) return config.minRate + range * 0.6;
  if (creditScore >= 600) return config.minRate + range * 0.8;
  
  return config.maxRate;
}

// Check if user is eligible for a loan
export function checkEligibility(inputs) {
  const { age, monthlyIncome, existingEMIs = 0, creditScore = 700 } = inputs;
  
  const reasons = [];
  let isEligible = true;
  let eligibilityScore = 100;

  // Age check
  if (age < 21) {
    reasons.push({ issue: 'Age too low', suggestion: 'Minimum age requirement is 21 years' });
    isEligible = false;
    eligibilityScore -= 30;
  } else if (age > 60) {
    reasons.push({ issue: 'Age limit exceeded', suggestion: 'Maximum age at loan maturity is typically 65 years' });
    eligibilityScore -= 20;
  }

  // Income check
  if (monthlyIncome < 15000) {
    reasons.push({ issue: 'Income below minimum', suggestion: 'Minimum income of ₹15,000/month required' });
    isEligible = false;
    eligibilityScore -= 25;
  } else if (monthlyIncome < 25000) {
    eligibilityScore -= 10;
  }

  // EMI to income ratio check
  const emiRatio = (existingEMIs / monthlyIncome) * 100;
  if (emiRatio > 50) {
    reasons.push({ issue: 'High existing EMI burden', suggestion: 'Reduce existing EMIs or increase income' });
    isEligible = false;
    eligibilityScore -= 25;
  } else if (emiRatio > 30) {
    reasons.push({ issue: 'Moderate EMI burden', suggestion: 'Consider clearing some existing loans' });
    eligibilityScore -= 10;
  }

  // Credit score check
  if (creditScore < 550) {
    reasons.push({ issue: 'Credit score too low', suggestion: 'Improve credit score above 600 for better chances' });
    isEligible = false;
    eligibilityScore -= 30;
  } else if (creditScore < 650) {
    reasons.push({ issue: 'Fair credit score', suggestion: 'Improving to 700+ will get better interest rates' });
    eligibilityScore -= 15;
  }

  return {
    isEligible,
    eligibilityScore: Math.max(0, eligibilityScore),
    reasons,
  };
}

// Calculate affordability for all loan types
export function calculateAffordability(monthlyIncome, monthlyExpenses, comfortableEMI) {
  const disposableIncome = monthlyIncome - monthlyExpenses;
  const maxEMI = Math.min(comfortableEMI, disposableIncome * 0.5);
  
  const results = {};
  
  Object.entries(LOAN_CONFIGS).forEach(([type, config]) => {
    const avgRate = (config.minRate + config.maxRate) / 2;
    const optimalTenure = Math.min(config.maxTenure, Math.max(config.minTenure, 60));
    const affordableAmount = calculateLoanFromEMI(maxEMI, avgRate, optimalTenure);
    
    results[type] = {
      ...config,
      affordableAmount: Math.min(affordableAmount, config.maxAmount),
      emi: maxEMI,
      interestRate: avgRate,
      tenure: optimalTenure,
    };
  });
  
  return results;
}

// Compare multiple loan options
export function compareLoanOptions(loanAmount, loanType) {
  const config = LOAN_CONFIGS[loanType];
  if (!config) return [];
  
  const options = [];
  const tenures = [12, 24, 36, 48, 60].filter(t => t >= config.minTenure && t <= config.maxTenure);
  
  tenures.forEach(tenure => {
    [config.minRate, (config.minRate + config.maxRate) / 2, config.maxRate].forEach(rate => {
      const emi = calculateEMI(loanAmount, rate, tenure);
      const totalInterest = calculateTotalInterest(loanAmount, emi, tenure);
      const totalPayment = loanAmount + totalInterest;
      
      options.push({
        tenure,
        interestRate: rate,
        emi,
        totalInterest,
        totalPayment,
        lender: rate === config.minRate ? 'Premium Bank' : rate === config.maxRate ? 'Standard Bank' : 'Partner Bank',
      });
    });
  });
  
  return options.sort((a, b) => a.totalPayment - b.totalPayment);
}

export { LOAN_CONFIGS, EMPLOYMENT_MULTIPLIERS };
