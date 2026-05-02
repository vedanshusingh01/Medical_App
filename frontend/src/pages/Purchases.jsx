import React, { useState, useEffect } from 'react';
import { purchaseAPI, supplierAPI, medicineAPI } from '../services/api';
import { DataTable, Button, Modal, FormInput, Badge } from '../components/Common';
import { formatCurrency, formatDate } from '../utils/helpers';

export const Purchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    supplierId: '',
    invoiceNumber: '',
    purchaseDate: new Date().toISOString().split('T')[0],
    items: []
  });
  const [currentItem, setCurrentItem] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [purRes, supRes, medRes] = await Promise.all([
        purchaseAPI.getAll({}),
        supplierAPI.getAll({}),
        medicineAPI.getAll({})
      ]);
      setPurchases(purRes.data.data);
      setSuppliers(supRes.data.data);
      setMedicines(medRes.data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = () => {
    if (!currentItem.medicineId || !currentItem.quantity || !currentItem.costPerUnit) {
      alert('Fill all fields');
      return;
    }
    setFormData({
      ...formData,
      items: [...formData.items, currentItem]
    });
    setCurrentItem({});
  };

  const handleRemoveItem = (index) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const purchaseData = {
        ...formData,
        supplierId: parseInt(formData.supplierId),
        items: formData.items.map(item => ({
          medicineId: parseInt(item.medicineId),
          quantity: parseInt(item.quantity),
          costPerUnit: parseFloat(item.costPerUnit)
        }))
      };
      await purchaseAPI.create(purchaseData);
      fetchData();
      setShowModal(false);
      setFormData({
        supplierId: '',
        invoiceNumber: '',
        purchaseDate: new Date().toISOString().split('T')[0],
        items: []
      });
    } catch (error) {
      console.error('Error creating purchase:', error);
      alert('Error creating purchase');
    }
  };

  const columns = [
    { key: 'invoiceNumber', label: 'Invoice No.' },
    { key: 'supplierName', label: 'Supplier', render: (row) => row.Supplier?.name },
    { key: 'purchaseDate', label: 'Date', render: (row) => formatDate(row.purchaseDate) },
    { key: 'totalAmount', label: 'Total', render: (row) => formatCurrency(row.totalAmount) },
    { key: 'paymentStatus', label: 'Status', render: (row) => {
      const colors = { paid: 'green', partial: 'yellow', pending: 'red' };
      return <Badge text={row.paymentStatus} color={colors[row.paymentStatus]} />;
    }}
  ];

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  const totalItems = formData.items.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const totalAmount = formData.items.reduce((sum, item) => sum + (item.quantity * item.costPerUnit || 0), 0);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">🛒 Purchases from Suppliers</h1>
        <Button variant="primary" onClick={() => {
          setFormData({
            supplierId: '',
            invoiceNumber: `INV-${Date.now()}`,
            purchaseDate: new Date().toISOString().split('T')[0],
            items: []
          });
          setShowModal(true);
        }}>
          + New Purchase
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <DataTable columns={columns} data={purchases} />
      </div>

      <Modal isOpen={showModal} title="Record New Purchase" onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit} className="space-y-4 max-h-96 overflow-y-auto">
          <FormInput
            label="Supplier"
            as="select"
            value={formData.supplierId}
            onChange={(e) => setFormData({ ...formData, supplierId: e.target.value })}
            required
          >
            <option value="">Choose supplier...</option>
            {suppliers.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </FormInput>

          <FormInput
            label="Invoice Number"
            value={formData.invoiceNumber}
            onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
            required
          />

          <FormInput
            label="Purchase Date"
            type="date"
            value={formData.purchaseDate}
            onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
            required
          />

          <div className="border-t pt-4">
            <h3 className="font-bold mb-2">Add Items</h3>
            <div className="space-y-2 mb-2">
              <select
                value={currentItem.medicineId || ''}
                onChange={(e) => setCurrentItem({ ...currentItem, medicineId: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded"
              >
                <option value="">Select medicine...</option>
                {medicines.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Quantity"
                value={currentItem.quantity || ''}
                onChange={(e) => setCurrentItem({ ...currentItem, quantity: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded"
              />

              <input
                type="number"
                step="0.01"
                placeholder="Cost per unit"
                value={currentItem.costPerUnit || ''}
                onChange={(e) => setCurrentItem({ ...currentItem, costPerUnit: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded"
              />

              <Button variant="secondary" type="button" onClick={handleAddItem} className="w-full">
                Add Item
              </Button>
            </div>

            {formData.items.map((item, idx) => (
              <div key={idx} className="bg-gray-50 p-2 rounded mb-2 flex justify-between">
                <span>{medicines.find(m => m.id === parseInt(item.medicineId))?.name}</span>
                <Button
                  variant="danger"
                  type="button"
                  onClick={() => handleRemoveItem(idx)}
                  className="text-xs"
                >
                  Remove
                </Button>
              </div>
            ))}

            <div className="bg-blue-50 p-2 rounded text-sm">
              <p>Total Items: {totalItems}</p>
              <p>Total Amount: {formatCurrency(totalAmount)}</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="primary" type="submit" className="flex-1">Save Purchase</Button>
            <Button variant="secondary" type="button" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Purchases;
