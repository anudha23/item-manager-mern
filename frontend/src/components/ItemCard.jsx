import { Link } from "react-router-dom";

function ItemCard({ item, onDelete }) {
  const isDiscounted = item.discountPercentage > 0;
  const discountedPrice = isDiscounted 
    ? (item.price * (1 - item.discountPercentage / 100)).toFixed(2)
    : item.price.toFixed(2);

  return (
    <div className="card">
      <div className="card-image-wrapper">
        <img
          src={item.imageUrl || "https://via.placeholder.com/400x220?text=Item"}
          alt={item.name}
          className="card-image"
        />
        {isDiscounted && (
          <span className="badge-discount">-{item.discountPercentage}%</span>
        )}
      </div>
      
      <div className="card-content">
        <span className="badge-category">{item.category}</span>
        <h3>{item.name}</h3>
        {item.materialType && (
          <p className="card-meta">Material Type: {item.materialType}</p>
        )}
        
        <div className="card-pricing">
          <span className="price-current">${discountedPrice}</span>
          {isDiscounted && (
            <span className="price-original">${item.price.toFixed(2)}</span>
          )}
        </div>
        
        <p className="card-description">{item.description}</p>
        
        <div className="card-actions">
          <Link className="btn secondary" to={`/edit-item/${item._id}`}>Edit</Link>
          <button className="btn danger" onClick={() => onDelete(item._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ItemCard;