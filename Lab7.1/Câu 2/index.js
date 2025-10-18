// index.js

import { Product } from './Product.js';

const products = [
  new Product('Latte Almond', 59000, 'https://i.imgur.com/gK2xApX.png'),
  new Product('Latte Caramel', 59000, 'https://i.imgur.com/Qj1nJ5i.png'),
  new Product('Latte Hazelnut', 59000, 'https://i.imgur.com/k2E0d5v.png'),
  new Product('Latte Coconut', 59000, 'https://i.imgur.com/aJHpS8L.png'),
  new Product('Latte Bạc Xỉu', 49000, 'https://i.imgur.com/3Z4Tz7C.png'),
  new Product('Latte Classic', 55000, 'https://i.imgur.com/6XzY6Xh.png')
];

const productListContainer = document.getElementById('product-list');

// Xóa nội dung cũ để tránh lặp lại nếu script chạy nhiều lần
productListContainer.innerHTML = '';

// Duyệt qua mảng và thêm từng phần tử DOM vào container
products.forEach(product => {
  const productElement = product.render(); // phương thức render() giờ trả về một element
  productListContainer.appendChild(productElement);
});