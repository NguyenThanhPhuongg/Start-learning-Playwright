# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: day07-actions-assertions.spec.js >> Đăng ký tham gia đấu giá tài sản thành công
- Location: tests\day07-actions-assertions.spec.js:104:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Chúng tôi đã nhận được yêu cầu đăng ký tham gia đấu giá tài sản')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('Chúng tôi đã nhận được yêu cầu đăng ký tham gia đấu giá tài sản')

```

```yaml
- img "decor"
- img "decor"
- link "logo":
  - /url: /
  - img "logo"
- heading "Nền tảng đấu giá trực tuyến VNA" [level=2]
- paragraph: Tham gia dễ dàng, sở hữu nhanh chóng!
- img "auth image"
- heading "Đăng nhập" [level=1]
- img
- text: Cá nhân
- img
- text: Doanh nghiệp Số điện thoại/email
- textbox "Nhập số điện thoại hoặc email"
- text: Mật khẩu
- textbox "Nhập mật khẩu"
- img
- button "Đăng nhập"
- link "Quên mật khẩu?":
  - /url: /forgot-password?type=personal
- text: Chưa có tài khoản?
- link "Đăng ký":
  - /url: /sign-up
- text: Hoặc tiếp tục với
- img
- text: Google
- img "VNeID"
- text: VNeID
```

# Test source

```ts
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
  119 |   await page.getByText('Danh mục đấu giá bất động sản').click();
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
> 194 |   ).toBeVisible();
      |     ^ Error: expect(locator).toBeVisible() failed
  195 |   console.log("Đăng ký tham gia đấu giá tài sản thành công");
  196 | });
  197 | 
  198 | 
```