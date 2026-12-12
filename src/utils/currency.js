// Formats a number as Indian Rupees, e.g. 61999 -> ₹61,999 and 107999 -> ₹1,07,999
export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
