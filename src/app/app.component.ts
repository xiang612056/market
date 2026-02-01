import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CartService } from './services/cart.service';
import { CommonModule} from "@angular/common";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  today = new Date();
  title = '潘の餃子';
  get items() {
    return this.cartService.getItems();
  }
  dumpling0= { name: '韭菜水餃', price: 200 };
  dumpling1 = { name: '高麗菜水餃', price: 200 };
  dumpling2 = { name: '玉米水餃', price: 200 };
  dumpling3 = { name: '混搭水餃', price: 200 };


  constructor(public cartService: CartService) {} 

  addToCart(item: any) {
    this.cartService.addToCart(item);
    console.log('已加入購物車:', item);
  }

  remove(index: number) {
  this.cartService.removeFromCart(index);
}

  // app.component.ts

checkout() {
  const total = this.cartService.getTotalPrice();
  
  // 💡 這裡請務必填寫你「實際在 IG 上看到的 ID」
  const yourIGid = 'pan2025.9.10'; 
  const igUrl = `https://ig.me/m/${yourIGid}`;

  if (this.cartService.getCartCount() === 0) {
    alert('購物車還是空的喔！');
    return;
  }

  // 彈出確認視窗，避免誤觸
  if (confirm(`
    總金額為 $${total}，準備前往 IG 訂購嗎？
    直接傳送截圖就好嘍～會有專人回覆
  `)) {
    // 使用這種方式開啟，在手機上比較容易觸發 IG App
    const link = document.createElement('a');
    link.href = igUrl;
    link.target = '_blank';
    link.click();
  }
}
}


