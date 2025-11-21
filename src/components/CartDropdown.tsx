import { FaShoppingCart, FaTrash } from 'react-icons/fa';
import { FaXmark } from 'react-icons/fa6';
import { useState, useEffect } from 'react';
import { useModal } from '../hooks/useModal';
import { useTypedSelector } from '../hooks/useTypedSelector';
import useActions from '../hooks/useActions';

const CartDropdown = () => {
  const { ref, isShow, setIsShow } = useModal(false);
  const [shouldRender, setShouldRender] = useState(false);

  const { cart } = useTypedSelector((state) => state);

  const { removeItem } = useActions();

  useEffect(() => {
    if (isShow) {
      setShouldRender(true);
    } else {
      const timeout = setTimeout(() => {
        setShouldRender(false);
      }, 400);

      return () => clearTimeout(timeout);
    }
  }, [isShow]);

  return (
    <>
      <button onClick={() => setIsShow(!isShow)}>
        {isShow ? <FaXmark /> : <FaShoppingCart size={24} color="white" />}
      </button>

      {shouldRender && (
        <div
          className={`bg-white rounded-t-xl shadow-2xl fixed bottom-0 left-1/4 ${
            isShow ? 'anim-cart--open' : 'anim-cart--close'
          } z-10 py-7 px-5 w-1/2`}
          style={{ minHeight: '45%' }}
          ref={ref}
        >
          {cart.length ? (
            <>
              {cart.map((product) => (
                <div className="flex items-center justify-between bg-gray-200 rounded-lg p-4 mb-4">
                  <div className="w-3/4 flex items-center">
                    <div className="mr-4">
                      <img
                        src={product.image}
                        alt={product.title}
                        width="33"
                        height="48"
                        className="rounded-lg"
                      />
                    </div>
                    <div className="text-sm mr-4 w-3/4 ">
                      <div className="overflow-hidden text-ellipsis whitespace-nowrap font-semibold mb-1">
                        {product.title}
                      </div>
                      <div>${product.price}</div>
                    </div>
                  </div>
                  <button onClick={() => removeItem({ id: product.id })}>
                    <FaTrash />
                  </button>
                </div>
              ))}
            </>
          ) : (
            <div>Cart is empty</div>
          )}
        </div>
      )}
    </>
  );
};

export default CartDropdown;
