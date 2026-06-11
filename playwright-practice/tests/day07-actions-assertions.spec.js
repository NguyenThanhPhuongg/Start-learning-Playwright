/*
 * ============================================================
 *  NGAY 7 - ACTIONS (thao tac) + WEB-FIRST ASSERTIONS (kiem tra)
 * ============================================================
 *  Chay: npx playwright test tests/day07-actions-assertions.spec.js --ui
 *
 *  ACTIONS hay dung:
 *    .click()          bam
 *    .fill('text')     dien o nhap (xoa cu, go moi) - nen dung
 *    .check()          tick checkbox
 *    .selectOption()   chon trong dropdown
 *    .press('Enter')   nhan phim
 *
 *  WEB-FIRST ASSERTIONS (luon co `await expect(...)`):
 *    .toBeVisible()    dang hien thi
 *    .toHaveText('x')  co dung text
 *    .toHaveValue('x') o nhap co dung gia tri
 *    .toHaveCount(n)   co dung so luong
 *    .toHaveURL(/.../) URL dung
 *  -> Diem manh: Playwright TU DONG DOI (auto-wait) den khi dieu kien dung,
 *     nen ban KHONG can dung waitForTimeout (sleep cung).
 * ============================================================
 */
import { test, expect } from '@playwright/test';

test('dang nhap thanh cong vao SauceDemo', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  // ACTIONS: dien user/pass roi bam Login
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // ASSERTIONS: vao duoc trang san pham
  await expect(page).toHaveURL(/inventory/);
  await expect(page.getByText('Products')).toBeVisible();
});

test('dang nhap that bai hien thong bao loi', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('sai_mat_khau');
  await page.getByRole('button', { name: 'Login' }).click();

  // Mong doi: hien thong bao loi (Playwright tu doi thong bao xuat hien)
  await expect(page.getByText(/Username and password do not match/)).toBeVisible();
});

/*
 * BAI TAP NGAY 7:
 * TODO 1: Viet test cho user 'locked_out_user' / 'secret_sauce' -> mong doi
 *         thong bao chua chu "locked out".
 * TODO 2: Sau khi dang nhap thanh cong, them 1 san pham vao gio:
 *         await page.getByRole('button', { name: 'Add to cart' }).first().click();
 *         roi kiem tra so tren icon gio hang = '1':
 *         await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
 *
 * Loi giai: tests/solutions/day07-actions-assertions.spec.js
 */

//TODO 1
test('login thất bại, hiện tbao lỗi', async ({ page }) => {
  await page.goto('https://test-auction.tamvietgroup.vn/login');
  await page.getByPlaceholder('Nhập số điện thoại hoặc email').fill('taikhoandemo2@gmail.com');
  await page.getByPlaceholder('Nhập mật khẩu').fill('sai_mat_khau');
  await page.getByRole('button', {name : 'Đăng nhập'}).click();
// Đợi popup xuất hiện rồi kiểm tra text
  await page.waitForSelector('#swal2-html-container', { visible: true });
  await expect(page.getByText('Cảnh báo').nth(0)).toBeVisible();
  await expect(page.getByText('Tên đăng nhập hoặc mật khẩu không chính xác').nth(1)).toBeVisible(); // nth(1) vì có 2 phần tử giống nhau, lấy phần tử thứ 2
})

//TODO 2: Kiểm tra tài khoản bị khóa sau khi nhập sai 5 lần (case này vẫn đang lỗi)
test('nhập sai 5 lần, tài khoản bị khóa', async ({ page }) => {
  await page.goto('https://test-auction.tamvietgroup.vn/login');

  for (let i = 0; i < 5; i++) {
    await page.getByPlaceholder('Nhập số điện thoại hoặc email').fill('taikhoandemo1@gmail.com');
    await page.getByPlaceholder('Nhập mật khẩu').fill('sai_mat_khau');
    await page.getByRole('button', { name: 'Đăng nhập' }).click();

    await page.waitForSelector('#swal2-html-container', { state: 'visible' });

    if (i < 4) {
      const closeButton = page.locator('.swal2-confirm');
      await closeButton.click();
      await page.locator('#swal2-html-container').waitFor({ state: 'hidden' });
    }
  }
  await expect(page.locator('#swal2-html-container')).toContainText('Tài khoản của bạn tạm thời bị khóa do nhập sai thông tin đăng nhập quá 5 lần. Vui lòng thử lại sau 3 phút.');
});

// TODO 3: Kiểm tra đăng nhập thành công
test('đăng nhập thành công', async ({ page }) => {
    await page.goto('https://stg2-auction.tamvietgroup.vn/login');
    await page.getByPlaceholder('Nhập số điện thoại hoặc email').fill('taikhoandemo1@gmail.com');
    await page.getByPlaceholder('Nhập mật khẩu').fill('Abc@1234');
    await page.getByRole('button', { name: 'Đăng nhập' }).click();
    await expect(page).toHaveURL('https://stg2-auction.tamvietgroup.vn/');
});

//TODO 4: Kiểm tra đăng nhập -> đăng ký thành công tài sản
test('Đăng ký tham gia đấu giá tài sản thành công', async ({ page }) => {
  await page.goto('https://stg2-auction.tamvietgroup.vn/login');
  await page
      .getByPlaceholder('Nhập số điện thoại hoặc email')
      .fill('taikhoandemo21@gmail.com');
  await page
      .getByPlaceholder('Nhập mật khẩu')
      .fill('Abc@1234');
  await page
      .getByRole('button', { name: 'Đăng nhập' })
      .click();
  await expect(page).toHaveURL('https://stg2-auction.tamvietgroup.vn/');
  console.log("Đăng nhập thành công", await page.url());

  // ===== 2. Mở dropdown danh mục tài sản =====
  await page.getByText('Danh mục đấu giá bất động sản').click();
  console.log("Đã mở dropdown danh mục tài sản");

  // Chọn phân he
  await page.getByRole('link', { name: 'Tài sản khác' }).first().click();

  // ===== 3. Verify đã sang màn danh sách tài sản =====
  await expect(page).not.toHaveURL(/taisankhac?groupStatus=90/);
  console.log("Đã truy cập thành công danh sách tài sản khác");

  // ===== 4. Chọn tài sản còn hạn đăng ký =====
  const assetItem = page
      .getByText('Hết hạn đăng ký sau:')
      .first();

  await expect(assetItem).toBeVisible();
  await assetItem.click();
  console.log("Đã chọn tài sản còn hạn đăng ký");

  // ===== 5. Verify màn chi tiết tài sản =====
  const registerButton = page.getByRole('button', {
    name: 'Đăng ký đấu giá'
  });
  await expect(registerButton).toBeVisible();

  // ===== 6. Mở popup quy chế =====
  await registerButton.click();
  console.log("Đã mở popup quy chế đấu giá");
  await expect(
      page.getByText('Quy chế đấu giá')
  ).toBeVisible();

  // ===== 7. Kiểm tra checkbox và nút xác nhận =====
  const checkbox = page.locator('#read');

  const confirmButton = page.getByRole('button', {
    name: 'XÁC NHẬN'
  });

  await expect(checkbox).toBeVisible();

  // Tick checkbox lần đầu
  await checkbox.check();
  console.log("Đã tick checkbox lần đầu");

  // ===== 8. Nếu nút vẫn disable => hệ thống yêu cầu scroll =====
  if (await confirmButton.isDisabled()) {

    console.log(
        'Nút xác nhận đang disable, thực hiện scroll quy chế...'
    );

    const regulationContent = page.locator('.modal-body');

    await regulationContent.evaluate((el) => {
      el.scrollTop = el.scrollHeight;
    });

    // Tick lại checkbox sau khi scroll
    await checkbox.check();
    console.log("Đã tick checkbox lần 2 sau khi scroll");
  }

  // ===== 9. Verify nút xác nhận đã enable =====
  await expect(confirmButton).toBeEnabled();

  // ===== 10. Xác nhận đăng ký =====
  await confirmButton.click();
  console.log("Đã click xác nhận đăng ký");

  // ===== 11. Verify popup đăng ký thành công =====
  await expect(
      page.getByText(
          'Chúng tôi đã nhận được yêu cầu đăng ký tham gia đấu giá tài sản'
      )
  ).toBeVisible();
  console.log("Đăng ký tham gia đấu giá tài sản thành công");
});

