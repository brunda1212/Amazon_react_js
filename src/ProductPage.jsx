import { useParams } from 'react-router-dom';
import { products } from './Product';
function ProductPage() {
  const { id } = useParams();

  // Coerce ID to string or use == to avoid type mismatch
  const product = products.find((p) => String(p.id) === id);


  return (
    <div style={{textAlign:"center",display:"flex",alignItems:"center",justifyContent:"center",}}>
   
      <div style={{ textAlign: 'center', padding: '20px',backgroundColor:"gray",margin:"10px",borderRadius:"5px"}}>
      <h1>{product.title}</h1>
      <img 
        src={product.thumbnail}
        
        style={{ width: '300px', height: 'auto',borderRadius: '10px' }}
      />
      
      <p>{product.description}</p>
      <p style={{ fontWeight: 'bold' }}>Rating: {product.rating}</p>
    </div>
    </div>
    
  );
}

export default ProductPage;
