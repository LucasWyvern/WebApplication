import { formatCurrency } from '../utils/formatCurrency';

function ProductCard(props) {
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      props.onSelect();
    }
  };

  return (
    <div
      className={`card product-card${props.isSelected ? ' selected' : ''}`}
      onClick={props.onSelect}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={props.isSelected}
    >
      <div className="product-header">
        <span className="product-category">{props.category}</span>
        {props.isSelected && <span className="selected-badge">Đã chọn</span>}
      </div>
      <h2>{props.name}</h2>
      <p className="product-price">
        <strong>Đơn giá:</strong> {formatCurrency(props.price)}
      </p>
      <p>
        <strong>Mô tả:</strong> {props.description}
      </p>
      <p>
        <strong>Loại sản phẩm:</strong> {props.category}
      </p>
    </div>
  );
}

export default ProductCard;
