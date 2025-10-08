function groupBy(arr, key) {
  return arr.reduce((acc, obj) => {
    const keyValue = obj[key];
    if (!keyValue) return acc;
    if (!acc[keyValue]) {
      acc[keyValue] = [];
    }
    acc[keyValue].push(obj);
    return acc;
  }, {});
}

const users = [
  { id: 1, name: "bob" },
  { id: 2, name: "sally" },
  { id: 3, name: "bob", age: 30 },
];

const grouped = groupBy(users, "name");

console.log(grouped);
