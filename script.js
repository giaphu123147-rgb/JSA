// in ra màn hình
console.log("Hello, World!");

// khai báo biến
// let <tên biến> = <giá trị>
// let age = 20;

// kiểu dữ liệu là gì?
// integer : số nguyên thuộc z
// float : số thập phân thuộc Q
// string : chuỗi "lam" 'phu' , 'ư khang'
// boolean : true, false
// list: danh sách
// let danhsachlopJSA09 = [];
// null && undefined && "":
// "": rỗng được coi là có giá trị
// null:
// [1,2,3,4,5,6,7,4] : tìm số 9 :undefined
// object: Đối tượng {}
// let danhsachlopJSA09_1 = { key: [] }

// Toán tử (Operation) : cộng trừ nhân chia

// let name = "phu";
// let age = 14;
// console.log(age + 5);
// console.log(age - 5);
// console.log(age * 5);
// console.log(age / 5);
// console.log(name);

// đặt tên biến : caml case myFullName
let isPrimeNumber = false; // sử dụng trong boolean

// for loop
// for (start, end, step)
for (let abc = 0; abc <= 5; abc++) {
  console.log(abc);
}
let danhsachlopJSA09 = ["lam", "phu", "phu khang", "minh khang"];
// danhsachlopJSA09.length : độ dài của mảng
// i : vị trí trong danh sách
// tên danhsachlopJSA09[i] : lấy ra giá trị trong danh sách
for (let i = 0; i < danhsachlopJSA09.length; i++) {
  console.log(danhsachlopJSA09[i]);
}

console.log(danhsachlopJSA09[0]); // lam
console.log(danhsachlopJSA09[1]); // phu
console.log(danhsachlopJSA09[2]); // phu khang
console.log(danhsachlopJSA09[3]); // minh khang

// làm bài tập vd
let name = " phu";
let age = 14;
console.log("tên:" + name + ", tuổi: " + age + " tuổi.");
console.log("tuổi: " + age + " tuổi.");

let integer = 10;
console.log("10+5=" + (integer + 5)); // 15

let n = 5;
for (let i = 5; i <= n; i++) {
  console.log(i);
}

let n1 = 5;
for (let i = 1; i <= 15; i++) {
  console.log(i);
}
//

///////////////////////////////////////////// function: tái sử dụng code////////////////////////////
// 1. ko trả về, ko tham số
// function <tên hàm> (){
//     <code>
// VD
function sayHello() {
  console.log("Hello");
}
sayHello();

// 2. có trả về, ko tham số
// function <tên hàm> (<tham số>) {
//   <code>
//   return <value
// VD
function getRandomNumber() {
  return Math.random(); // Trả về số ngẫu nhiên
  // return "hi my name is phu"
  // return 1
}
let numberRandom = getNumber();
console.log(n);

// 3. ko trả về, có tham số
// function <tên hàm> () {
//   <code>
// VD
function printName(abc) {
  console.log("ten: ", abc);
}
let name_1 = "Phu";
printName(name_1);
console.log(name_1);

// 4. có trả về, có tham số
// function <tên hàm> (<tham số>) {
//   <code>
//   return <value>
// VD
function sumTwoNumber(a, b) {
  return a + b;
}
let result = sumTwoNumber(5, 7);
console.log(result);

///////////////////////////////////////////// ES6+ : vài nâng cao ////////////////////////////
let numberTest = 5;
console.log("number: " + numberTest + " belong to integer"); // traditional
console.log(`Number ${numberTest} belong to integer`); // recom

function hello(name) {
  console.log(`hello ${name}`);
  console.log(`hello ${name}`);
}
let hello = hello("phu");

let hello = (name, age) => `hello ${name} ${age}`;
console.log(hello("phu", 20));
