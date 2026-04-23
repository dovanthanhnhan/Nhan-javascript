

import ProductCard from "./ProductCard";

export default function ProductList({ products, title }) {
  if (!products || products.length === 0) {
    return <p>Không có sản phẩm</p>;
  }

  return (
    <div className="max-w-6xl mx-auto shadow-xl">
      <h1 className="text-2xl text-center font-bold mb-5">
        {title}
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p.product_id} product={p} />
        ))}
      </div>
    </div>
  );
}