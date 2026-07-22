// Task 1
const item = 'Pen', price = 3;
const line = `${item} costs $${price}`;
console.log(line);

// Task 2
const name = 'Mohit';
const email = 'mohit@example.com';
const card = `${name}
${email}`;
console.log(card);

// Task 3
const stockMessage = qty => `${qty > 0 ? 'in stock' : 'sold out'}`;
console.log(stockMessage(5));
console.log(stockMessage(0));