function mergeSort(array) {
  if (Array.isArray(array)) {
    const arrayLength = array.length;
    if (arrayLength === 0) return [];
    if (arrayLength === 1) return array;
    else if (arrayLength >= 2) {
      const arrayHalf = Math.floor(arrayLength / 2);
      const leftSide = array.slice(0, arrayHalf);
      const rightSide = array.slice(arrayHalf);
      const sortedLeft = mergeSort(leftSide);
      const sortedRight = mergeSort(rightSide);
      return merge(sortedLeft, sortedRight);
    }
  }
}
function merge(leftSide, rightSide) {
  leftSide.sort((a, b) => a - b);
  rightSide.sort((a, b) => a - b);
  const sortedArray = leftSide.concat(rightSide);
  sortedArray.sort((a, b) => a - b);
  return sortedArray;
}

console.log(mergeSort([105, 79, 100, 110]));
