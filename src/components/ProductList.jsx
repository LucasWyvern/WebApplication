import { useState } from 'react';
import ProductCard from './ProductCard';
import { formatCurrency } from '../utils/formatCurrency';

const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: 'Tai nghe Bluetooth Sony WH-CH520',
    price: 1190000,
    description: 'Tai nghe không dây pin 50 giờ, hỗ trợ sạc nhanh và kết nối đa điểm.',
    category: 'Thiết bị âm thanh',
  },
  {
    id: 2,
    name: 'Bàn phím cơ Keychron K2',
    price: 1850000,
    description: 'Bàn phím cơ layout 75%, kết nối Bluetooth/USB-C tương thích Windows & macOS.',
    category: 'Phụ kiện máy tính',
  },
  {
    id: 3,
    name: 'Chuột không dây Logitech MX Anywhere 3S',
    price: 1690000,
    description: 'Cảm biến 8000 DPI, cuộn MagSpeed siêu êm, dùng được trên nhiều bề mặt.',
    category: 'Phụ kiện máy tính',
  },
  {
    id: 4,
    name: 'Áo thun Cotton Oversize Basic',
    price: 249000,
    description: 'Chất liệu 100% cotton thoáng mát, co giãn nhẹ, phù hợp mặc hằng ngày.',
    category: 'Thời trang',
  },
  {
    id: 5,
    name: 'Bình giữ nhiệt Lock&Lock 500ml',
    price: 320000,
    description: 'Inox 304 cao cấp, giữ nóng/lạnh lên đến 12 giờ, nắp chống tràn tiện lợi.',
    category: 'Đồ gia dụng',
  },
  {
    id: 6,
    name: 'Balo Laptop Chống Nước 15.6 inch',
    price: 540000,
    description: 'Ngăn chống sốc dày dặn, vải trượt nước bền bỉ, nhiều ngăn chứa gọn gàng.',
    category: 'Phụ kiện thời trang',
  },
];

function ProductList() {
  const [selectedIds, setSelectedIds] = useState([]);

  const handleToggleProduct = (productId) => {
    setSelectedIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const handleClearSelection = () => {
    setSelectedIds([]);
  };

  const selectedProducts = SAMPLE_PRODUCTS.filter((product) =>
    selectedIds.includes(product.id),
  );
  const totalAmount = selectedProducts.reduce(
    (sum, product) => sum + product.price,
    0,
  );

  return (
    <section className="shopping-section">
      <h1>Danh sách Sản phẩm</h1>
      <p className="shopping-hint">
        Nhấn chuột vào từng sản phẩm bên dưới để chọn hoặc bỏ chọn.
      </p>

      <div className="summary-bar">
        <button type="button" className="total-button">
          Tổng tiền đã chọn: {formatCurrency(totalAmount)} ({selectedProducts.length} sản phẩm)
        </button>
        {selectedProducts.length > 0 && (
          <button
            type="button"
            className="reset-button"
            onClick={handleClearSelection}
          >
            Bỏ chọn tất cả
          </button>
        )}
      </div>

      <div className="product-grid">
        {SAMPLE_PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            description={product.description}
            category={product.category}
            isSelected={selectedIds.includes(product.id)}
            onSelect={() => handleToggleProduct(product.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
