import React, { useState, useEffect } from 'react';
import { medicineAPI } from '../services/api';
import { DataTable, Button, Modal, FormInput, Badge } from '../components/Common';
import { formatCurrency, formatDate, isExpired, isExpiringSoon } from '../utils/helpers';

export const Medicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({});
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchMedicines();
  }, [search]);

  const fetchMedicines = async () => {
    try {
      const response = await medicineAPI.getAll({ search });
      setMedicines(response.data.data);
    } catch (error) {
      console.error('Error fetching medicines:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await medicineAPI.update(formData.id, formData);
      } else {
        await medicineAPI.create(formData);
      }
      fetchMedicines();
      setShowModal(false);
      setFormData({});
    } catch (error) {
      console.error('Error saving medicine:', error);
    }
  };

  const columns = [
    { key: 'name', label: 'Medicine Name' },
    { key: 'saltComposition', label: 'Composition' },
    { key: 'quantityInStock', label: 'Stock' },
    { key: 'sellingPrice', label: 'Price', render: (row) => formatCurrency(row.sellingPrice) },
    { key: 'expiryDate', label: 'Expiry', render: (row) => {
      const exp = new Date(row.expiryDate);
      if (isExpired(exp)) return <Badge text="Expired" color="red" />;
      if (isExpiringSoon(exp)) return <Badge text="Expiring Soon" color="yellow" />;
      return formatDate(exp);
    }},
    { key: 'status', label: 'Status', render: (row) => {
      if (row.quantityInStock <= row.reorderLevel) return <Badge text="Low Stock" color="yellow" />;
      return <Badge text="In Stock" color="green" />;
    }}
  ];

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Medicines Inventory</h1>
        <Button variant="primary" onClick={() => {
          setFormData({});
          setShowModal(true);
        }}>
          + Add Medicine
        </Button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name or composition..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pharmacy-600"
        />
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <DataTable columns={columns} data={medicines} />
      </div>

      <Modal isOpen={showModal} title={formData.id ? 'Edit Medicine' : 'Add New Medicine'} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput
            label="Medicine Name"
            value={formData.name || ''}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <FormInput
            label="Composition"
            value={formData.saltComposition || ''}
            onChange={(e) => setFormData({ ...formData, saltComposition: e.target.value })}
          />
          <FormInput
            label="Manufacturer"
            value={formData.manufacturer || ''}
            onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
          />
          <FormInput
            label="Batch Number"
            value={formData.batchNumber || ''}
            onChange={(e) => setFormData({ ...formData, batchNumber: e.target.value })}
            required
          />
          <FormInput
            label="Purchase Price"
            type="number"
            step="0.01"
            value={formData.purchasePrice || ''}
            onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
            required
          />
          <FormInput
            label="Selling Price"
            type="number"
            step="0.01"
            value={formData.sellingPrice || ''}
            onChange={(e) => setFormData({ ...formData, sellingPrice: e.target.value })}
            required
          />
          <FormInput
            label="Stock Quantity"
            type="number"
            value={formData.quantityInStock || ''}
            onChange={(e) => setFormData({ ...formData, quantityInStock: e.target.value })}
          />
          <FormInput
            label="Reorder Level"
            type="number"
            value={formData.reorderLevel || '10'}
            onChange={(e) => setFormData({ ...formData, reorderLevel: e.target.value })}
          />
          <FormInput
            label="Unit"
            value={formData.unit || 'pieces'}
            onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
          />
          <FormInput
            label="Category"
            value={formData.category || ''}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />
          <FormInput
            label="Expiry Date"
            type="date"
            value={formData.expiryDate || ''}
            onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
            required
          />
          <FormInput
            label="Notes"
            value={formData.notes || ''}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          />
          <div className="flex gap-2">
            <Button variant="primary" type="submit" className="flex-1">Save</Button>
            <Button variant="secondary" type="button" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Medicines;
