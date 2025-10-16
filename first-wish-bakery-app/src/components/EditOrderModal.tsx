import React, { useState } from 'react';
import { getPackages, updateOrderPackage, type Package } from '../api';
import { useFetch } from '../hooks/useFetch';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderUuid: string;
  currentPackage: { package_uuid: string; package_name: string };
}

const EditOrderModal: React.FC<ModalProps> = ({ isOpen, onClose, orderUuid, currentPackage }) => {
  const { data: allPackages, loading } = useFetch(getPackages);
  const [newPackageUuid, setNewPackageUuid] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSave = async () => {
    if (!newPackageUuid) {
      alert('Please select a new package.');
      return;
    }
    setIsSubmitting(true);
    try {
      await updateOrderPackage(orderUuid, {
        current_package_uuid: currentPackage.package_uuid, // [cite: 56]
        new_package_uuid: newPackageUuid, // [cite: 57]
      });
      alert('Package updated successfully!');
      onClose();
      window.location.reload(); // Atau gunakan state management untuk refresh data
    } catch (error) {
      console.error('Failed to update package:', error);
      alert('Failed to update package.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-sm">
        <h2 className="text-lg font-bold">Edit order</h2>
        <p className="text-sm text-gray-500 mb-4">Please configure your order packages</p>

        {loading ? (
          <p>Loading packages...</p>
        ) : (
          <div>
            <label htmlFor="package-select" className="block text-sm font-medium text-gray-700">Select Package</label>
            <select
              id="package-select"
              value={newPackageUuid}
              onChange={(e) => setNewPackageUuid(e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
            >
              <option value="" disabled>-- Choose a package --</option>
              {allPackages?.map((pkg: Package) => (
                <option key={pkg.package_uuid} value={pkg.package_uuid}>
                  {pkg.package_name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="mt-6 flex justify-end space-x-3">
          <button onClick={onClose} className="bg-gray-200 px-4 py-2 rounded-lg text-sm">Close</button>
          <button onClick={handleSave} disabled={isSubmitting} className="bg-black text-white px-4 py-2 rounded-lg text-sm disabled:bg-gray-400">
            {isSubmitting ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditOrderModal;