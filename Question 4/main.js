function mostCommonInteger(inputNums) {
  if (Array.isArray(inputNums) && inputNums.length > 0) {
    const countOfNums = new Map();
    let maxOccurance = 1;
    inputNums.forEach((num) => {
      if (countOfNums.has(num)) {
        countOfNums.set(num, countOfNums.get(num) + 1);
        if (maxOccurance < countOfNums.get(num)) {
          maxOccurance = countOfNums.get(num);
        }
      } else {
        countOfNums.set(num, 1);
      }
    });

    let maxCommonInteger = [];
    for (const [key, value] of countOfNums) {
      if (value === maxOccurance) {
        maxCommonInteger.push(key);
      }
    }
    return maxCommonInteger;
  } else {
    return [];
  }
}

console.log(
  "For given array [5, 4, 3, 2, 4, 5, 1, 6, 1, 2, 5, 4], the mostCommonIntegers are:",
  mostCommonInteger([5, 4, 3, 2, 4, 5, 1, 6, 1, 2, 5, 4])
);
console.log(
  "For given array [1, 2, 3, 4, 5, 1, 6, 7], the mostCommonIntegers are:",
  mostCommonInteger([1, 2, 3, 4, 5, 1, 6, 7])
);
console.log(
  "For given array [1, 2, 3, 4, 5, 6, 7], the mostCommonIntegers are:",
  mostCommonInteger([1, 2, 3, 4, 5, 6, 7])
);
