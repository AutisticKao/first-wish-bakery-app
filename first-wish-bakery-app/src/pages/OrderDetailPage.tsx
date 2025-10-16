import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrderDetail, type Package } from '../api';
import { useFetch } from '../hooks/useFetch';
import EditOrderModal from '../components/EditOrderModal';

const OrderDetailPage = () => {
  const { order_uuid } = useParams<{ order_uuid: string }>();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);

  const { data: order, loading } = useFetch(getOrderDetail, order_uuid!);

  const handleEditClick = (pkg: Package) => {
    setSelectedPackage(pkg);
    setIsModalOpen(true);
  };

  if (loading) return <div className="text-center p-10">Loading...</div>;
  if (!order || !order.data) return <div className="text-center p-10">Order not found.</div>;

  return (
    <div className="bg-gray-100 min-h-screen p-4 font-sans">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-bold">Your Order</h1>
        <p className="text-gray-500 mb-6">You can manage your order packages</p>

        <div className="border rounded-lg p-4 mb-4">
          <p className="font-bold">{order.data.short_code} <span className="text-xs font-normal bg-green-100 text-green-800 px-2 py-1 rounded-full">{order.data.status}</span></p>
        </div>

        <div className="space-y-4">
          {order.data.packages.map((pkg: Package) => (
            <div key={pkg.package_uuid} className="border rounded-lg p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">{pkg.package_name}</p>
                <p className="text-sm text-gray-500">Delivery: {new Date(pkg.delivery_date).toLocaleDateString()}</p>
              </div>
              <button onClick={() => handleEditClick(pkg)} className="text-blue-600 font-semibold">Edit</button>
            </div>
          ))}
        </div>
        
        <button onClick={() => navigate(-1)} className="mt-8 w-full bg-black text-white text-center py-3 rounded-lg block">
          Back to order list
        </button>
      </div>

      {isModalOpen && selectedPackage && (
        <EditOrderModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          orderUuid={order_uuid!}
          currentPackage={selectedPackage}
        />
      )}
    </div>

    
  );
};

export default OrderDetailPage;