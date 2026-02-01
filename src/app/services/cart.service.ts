// cart.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // 建立一個數組來存放購物車裡的品項
  items: any[] = [];

  constructor() {}

  // 1. 加入購物車
  addToCart(product: any) {
    this.items.push(product);
    console.log('當前購物車內容：', this.items);
  }

  // 2. 取得購物車清單
  getItems() {
    return this.items;
  }

  // 3. 計算總金額
  getTotalPrice() {
    return this.items.reduce((total, item) => total + item.price, 0);
  }

  // 4. 清空購物車
  clearCart() {
    this.items = [];
    return this.items;
  }
  
  // 5. 取得商品總數量 (可以用來顯示在圖示旁邊的小紅點)
  getCartCount() {
    return this.items.length;
  }

  // 移除單一商品
  removeFromCart(index: number) {
  // 使用 splice 根據位置刪除 1 個項目
  this.items.splice(index, 1);
  console.log('剩餘商品：', this.items);
}

}