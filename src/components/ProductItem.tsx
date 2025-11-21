import { FC } from 'react';
import useActions from '../hooks/useActions';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { IProduct } from '../store/product/productTypes';

const ProductItem: FC<{ product: IProduct }> = ({ product }) => {
  const { addItem } = useActions();

  const { cart } = useTypedSelector((state) => state);

  const isExistInCart = cart.some((p) => p.id === product.id);

  return (
    <div
      style={{ width: '45%' }}
      className="rounded-xl mb-5 p-3 shadow-sm bg-gray-200"
    >
      <div className="flex justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="rounded-xl w-[100px] h-[150px] object-fill"
        ></img>
      </div>
      <div className="flex items-center justify-between mt-3">
        <div className="font-medium text-sm overflow-hidden text-ellipsis whitespace-nowrap mr-5">
          {product.title}
        </div>
        <div className="text-sm">${product.price}</div>
      </div>
      <button
        className="text-sm mt-3 bg-white rounded-xl w-3/4 mx-auto block p-1 hover:bg-gray-300"
        onClick={() => !isExistInCart && addItem(product)}
      >
        {isExistInCart ? 'Already in cart' : 'Add to cart'}
      </button>
    </div>
  );
};

export default ProductItem;
