# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: day07-actions-assertions.spec.js >> Đăng ký tham gia đấu giá tài sản thành công
- Location: tests\day07-actions-assertions.spec.js:104:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByText('Danh mục đấu giá bất động sản')

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e5]:
    - img "decor" [ref=e6]
    - img "decor" [ref=e7]
    - generic [ref=e8]:
      - link "logo" [ref=e9] [cursor=pointer]:
        - /url: /
        - img "logo" [ref=e10]
      - heading "Nền tảng đấu giá trực tuyến VNA" [level=2] [ref=e11]
      - paragraph [ref=e12]: Tham gia dễ dàng, sở hữu nhanh chóng!
    - img "auth image" [ref=e13]
  - generic [ref=e16]:
    - heading "Đăng nhập" [level=1] [ref=e17]
    - generic [ref=e18]:
      - generic [ref=e19] [cursor=pointer]:
        - img [ref=e20]
        - generic [ref=e22]: Cá nhân
      - generic [ref=e23] [cursor=pointer]:
        - img [ref=e24]
        - generic [ref=e26]: Doanh nghiệp
    - generic [ref=e27]:
      - generic [ref=e28]:
        - generic [ref=e29]: Số điện thoại/email
        - textbox "Nhập số điện thoại hoặc email" [ref=e32] [cursor=pointer]
      - generic [ref=e33]:
        - generic [ref=e34]: Mật khẩu
        - generic [ref=e35] [cursor=pointer]:
          - textbox "Nhập mật khẩu" [ref=e37]
          - img [ref=e39]
      - button "Đăng nhập" [ref=e42] [cursor=pointer]:
        - generic [ref=e43]: Đăng nhập
      - generic [ref=e44]:
        - link "Quên mật khẩu?" [ref=e45] [cursor=pointer]:
          - /url: /forgot-password?type=personal
        - generic [ref=e46]:
          - text: Chưa có tài khoản?
          - link "Đăng ký" [ref=e47] [cursor=pointer]:
            - /url: /sign-up
      - generic [ref=e50]: Hoặc tiếp tục với
    - generic [ref=e52]:
      - generic [ref=e53] [cursor=pointer]:
        - img [ref=e54]
        - generic [ref=e59]: Google
      - generic [ref=e60] [cursor=pointer]:
        - img "VNeID" [ref=e61]
        - generic [ref=e62]: VNeID
```

# Test source

```ts
  19  |  *    .toHaveURL(/.../) URL dung
  20  |  *  -> Diem manh: Playwright TU DONG DOI (auto-wait) den khi dieu kien dung,
  21  |  *     nen ban KHONG can dung waitForTimeout (sleep cung).
  22  |  * ============================================================
  23  |  */
  24  | import { test, expect } from '@playwright/test';
  25  | 
  26  | // test('dang nhap thanh cong vao SauceDemo', async ({ page }) => {
  27  | //   await page.goto('https://www.saucedemo.com');
  28  | //
  29  | //   // ACTIONS: dien user/pass roi bam Login
  30  | //   await page.getByPlaceholder('Username').fill('standard_user');
  31  | //   await page.getByPlaceholder('Password').fill('secret_sauce');
  32  | //   await page.getByRole('button', { name: 'Login' }).click();
  33  | //
  34  | //   // ASSERTIONS: vao duoc trang san pham
  35  | //   await expect(page).toHaveURL(/inventory/);
  36  | //   await expect(page.getByText('Products')).toBeVisible();
  37  | // });
  38  | //
  39  | // test('dang nhap that bai hien thong bao loi', async ({ page }) => {
  40  | //   await page.goto('https://www.saucedemo.com');
  41  | //
  42  | //   await page.getByPlaceholder('Username').fill('standard_user');
  43  | //   await page.getByPlaceholder('Password').fill('sai_mat_khau');
  44  | //   await page.getByRole('button', { name: 'Login' }).click();
  45  | //
  46  | //   // Mong doi: hien thong bao loi (Playwright tu doi thong bao xuat hien)
  47  | //   await expect(page.getByText(/Username and password do not match/)).toBeVisible();
  48  | // });
  49  | //
  50  | // /*
  51  | //  * BAI TAP NGAY 7:
  52  | //  * TODO 1: Viet test cho user 'locked_out_user' / 'secret_sauce' -> mong doi
  53  | //  *         thong bao chua chu "locked out".
  54  | //  * TODO 2: Sau khi dang nhap thanh cong, them 1 san pham vao gio:
  55  | //  *         await page.getByRole('button', { name: 'Add to cart' }).first().click();
  56  | //  *         roi kiem tra so tren icon gio hang = '1':
  57  | //  *         await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  58  | //  *
  59  | //  * Loi giai: tests/solutions/day07-actions-assertions.spec.js
  60  | //  */
  61  | //
  62  | // //TODO 1
  63  | // test('login thất bại, hiện tbao lỗi', async ({ page }) => {
  64  | //   await page.goto('https://test-auction.tamvietgroup.vn/login');
  65  | //   await page.getByPlaceholder('Nhập số điện thoại hoặc email').fill('taikhoandemo2@gmail.com');
  66  | //   await page.getByPlaceholder('Nhập mật khẩu').fill('sai_mat_khau');
  67  | //   await page.getByRole('button', {name : 'Đăng nhập'}).click();
  68  | // // Đợi popup xuất hiện rồi kiểm tra text
  69  | //   await page.waitForSelector('#swal2-html-container', { visible: true });
  70  | //   await expect(page.getByText('Cảnh báo').nth(0)).toBeVisible();
  71  | //   await expect(page.getByText('Tên đăng nhập hoặc mật khẩu không chính xác').nth(1)).toBeVisible(); // nth(1) vì có 2 phần tử giống nhau, lấy phần tử thứ 2
  72  | // })
  73  | //
  74  | // //TODO 2: Kiểm tra tài khoản bị khóa sau khi nhập sai 5 lần (case này vẫn đang lỗi)
  75  | // test('nhập sai 5 lần, tài khoản bị khóa', async ({ page }) => {
  76  | //   await page.goto('https://test-auction.tamvietgroup.vn/login');
  77  | //
  78  | //   for (let i = 0; i < 5; i++) {
  79  | //     await page.getByPlaceholder('Nhập số điện thoại hoặc email').fill('taikhoandemo1@gmail.com');
  80  | //     await page.getByPlaceholder('Nhập mật khẩu').fill('sai_mat_khau');
  81  | //     await page.getByRole('button', { name: 'Đăng nhập' }).click();
  82  | //
  83  | //     await page.waitForSelector('#swal2-html-container', { state: 'visible' });
  84  | //
  85  | //     if (i < 4) {
  86  | //       const closeButton = page.locator('.swal2-confirm');
  87  | //       await closeButton.click();
  88  | //       await page.locator('#swal2-html-container').waitFor({ state: 'hidden' });
  89  | //     }
  90  | //   }
  91  | //   await expect(page.locator('#swal2-html-container')).toContainText('Tài khoản của bạn tạm thời bị khóa do nhập sai thông tin đăng nhập quá 5 lần. Vui lòng thử lại sau 3 phút.');
  92  | // });
  93  | 
  94  | // // TODO 3: Kiểm tra đăng nhập thành công
  95  | // test('đăng nhập thành công', async ({ page }) => {
  96  | //     await page.goto('https://stg2-auction.tamvietgroup.vn/login');
  97  | //     await page.getByPlaceholder('Nhập số điện thoại hoặc email').fill('taikhoandemo1@gmail.com');
  98  | //     await page.getByPlaceholder('Nhập mật khẩu').fill('Abc@1234');
  99  | //     await page.getByRole('button', { name: 'Đăng nhập' }).click();
  100 | //     await expect(page).toHaveURL('https://stg2-auction.tamvietgroup.vn/');
  101 | // });
  102 | 
  103 | //TODO 4: Kiểm tra đăng nhập -> đăng ký thành công tài sản
  104 | test('Đăng ký tham gia đấu giá tài sản thành công', async ({ page }) => {
  105 |   await page.goto('https://stg2-auction.tamvietgroup.vn/login');
  106 |   await page
  107 |       .getByPlaceholder('Nhập số điện thoại hoặc email')
  108 |       .fill('taikhoandemo21@gmail.com');
  109 |   await page
  110 |       .getByPlaceholder('Nhập mật khẩu')
  111 |       .fill('Abc@1234');
  112 |   await page
  113 |       .getByRole('button', { name: 'Đăng nhập' })
  114 |       .click();
  115 |   await expect(page).toHaveURL('https://stg2-auction.tamvietgroup.vn/');
  116 |   console.log("Đăng nhập thành công", await page.url());
  117 | 
  118 |   // ===== 2. Mở dropdown danh mục tài sản =====
> 119 |   await page.getByText('Danh mục đấu giá bất động sản').click();
      |                                                         ^ Error: locator.click: Test timeout of 30000ms exceeded.
  120 |   console.log("Đã mở dropdown danh mục tài sản");
  121 | 
  122 |   // Chọn phân he
  123 |   await page.getByRole('link', { name: 'Tài sản khác' }).first().click();
  124 | 
  125 |   // ===== 3. Verify đã sang màn danh sách tài sản =====
  126 |   await expect(page).not.toHaveURL(/taisankhac?groupStatus=90/);
  127 |   console.log("Đã truy cập thành công danh sách tài sản khác");
  128 | 
  129 |   // ===== 4. Chọn tài sản còn hạn đăng ký =====
  130 |   const assetItem = page
  131 |       .getByText('Hết hạn đăng ký sau:')
  132 |       .first();
  133 | 
  134 |   await expect(assetItem).toBeVisible();
  135 |   await assetItem.click();
  136 |   console.log("Đã chọn tài sản còn hạn đăng ký");
  137 | 
  138 |   // ===== 5. Verify màn chi tiết tài sản =====
  139 |   const registerButton = page.getByRole('button', {
  140 |     name: 'Đăng ký đấu giá'
  141 |   });
  142 |   await expect(registerButton).toBeVisible();
  143 | 
  144 |   // ===== 6. Mở popup quy chế =====
  145 |   await registerButton.click();
  146 |   console.log("Đã mở popup quy chế đấu giá");
  147 |   await expect(
  148 |       page.getByText('Quy chế đấu giá')
  149 |   ).toBeVisible();
  150 | 
  151 |   // ===== 7. Kiểm tra checkbox và nút xác nhận =====
  152 |   const checkbox = page.locator('#read');
  153 | 
  154 |   const confirmButton = page.getByRole('button', {
  155 |     name: 'XÁC NHẬN'
  156 |   });
  157 | 
  158 |   await expect(checkbox).toBeVisible();
  159 | 
  160 |   // Tick checkbox lần đầu
  161 |   await checkbox.check();
  162 |   console.log("Đã tick checkbox lần đầu");
  163 | 
  164 |   // ===== 8. Nếu nút vẫn disable => hệ thống yêu cầu scroll =====
  165 |   if (await confirmButton.isDisabled()) {
  166 | 
  167 |     console.log(
  168 |         'Nút xác nhận đang disable, thực hiện scroll quy chế...'
  169 |     );
  170 | 
  171 |     const regulationContent = page.locator('.modal-body');
  172 | 
  173 |     await regulationContent.evaluate((el) => {
  174 |       el.scrollTop = el.scrollHeight;
  175 |     });
  176 | 
  177 |     // Tick lại checkbox sau khi scroll
  178 |     await checkbox.check();
  179 |     console.log("Đã tick checkbox lần 2 sau khi scroll");
  180 |   }
  181 | 
  182 |   // ===== 9. Verify nút xác nhận đã enable =====
  183 |   await expect(confirmButton).toBeEnabled();
  184 | 
  185 |   // ===== 10. Xác nhận đăng ký =====
  186 |   await confirmButton.click();
  187 |   console.log("Đã click xác nhận đăng ký");
  188 | 
  189 |   // ===== 11. Verify popup đăng ký thành công =====
  190 |   await expect(
  191 |       page.getByText(
  192 |           'Chúng tôi đã nhận được yêu cầu đăng ký tham gia đấu giá tài sản'
  193 |       )
  194 |   ).toBeVisible();
  195 |   console.log("Đăng ký tham gia đấu giá tài sản thành công");
  196 | });
  197 | 
  198 | 
```