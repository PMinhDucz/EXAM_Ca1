import React, { useState } from 'react';
import Header from './components/Header';
import ProductForm from './components/ProductForm';
import ProductTable from './components/ProductTable';
import { initialProducts } from './data.js';

function App() {
  const [products, setProducts] = useState(initialProducts);

  const handleAddProduct = (newProduct) => {
    const productWithId = {
      id: Date.now(),
      ...newProduct
    };
    setProducts([...products, productWithId]);
  };

  return (
    <div className="container mt-4 mb-5">
      <Header />
      
      <div className="row">
        <div className="col-md-4 mb-4">
          <ProductForm onAddProduct={handleAddProduct} />
        </div>
        

        <div className="col-md-8">
          <ProductTable products={products} />
        </div>
      </div>
    </div>
  );
}

export default App;
