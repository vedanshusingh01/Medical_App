import React, { useState, useEffect } from 'react';
import { saleAPI, medicineAPI, customerAPI } from '../services/api';
import { Button, FormInput, DataTable, Badge } from '../components/Common';
import { formatCurrency, formatDate } from '../utils/helpers';

export const BillingSale = () => {
  const [items, setItems] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [selectedMedicine, setSelectedMedicine] = useState('');
  const [quantity, setQuantity] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [amountPaid, setAmountPaid] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [medRes, custRes] = await Promise.all([
        medicineAPI.getAll({}),
        customerAPI.getAll({})
      ]);
      setMedicines(medRes.data.data);
      setCustomers(custRes.data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const addItem = () => {
    if (!selectedMedicine || !quantity) return;

    const medicine = medicines.find(m => m.id === parseInt(selectedMedicine));
    if (!medicine) return;

    if (medicine.quantityInStock < parseInt(quantity)) {
      alert('Insufficient stock');
      return;
    }

    const item = {
      medicineId: medicine.id,
      medicineName: medicine.name,
      quantity: parseInt(quantity),
      price: medicine.sellingPrice,
      total: medicine.sellingPrice * parseInt(quantity)
    };

    setItems([...items, item]);
    setSelectedMedicine('');
    setQuantity('');
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) {
      alert('Add items to bill');
      return;
    }

    setLoading(true);
    try {
      const billData = {
        customerId: customerId ? parseInt(customerId) : null,
        saleDate: new Date().toISOString().split('T')[0],
        saleTime: new Date().toTimeString().split(' ')[0],
        items: items.map(item => ({
          medicineId: item.medicineId,
          quantity: item.quantity
        })),
        amountPaid: amountPaid ? parseFloat(amountPaid) : 0
      };

      await saleAPI.create(billData);
      alert('Bill created successfully');
      setItems([]);
      setCustomerId('');
      setAmountPaid('');
      fetchData();
    } catch (error) {
      console.error('Error creating bill:', error);
      alert('Error creating bill');
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = items.reduce((sum, item) => sum + item.total, 0);
  const amountDue = totalAmount - (amountPaid ? parseFloat(amountPaid) : 0);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">💳 Billing / Sales</h1>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2">
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6">
            <h2 className="text-xl font-bold mb-4">Add Items</h2>

            <div className="grid grid-cols-4 gap-3 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1">Select Medicine</label>
                <select
                  value={selectedMedicine}
                  onChange={(e) => setSelectedMedicine(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Choose...</option>
                  {medicines.map(m => (
                    <option key={m.id} value={m.id}>
                      {m.name} ({m.quantityInStock} in stock)
                    </option>
                  ))}
                </select>
              </div>
              <FormInput
                label="Quantity"
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
              <div className="flex items-end">
                <Button variant="primary" type="button" onClick={addItem} className="w-full">
                  Add
                </Button>
              </div>
            </div>
          </form>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Billing Items</h2>
            {items.length === 0 ? (
              <p className="text-gray-500">No items added</p>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left">Medicine</th>
                    <th className="px-4 py-2 text-left">Qty</th>
                    <th className="px-4 py-2 text-left">Price</th>
                    <th className="px-4 py-2 text-left">Total</th>
                    <th className="px-4 py-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="px-4 py-2">{item.medicineName}</td>
                      <td className="px-4 py-2">{item.quantity}</td>
                      <td className="px-4 py-2">{formatCurrency(item.price)}</td>
                      <td className="px-4 py-2">{formatCurrency(item.total)}</td>
                      <td className="px-4 py-2">
                        <Button
                          variant="danger"
                          onClick={() => removeItem(idx)}
                          className="text-sm"
                        >
                          Remove
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="col-span-1">
          <div className="bg-pharmacy-50 p-6 rounded-lg shadow mb-6">
            <h2 className="text-xl font-bold mb-4">Billing Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Total Items:</span>
                <span className="font-bold">{items.length}</span>
              </div>
              <div className="flex justify-between text-lg">
                <span>Total Amount:</span>
                <span className="font-bold">{formatCurrency(totalAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span>Amount Paid:</span>
                <FormInput
                  type="number"
                  step="0.01"
                  value={amountPaid}
                  onChange={(e) => setAmountPaid(e.target.value)}
                  className="w-24"
                />
              </div>
              <div className="flex justify-between text-lg border-t pt-3">
                <span>Amount Due:</span>
                <span className="font-bold text-red-600">{formatCurrency(amountDue)}</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Select Customer (Optional)</label>
            <select
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="">Walk-in Customer</option>
              {customers.map(c => (
                <option key={c.id} value={c.id}>
                  {c.firstName} {c.lastName}
                </option>
              ))}
            </select>
          </div>

          <Button
            variant="success"
            onClick={handleSubmit}
            disabled={loading || items.length === 0}
            className="w-full text-lg py-3"
          >
            {loading ? 'Processing...' : 'Complete Sale'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BillingSale;
