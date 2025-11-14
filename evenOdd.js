function num(n) {
  if (n % 2 === 0) {
    return true;   // even
  } else {
    return false;  // odd
  }
}

console.log(num(4)); // true
console.log(num(7)); // false