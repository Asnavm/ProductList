import bagImg from "../assets/bag.jpg";
import iphoneImg from "../assets/Apple.jpg";
import laptopImg from "../assets/laptop.jpg";
import nikeShoesImg from "../assets/nikeshoe.jpg";
import tShirtImg from "../assets/tshirt.jpg";
import headset from "../assets/headset.jpg";
import rcCar from "../assets/rc-car.jpg";
import homeimg from "../assets/home.jpg";
const products=[
  {
    id: 1,
    name: "iPhone 15",
    price: 1000,
    category: "Electronics",
    rating: 4.8,
    image: iphoneImg,
  },
  {
    id: 2,
    name: "Nike Shoes",
    price: 150,
    category: "Fashion",
    rating: 4.5,
    image: nikeShoesImg,
  },
  {
    id: 3,
    name: "Laptop",
    price: 1200,
    category: "Electronics",
    rating: 4.7,
    image: laptopImg,
  },
  {
    id: 4,
    name: "T-Shirt",
    price: 30,
    category: "Fashion",
    rating: 4.2,
    image: tShirtImg,
  },
  {
    id: 5,
    name: "Bag",
    price: 20,
    category: "Fashion",
    rating: 4.9,
    image: bagImg,
  },
  {
    id:6,
    name: "JBL Headphones",
    price: 70,
    category: "Electronics",
    rating: 4.3,
    image: headset,
  },
  {
    id:7,
    name: "Rc Car",
    price: 50,
    category: "Toys",
    rating: 4.0,
    image: rcCar,},
    {
      id:8,
      name: "Artificial Plant",
      price: 15,
      category: "Home Decor",
      rating: 4.6,
      image: homeimg,
    }

];

export default products;