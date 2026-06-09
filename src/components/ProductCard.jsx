import 'bootstrap/dist/css/bootstrap.min.css';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
const ProductCard = ({ product }) => {
  return (
    <>
    <div className="product-card h-100 shadow-sm">
       <Card>
      <Card.Img variant="top" src={product.image} />
      <Card.Body>
        <Card.Title>{product.name}</Card.Title>
        <Card.Text>
         Category: {product.category} <br/> Price: ${product.price}
         <br />
         Rating: {product.rating}
        </Card.Text>
        <Button variant="primary" onClick={() => console.log(product.name)}>Add to Cart</Button>
      </Card.Body>
    </Card>
    </div>
    </>
  )
}
export default ProductCard;