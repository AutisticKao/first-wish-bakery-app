import { useParams, Link } from 'react-router-dom';
import { getCustomer, getOrdersByCustomer } from '../api';
import { useFetch } from '../hooks/useFetch';

const OrderListPage = () => {
  const { customer_uuid } = useParams<{ customer_uuid: string }>();

  const { data: customerResponse, loading: customerLoading } = useFetch(getCustomer, customer_uuid!);
  const { data: ordersResponse, loading: ordersLoading } = useFetch(getOrdersByCustomer, customer_uuid!);

  if (customerLoading || ordersLoading) {
    return <div className="text-center p-10">Loading...</div>;
  }
  
  const customer = customerResponse?.data;
  const orders = ordersResponse?.data?.items;

  return (
    <div className="bg-gray-100 min-h-screen p-4 font-sans">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-bold">Your Order List</h1>
        <p className="text-gray-500 mb-6">You can see your order history</p>

        {customer && (
          <div className="border rounded-lg p-4 mb-4">
            <p className="font-semibold">{customer.name}</p>
            <p className="text-sm text-gray-600">{customer.phone_number}</p>
          </div>
        )}
        
        <div className="space-y-4">
          {orders?.map((order: any) => (
            <div key={order.uuid} className="border rounded-lg p-4 flex justify-between items-center">
              <div>
                <p className="font-bold">{order.code} <span className="text-xs font-normal bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{order.status}</span></p>
                <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <Link to={`/order/${order.uuid}`} className="text-blue-600 font-semibold">View</Link>
            </div>
          ))}
        </div>

        <a 
          href="https://wa.me/6281119146920" 
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-8 w-full bg-black text-white text-center py-3 rounded-lg block"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
};

export default OrderListPage;