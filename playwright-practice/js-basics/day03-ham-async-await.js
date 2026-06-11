// HÀM & ARROW FUNCTION
function tinhTong(a, b) {
  return a + b;
} // hàm thường
// let nhan = (a,b) => a * b; // arrow function viết ngắn

let nhan = (a,b) => `Kết quả bằng ${a*b}`;
console.log(nhan(4,5));

// ARROW FUNCTION async/ await- Chờ việc cần thời gian
async function chayTest1(){
    await page.goto('https://stg2-auction.tamvietgroup.vn/'); // Đợi trang mở xong
    await page.getByRole('button', {name: 'Đăng nhập'}).click();
}

// ví dụ
function thoiGianCho (giay){
    return new Promise((resolve) => setTimeout(resolve, giay * 1000));
}
async function chayTest2(){
    console.log("Mo trang");
    await thoiGianCho(1); // đợi 1 giây
    console.log("Kiem tra tieu de");
    await thoiGianCho(1); // đợi 1 giây
    console.log("Hoan tat");
}
chayTest2();

