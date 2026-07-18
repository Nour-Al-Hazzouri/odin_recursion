function fibs(int, acc = [0, 1]) {
  if (int === acc.length) {
    return acc;
  }
  acc.push(acc[acc.length - 1] + acc[acc.length - 2]);
  return fibs(int, acc);
}
console.log(fibs(8));
