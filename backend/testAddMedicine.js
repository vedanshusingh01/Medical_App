import fetch from 'node-fetch';

const testAddMedicine = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/medicines', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiemV0d2dIUFa1SzI0OjYwIn0.dummy'
      },
      body: JSON.stringify({
        name: 'Paracetamol 500mg',
        saltComposition: 'Paracetamol',
        manufacturer: 'Generic Labs',
        batchNumber: 'BATCH-2024-001',
        purchasePrice: 3.50,
        sellingPrice: 6.99,
        quantityInStock: 200,
        expiryDate: '2027-06-30',
        reorderLevel: 20,
        unit: 'tablets',
        category: 'Fever & Pain',
        notes: 'Common fever and pain reliever'
      })
    });

    const data = await response.json();
    console.log('API Response:', data);
  } catch (error) {
    console.error('Error:', error.message);
  }
};

testAddMedicine();
