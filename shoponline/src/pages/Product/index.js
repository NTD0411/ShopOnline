import { useEffect, useState } from "react";
import { getProductList } from "../../service/productsService";
import "./home.scss";
import ProductItem from "./ProductItem";
function Product() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const result = await getProductList();
        setProducts(result.products);
      } catch (error) {
        console.error("Error fetching products:", error.message);
      }
    };

    fetchApi();
  }, []);

  return (
    <>
      <h2>Danh sách sản phẩm</h2>
      <div className="product">
        {products.map((item) => (
           <ProductItem key={item.id} item={item} />

        ))}
      </div>
    </>
  );
}

export default Product;
