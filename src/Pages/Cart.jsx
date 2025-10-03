import { useContext } from "react";
import { CartContext } from "../Provider/CartContext";

const Cart = () => {
  const { cart, setCart } = useContext(CartContext);
  return (
    <div className="text-center">
      <h1 className="my-16 text-3xl font-bold"> Cart</h1>
      {cart.map((plant) => (
        <p className="text-2xl font-semibold" key={plant.id}>
          {" "}
          {plant.name}{" "}
        </p>
      ))}
    </div>
  );
};

export default Cart;
