// Task 1
const settings = {
  theme: "dark"
};

settings.theme = "light";
console.log(settings.theme);

try {
  settings = { theme: "blue" };
} catch (err) {
  console.log(err.name);
  console.log(err.message);
}
//----------------------------------------
// Task 2
const fns = [];
for (let i = 0; i < 3; i++) {
  fns.push(() => i);
}
console.log(fns.map(fn => fn()));

//----------------------------------------
// Task 3
if (true) {
  let secret = "hidden inside block";
  console.log(secret);
}

try {
  console.log(secret);
} catch (err) {
  console.log(err.name);
  console.log(err.message);
}