// 1. IF/ ELSE RẼ NHÁNH
let ketQua = 1;
ketQua = 2
if (ketQua === 1) {
  console.log("PASSED");
}else {
  console.log("FAILED");
}

// 2. MẢNG (Aray list)
const list = ["item 1", "item 2", "item3"];
console.log(list.length); // lấy số phần tử
console.log(list[0]); // lấy phần tử đầu tiên đếm từ 0

// 3. OBJECT - Dữ liệu dạng "khoá: giá trị"
const taiKhoan = {
  username: "name",
  password: "pass",
  hopLe: true,
};
console.log(taiKhoan.password);

// 4. VÒNG LẶP FOR
  // For -of
for (const i of list){
  console.log("các item bao gồm: ", i)
};
  // For i
for (let i = 0; i < list.length; i++) {
  console.log(`item gồm ${i}`);
}

// Ngoài ra còn có vòng lặp while, do-while, for-in... nhưng chưa cần thiết phải học ngay
let a = 10;
do {
  console.log(`các phần tử gồm ${a}`);
  a++;
}while (a > 10 && a < 14)

