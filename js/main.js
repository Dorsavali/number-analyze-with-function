let x = +prompt("please enter a number :");

function prime(number) {
  for (let i = 1; i <= number; i++) {
    let count = 0;
    for (let j = 1; j <= i; j++) {
      if (i % j == 0) {
        count++;
      }
    }
    if (count == 2) {
      document.write(`<div class="card prime">Prime number: ${i}</div>`);
    }
  }
}

function perfect(number) {
  for (let i = 1; i <= number; i++) {
    let sum = 0;
    for (let j = 1; j < i; j++) {
      if (i % j == 0) {
        sum += j;
      }
    }
    if (sum == i) {
      document.write(`<div class="card perfect">Perfect number: ${i}</div>`);
    }
  }
}

perfect(x);
prime(x);
