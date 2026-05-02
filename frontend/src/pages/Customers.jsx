import React, { useState, useEffect } from 'react';
import { customerAPI } from '../services/api';
import { DataTable, Button, Modal, FormInput, Badge } from '../components/Common';
import { formatCurrency } from '../utils/helpers';

export const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({});
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchCustomers();
  }, [filter]);

  const fetchCustomers = async () => {
    try {
      const params = filter === 'dues' ? { hasDues: 'true' } : {};
      const response = await customerAPI.getAll(params);
      setCustomers(response.data.data);
    } catch (error) {
      console.error('Error fetching customers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) {
        await customerAPI.update(formData.id, formData);
      } else {
        await customerAPI.create(formData);
      }
      fetchCustomers();
      setShowModal(false);
      setFormData({});
    } catch (error) {
      console.error('Error saving customer:', error);
    }
  };

  const columns = [
    { key: 'firstName', label: 'Name', render: (row) => `${row.firstName} ${row.lastName || ''}` },
    { key: 'phone', label: 'Phone' },
    { key: 'totalBilled', label: 'Total Billed', render: (row) => formatCurrency(row.totalBilled) },
    { key: 'totalPaid', label: 'Paid', render: (row) => formatCurrency(row.totalPaid) },
    { key: 'totalDue', label: 'Due', render: (row) => {
      if (row.totalDue > 0) return <Badge text={formatCurrency(row.totalDue)} color="red" />;
      return <Badge text="Clear" color="green" />;
    }}
  ];

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">👥 Customer Records</h1>
        <Button variant="primary" onClick={() => {
          setFormData({});
          setShowModal(true);
        }}>
          + Add Customer
        </Button>
      </div>

      <div className="mb-6 flex gap-2">
        <Button
          variant={filter === 'all' ? 'primary' : 'secondary'}
          onClick={() => setFilter('all')}
        >
          All Customers
        </Button>
        <Button
          variant={filter === 'dues' ? 'primary' : 'secondary'}
          onClick={() => setFilter('dues')}
        >
          With Dues
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <DataTable columns={columns} data={customers} />
      </div>

      <Modal isOpen={showModal} title={formData.id ? 'Edit Customer' : 'Add New Customer'} onClose={() => setShowModal(false)}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput
            label="First Name"
            value={formData.firstName || ''}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            required
          />
          <FormInput
            label="Last Name"
            value={formData.lastName || ''}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
          />
          <FormInput
            label="Phone"
            value={formData.phone || ''}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
          />
          <FormInput
            label="Email"
            type="email"
            value={formData.email || ''}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <FormInput
            label="Address"
            value={formData.address || ''}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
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

export default Customers;
