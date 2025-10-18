// product.js

import { createElement } from './dom.js'; // Import hàm tiện ích

export class Product {
  // constructor và getFormattedPrice không thay đổi
  constructor(name, price, imageUrl) {
    this.name = name;
    this.price = price;
    this.imageUrl = imageUrl;
  }

  getFormattedPrice() {
    return new Intl.NumberFormat('vi-VN').format(this.price) + ' đ';
  }

  /**
   * Cập nhật: Trả về một HTMLElement để hiển thị sản phẩm,
   * được tạo bằng hàm createElement.
   */
  render() {
    // Cấu trúc lồng nhau của các lời gọi hàm createElement
    // tương ứng với cấu trúc HTML của thẻ sản phẩm.
    return createElement('div', { class: 'product-card' },
      createElement('div', { class: 'product-image-container' },
        createElement('img', {
          class: 'product-image',
          src: this.imageUrl,
          alt: this.name
        })
      ),
      createElement('h3', { class: 'product-name', text: this.name }),
      createElement('p', { class: 'product-price', text: this.getFormattedPrice() })
    );
  }
}