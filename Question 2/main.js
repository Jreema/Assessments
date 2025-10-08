function getDivisors(n) {
  if (n <= 0) throw new Error("Input must be a positive integer");

  const divisors = new Set();
  // Only need to iterate up to sqrt(n)
  for (let i = 1; i <= Math.floor(Math.sqrt(n)); i++) {
    if (n % i === 0) {
      divisors.add(i);
      divisors.add(n / i);
    }
  }

  return Array.from(divisors).sort((a, b) => a - b);
}

// Example
const divisorsOf60 = getDivisors(60);
console.log(divisorsOf60);
