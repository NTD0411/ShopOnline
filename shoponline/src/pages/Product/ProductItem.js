import { useDispatch, useSelector } from "react-redux";
import { addToCart, updateQuantity } from "../../actions/cart";
function ProductItem(props) {
  const { item } = props;
  const cart = useSelector((state) => state.cartReducer);
  const dispatch = useDispatch();
  const handleAddToCart = () => {
    if (cart.some((itemCart) => itemCart.id === item.id)) {
      dispatch(updateQuantity(item.id));
    } else {
      dispatch(addToCart(item.id, item));
    }
  };
  return (
    <>
      <div className="product_item" key={item.id}>
        <img className="product_image" src={item.thumbnail} alt={item.title} />
        <h3 className="product_title">{item.title}</h3>
        <div className="product_price-new">{item.price}$</div>
        <div className="product_price-old">
          {(item.price / (1 - item.discountPercentage / 100)).toFixed(2)}$
        </div>
        <div className="product_percent">Giảm {item.discountPercentage}%</div>

        <button onClick={handleAddToCart}>Thêm</button>
      </div>
    </>
  );
}
export default ProductItem;
