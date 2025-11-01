
import useAuth from "../../hooks/useAuth";

const Product = () => {
  const { name } = useAuth();
  return (
    <div>
      <h1>Product page! {name}</h1>
    </div>
  );
};

export default Product;
