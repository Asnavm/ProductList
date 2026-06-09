import ProductCard from "./ProductCard";
import products from "../data/products";
import Container from 'react-bootstrap/Container';
const ProductGrid=({products})=>{
    return(
<>
<Container>
<div className="row g-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="col-sm-6 col-md-4 col-lg-3"
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
    </Container>
</>
    )
}
export default ProductGrid;