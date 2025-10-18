// dom.js

export function createElement(tag, props = {}, ...children) {
  const element = document.createElement(tag);

  // Gán các thuộc tính (props) cho element
  Object.entries(props).forEach(([key, value]) => {
    if (key === 'class') {
      element.className = value;
    } else if (key === 'text') {
      element.textContent = value;
    } else if (key.startsWith('on') && typeof value === 'function') {
      // Hỗ trợ gán sự kiện, ví dụ: onClick
      element.addEventListener(key.substring(2).toLowerCase(), value);
    } else {
      // Các thuộc tính khác như src, alt, id,...
      element.setAttribute(key, value);
    }
  });

  // Thêm các phần tử con (children)
  children.forEach(child => {
    if (child instanceof Node) {
      element.appendChild(child);
    } else if (child !== null && child !== undefined) {
      // Nếu child là chuỗi hoặc số, tạo text node
      element.appendChild(document.createTextNode(String(child)));
    }
  });

  return element;
}