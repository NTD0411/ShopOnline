import { useDispatch } from "react-redux";
import { deleteItem, updateQuantity } from "../../actions/cart";
import { useRef } from "react";

function CartItem(props) {
  const { item } = props;
  const inputRef = useRef();
  const dispatch = useDispatch();
  const handleDown = () => {
    if (item.quantity > 1) {
      dispatch(updateQuantity(item.id, -1));
      inputRef.current.value = parseInt(inputRef.current.value) - 1;
    }
  };
  const handleUp = () => {
    dispatch(updateQuantity(item.id));
    inputRef.current.value = parseInt(inputRef.current.value) + 1;
  };
  const handleDelete =() => {
    dispatch(deleteItem(item.id))
  }
  return (
    <>
      <div className="cart_item">
        <div className="cart_image">
          <img src={item.info.thumbnail} alt={item.info.title} />
        </div>

        <div className="cart_content">
          <h4 className="cart_title">{item.info.title}</h4>
          <div className="cart_price_new">{item.info.price}$</div>
          <div className="cart_price_old">
            {(
              item.info.price /
              (1 - item.info.discountPercentage / 100)
            ).toFixed(2)}
            $
          </div>
        </div>

        <div className="cart_quantity">
          <button onClick={handleDown}>-</button>
          <input ref={inputRef} type="number" defaultValue={item.quantity} />
          <button onClick={handleUp}>+</button>
        </div>

        <button onClick={handleDelete}>Delete</button>
      </div>
    </>
  );
}
export default CartItem;
