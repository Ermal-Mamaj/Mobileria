import { Link } from 'react-router-dom';
import ImageSlot from './ImageSlot.jsx';
import Icon from './Icon.jsx';
import './ProductCard.css';

// A product as it sits in a grid or carousel. Pass `to` to make it a link
// (Home → the product's room), or `onOpen` to make it a button (a room page
// opens the product's photos in place).
export default function ProductCard({ product, to, onOpen, showRoom = false, photoCount = 0, className = '' }) {
  const badge = product.badge;
  const body = (
    <>
      <div className="product-card__image">
        <ImageSlot src={product.image_url} placeholder="Foto" alt={product.name} sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw" />
        {badge && <span className="product-card__badge">{badge}</span>}
        {photoCount > 1 && (
          <span className="product-card__count">
            <Icon name="photos" /> {photoCount}
          </span>
        )}
      </div>
      <div className="product-card__body">
        {showRoom && product.category_name && <p className="product-card__room">{product.category_name}</p>}
        <h3 className="product-card__name">{product.name}</h3>
        {product.material && <p className="product-card__material">{product.material}</p>}
      </div>
    </>
  );

  if (to) {
    return <Link to={to} className={`product-card ${className}`}>{body}</Link>;
  }
  return (
    <button type="button" className={`product-card ${className}`} onClick={onOpen}>
      {body}
    </button>
  );
}
