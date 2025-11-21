import { useGetProductsQuery } from './store/product/productApi';
import ProductItem from './components/ProductItem';
import CartDropdown from './components/CartDropdown';

function App() {
  const { data, isLoading, error } = useGetProductsQuery(6);

  return (
    <div className="w-1/2 mx-auto my-auto">
      <header className="px-4 py-4 mb-2 rounded-md bg-gray-500 flex justify-between items-center">
        <h1 className="font-bold text-white text-xl">Store</h1>
        <CartDropdown />
      </header>

      {isLoading ? (
        'Loading...'
      ) : error ? (
        <div className="text-red-500">
          {'status' in error
            ? `Ошибка ${error.status}: ${JSON.stringify(error.data)}`
            : error.message || 'Неизвестная ошибка'}
        </div>
      ) : (
        <div className="flex flex-wrap justify-between">
          {data?.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
