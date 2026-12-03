'use client';

import { useEffect, useState } from "react";
import { ProductCardComponent } from "./ProductCardComponent";

export default function RecommandationCategory(
  { category } : { category : string }) 
{

  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      
      const res = await fetch(`/api/products/category/${category}`);
      const data = await res.json();
      
      setProducts(data.products);
    }
    fetchData();
  }, [category]);


  return (
    <section>
      <h2 className="text-xl font-bold">Recommandation Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        {products.map(({id, images, title, descrption, price}) => (
          <ProductCardComponent
            key={id}
            id={id}
            images={images}
            title={title}
            description={descrption}
            price={price}
          />
        ))}
      </div>
    </section>
  )
}
