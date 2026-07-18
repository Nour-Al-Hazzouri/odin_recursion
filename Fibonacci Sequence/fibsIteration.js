function fibs(int) {
  const sequence = [0, 1];
  for (let i = 2; i < int; i++)
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  return sequence;
}
console.log(fibs(8));
