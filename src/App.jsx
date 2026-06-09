import { useState } from 'react'
import ProductCard from './components/ProductCard'
import products from './data/products'
import './App.css'
import ProductGrid from './components/ProductGrid'
import NavBar from './components/NavBar'
import Header from './components/Header'



function App() {
 

 const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  const handleHome = () => {
  setSearch("");
  setCategory("All");
  setSort("");
};

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "priceLow") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "priceHigh") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return (
    <>
  
      <NavBar
        onSearch={setSearch}
        onCategoryChange={setCategory}
        onSortChange={setSort}
         onHome={handleHome}
      />
      <Header />

      <ProductGrid products={filteredProducts} />
    </>
  );
}

export default App;
