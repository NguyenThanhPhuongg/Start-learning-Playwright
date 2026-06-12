/*
 * ============================================================
 *  PAGE OBJECT MODEL (POM) - trang Login cua SauceDemo
 * ============================================================
 *  Y tuong POM: gom moi thao tac & locator cua MOT trang vao 1 class.
 *  -> Test doc nhu tieng nguoi, va khi giao dien doi chi sua 1 cho.
 *  Tai lieu: https://playwright.dev/docs/pom
 * ============================================================
 */
import {expect, test} from "@playwright/test";

export class LoginPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    // Khai bao locator 1 lan, dung lai nhieu noi
    this.oUsername = page.getByPlaceholder('Nhập số điện thoại hoặc email');
    this.oPassword = page.getByPlaceholder('Nhập mật khẩu');
    this.nutLogin = page.getByRole('button', { name: 'Đăng nhập' });
    // this.thongBaoLoi = page.locator('[data-test="error"]');
    this.thongBaoLoi = page.getByText('Tên đăng nhập hoặc mật khẩu không chính xác').nth(1);
  }

  // Mo trang dang nhap
  async moTrang() {
    await this.page.goto('https://stg2-auction.tamvietgroup.vn/login');
  }

  // Mot ham gom ca 3 buoc dang nhap
  async dangNhap(username, password) {
    await this.oUsername.fill(username);
    await this.oPassword.fill(password);
    await this.nutLogin.click();
  }

  //Ham kiem tra loi, truyen vao doan text mong doi trong thong bao loi
  async kiemTraLoi(message) {
    await expect(this.page.locator('p.text-danger')).toContainText(message);
    console.log("Đã check text phía dưới ô textbox")
    await expect(this.page.locator('#swal2-html-container')).toContainText(message);
    console.log("Đã check text trong popup")
  }
}
