import { Link } from 'react-router-dom';

export const products = [
  {
    id: 1,
    title: 'iPhone 15',
    description: 'Latest Apple smartphone with A17 chip.',
    rating: 4.7,
    thumbnail: 'https://cdn.dummyjson.com/product-images/1/thumbnail.jpg'
  },
  {
    id: 2,
    title: 'Samsung Galaxy S23',
    description: 'Flagship Samsung phone with great camera.',
    rating: 4.6,
    thumbnail: 'https://cdn.dummyjson.com/product-images/2/thumbnail.jpg'
  }
];

function Product() {
  return (
    <div>
      <h1>All Products</h1>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            style={{
              textDecoration: 'none',
              border: '1px solid #ccc',
              padding: '10px',
              borderRadius: '8px',
              width: '200px',
              textAlign: 'center',
              color: 'black',
            }}
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              style={{ width: '100%', height: '150px', objectFit: 'cover' }}
            />
            <h3>{product.title}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Product;
