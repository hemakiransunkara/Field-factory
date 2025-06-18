            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Cash & Bank</span>
                <span className="font-medium">₹12,50,000</span>
              </div>
              <div className="flex justify-between">
                <span>Inventory</span>
                <span className="font-medium">₹7,75,000</span>
              </div>
              <div className="flex justify-between">
                <span>Equipment</span>
                <span className="font-medium">₹22,50,000</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between font-bold">
                <span>Total Assets</span>
                <span>₹42,75,000</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="font-semibold text-lg mb-4 text-red-700">Liabilities</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Accounts Payable</span>
                <span className="font-medium">₹4,10,000</span>
              </div>
              <div className="flex justify-between">
                <span>Equipment Loan</span>
                <span className="font-medium">₹7,50,000</span>
              </div>
              <div className="flex justify-between">
                <span>Accrued Expenses</span>
                <span className="font-medium">₹1,15,000</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between font-bold">
                <span>Total Liabilities</span>
                <span>₹12,75,000</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="font-semibold text-lg mb-4 text-blue-700">Equity</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Owner's Equity</span>
                <span className="font-medium">₹25,00,000</span>
              </div>
              <div className="flex justify-between">
                <span>Retained Earnings</span>
                <span className="font-medium">₹5,00,000</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between font-bold">
                <span>Total Equity</span>
                <span>₹30,00,000</span>
              </div>import React, { useState, useEffect } from 'react';
import { 
  Package, 
  ShoppingCart, 
  FileText, 
  MessageSquare, 
  PieChart, 
  Users, 
  Plus, 
  Search,
  Filter,
  BarChart3,
  Leaf,
  Factory,
  Calendar,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Edit,
  Trash2,
  Save
} from 'lucide-react';

const LettuceManagementApp = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedClient, setSelectedClient] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Product catalog with pricing
  const [productCatalog] = useState([
    // Leafy Lettuce Section
    { id: 1, name: 'Green Lettuce', category: 'Leafy Lettuce', price: 160, unit: 'kg', icon: '🥬' },
    { id: 2, name: 'Red Lettuce', category: 'Leafy Lettuce', price: 160, unit: 'kg', icon: '🥬' },
    { id: 3, name: 'Butterhead', category: 'Leafy Lettuce', price: 160, unit: 'kg', icon: '🥬' },
    { id: 4, name: 'Leafy Iceberg', category: 'Leafy Lettuce', price: 160, unit: 'kg', icon: '🥬' },
    { id: 5, name: 'Romaine', category: 'Leafy Lettuce', price: 160, unit: 'kg', icon: '🥬' },
    // Leafy Greens Section
    { id: 6, name: 'Bokchoy', category: 'Leafy Greens', price: 160, unit: 'kg', icon: '🌿' },
    { id: 7, name: 'Curly Kale', category: 'Leafy Greens', price: 140, unit: 'kg', icon: '🌿' },
    { id: 8, name: 'Spinach', category: 'Leafy Greens', price: 100, unit: 'kg', icon: '🌿' },
    { id: 9, name: 'Arugula', category: 'Leafy Greens', price: 500, unit: 'kg', icon: '🌿' },
    // Aromatic Herbs Section
    { id: 10, name: 'Italian Basil', category: 'Aromatic Herbs', price: 500, unit: 'kg', icon: '🍃' },
    { id: 11, name: 'Parsley', category: 'Aromatic Herbs', price: 500, unit: 'kg', icon: '🍃' },
    // Crunchy Additions Section
    { id: 12, name: 'Celery', category: 'Crunchy Additions', price: 150, unit: 'kg', icon: '🥒' },
    { id: 13, name: 'English Cucumber', category: 'Crunchy Additions', price: 90, unit: 'kg', icon: '🥒' }
  ]);

  // Sample data
  const [clients] = useState([
    { id: 1, name: 'Metro Fresh Mart', type: 'Retail', status: 'Active', location: 'Mumbai' },
    { id: 2, name: 'Taj Restaurant Group', type: 'Food Service', status: 'Active', location: 'Delhi' },
    { id: 3, name: 'Organic Bazaar Co.', type: 'Wholesale', status: 'Active', location: 'Bangalore' },
    { id: 4, name: 'Green Leaf Stores', type: 'Retail', status: 'Active', location: 'Pune' }
  ]);

  const [inventory] = useState([
    { id: 1, product: 'Romaine', category: 'Leafy Lettuce', quantity: 150, unit: 'kg', price: 160, location: 'Greenhouse A', status: 'Fresh', harvestDate: '2024-06-03', expiryDate: '2024-06-10' },
    { id: 2, product: 'Leafy Iceberg', category: 'Leafy Lettuce', quantity: 200, unit: 'kg', price: 160, location: 'Greenhouse B', status: 'Fresh', harvestDate: '2024-06-02', expiryDate: '2024-06-09' },
    { id: 3, product: 'Butterhead', category: 'Leafy Lettuce', quantity: 75, unit: 'kg', price: 160, location: 'Cold Storage', status: 'Aging', harvestDate: '2024-05-30', expiryDate: '2024-06-07' },
    { id: 4, product: 'Arugula', category: 'Leafy Greens', quantity: 25, unit: 'kg', price: 500, location: 'Greenhouse C', status: 'Fresh', harvestDate: '2024-06-04', expiryDate: '2024-06-11' },
    { id: 5, product: 'Italian Basil', category: 'Aromatic Herbs', quantity: 15, unit: 'kg', price: 500, location: 'Herb Section', status: 'Fresh', harvestDate: '2024-06-04', expiryDate: '2024-06-09' },
    { id: 6, product: 'Spinach', category: 'Leafy Greens', quantity: 180, unit: 'kg', price: 100, location: 'Greenhouse D', status: 'Fresh', harvestDate: '2024-06-03', expiryDate: '2024-06-08' }
  ]);

  const [purchaseOrders] = useState([
    { id: 'PO-001', client: 'Metro Fresh Mart', product: 'Romaine', quantity: 50, price: 8000, status: 'Pending', dueDate: '2024-06-07', category: 'Leafy Lettuce' },
    { id: 'PO-002', client: 'Taj Restaurant Group', product: 'Arugula', quantity: 10, price: 5000, status: 'Confirmed', dueDate: '2024-06-06', category: 'Leafy Greens' },
    { id: 'PO-003', client: 'Organic Bazaar Co.', product: 'Spinach', quantity: 100, price: 10000, status: 'Shipped', dueDate: '2024-06-05', category: 'Leafy Greens' },
    { id: 'PO-004', client: 'Green Leaf Stores', product: 'Italian Basil', quantity: 5, price: 2500, status: 'Pending', dueDate: '2024-06-08', category: 'Aromatic Herbs' }
  ]);

  const [invoices] = useState([
    { id: 'INV-001', client: 'Metro Fresh Mart', amount: 8000, status: 'Paid', dueDate: '2024-06-15', issueDate: '2024-06-01' },
    { id: 'INV-002', client: 'Taj Restaurant Group', amount: 5000, status: 'Pending', dueDate: '2024-06-12', issueDate: '2024-06-02' },
    { id: 'INV-003', client: 'Organic Bazaar Co.', amount: 10000, status: 'Overdue', dueDate: '2024-06-05', issueDate: '2024-05-28' },
    { id: 'INV-004', client: 'Green Leaf Stores', amount: 2500, status: 'Pending', dueDate: '2024-06-10', issueDate: '2024-06-03' }
  ]);

  const [feedback] = useState([
    { id: 1, client: 'Metro Fresh Mart', rating: 5, comment: 'Excellent quality Romaine lettuce, customers love the freshness!', date: '2024-06-01', product: 'Romaine' },
    { id: 2, client: 'Taj Restaurant Group', rating: 4, comment: 'Great arugula quality, perfect for our gourmet salads', date: '2024-05-30', product: 'Arugula' },
    { id: 3, client: 'Organic Bazaar Co.', rating: 3, comment: 'Spinach quality was inconsistent in last batch', date: '2024-05-28', product: 'Spinach' },
    { id: 4, client: 'Green Leaf Stores', rating: 5, comment: 'Italian basil aroma is fantastic, sells out quickly!', date: '2024-05-29', product: 'Italian Basil' }
  ]);

  const openModal = (type) => {
    setModalType(type);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType('');
  };

  const getStatusColor = (status) => {
    switch(status.toLowerCase()) {
      case 'fresh': case 'active': case 'paid': case 'confirmed': return 'text-green-600 bg-green-100';
      case 'aging': case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'overdue': case 'expired': return 'text-red-600 bg-red-100';
      case 'shipped': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const DashboardView = () => (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center">
          <Leaf className="mr-2 text-green-600" />
          Farm & Factory Dashboard
        </h1>
        <select 
          value={selectedClient} 
          onChange={(e) => setSelectedClient(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg"
        >
          <option value="all">All Clients</option>
          {clients.map(client => (
            <option key={client.id} value={client.id}>{client.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-green-500">
          <div className="flex items-center">
            <Package className="text-green-600 mr-2" size={20} />
            <div>
              <p className="text-sm text-gray-600">Total Inventory</p>
              <p className="text-xl font-bold">645 kg</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-blue-500">
          <div className="flex items-center">
            <ShoppingCart className="text-blue-600 mr-2" size={20} />
            <div>
              <p className="text-sm text-gray-600">Active Orders</p>
              <p className="text-xl font-bold">4</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-yellow-500">
          <div className="flex items-center">
            <DollarSign className="text-yellow-600 mr-2" size={20} />
            <div>
              <p className="text-sm text-gray-600">Revenue</p>
              <p className="text-xl font-bold">₹25,500</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-purple-500">
          <div className="flex items-center">
            <TrendingUp className="text-purple-600 mr-2" size={20} />
            <div>
              <p className="text-sm text-gray-600">Avg Rating</p>
              <p className="text-xl font-bold">4.0/5</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <AlertTriangle className="mr-2 text-orange-500" size={20} />
            Inventory Alerts
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div>
                <p className="font-medium text-red-800">Butterhead - Expiring Soon</p>
                <p className="text-sm text-red-600">Expires in 2 days (75 kg remaining)</p>
              </div>
              <span className="px-2 py-1 text-xs bg-red-200 text-red-800 rounded">Urgent</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div>
                <p className="font-medium text-yellow-800">Italian Basil - Low Stock</p>
                <p className="text-sm text-yellow-600">Only 15 kg remaining (₹500/kg)</p>
              </div>
              <span className="px-2 py-1 text-xs bg-yellow-200 text-yellow-800 rounded">Warning</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <BarChart3 className="mr-2 text-blue-500" size={20} />
            Recent Activity
          </h3>
          <div className="space-y-3">
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <CheckCircle className="text-green-500 mr-3" size={16} />
              <div>
                <p className="text-sm font-medium">Order PO-003 shipped to Organic Bazaar Co.</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <Clock className="text-yellow-500 mr-3" size={16} />
              <div>
                <p className="text-sm font-medium">New feedback received from Metro Fresh Mart</p>
                <p className="text-xs text-gray-500">4 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const InventoryView = () => (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Inventory Management</h2>
        <button 
          onClick={() => openModal('inventory')}
          className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700"
        >
          <Plus className="mr-2" size={16} />
          Add Product
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="mr-2" size={16} />
              Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price/kg</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Harvest Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expiry Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {inventory.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{item.product}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{item.quantity} {item.unit}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500 font-medium">₹{item.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{item.location}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{item.harvestDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{item.expiryDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800">
                        <Eye size={16} />
                      </button>
                      <button className="text-green-600 hover:text-green-800">
                        <Edit size={16} />
                      </button>
                      <button className="text-red-600 hover:text-red-800">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const PurchaseOrdersView = () => (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Purchase Orders</h2>
        <button 
          onClick={() => openModal('purchase-order')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700"
        >
          <Plus className="mr-2" size={16} />
          New Order
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {purchaseOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{order.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{order.client}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{order.product}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{order.quantity} kg</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">₹{order.price}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{order.dueDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800">
                        <Eye size={16} />
                      </button>
                      <button className="text-green-600 hover:text-green-800">
                        <Edit size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const InvoicesView = () => (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Invoices</h2>
        <button 
          onClick={() => openModal('invoice')}
          className="bg-yellow-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-yellow-700"
        >
          <Plus className="mr-2" size={16} />
          Create Invoice
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Invoice ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Issue Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{invoice.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{invoice.client}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">₹{invoice.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(invoice.status)}`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{invoice.issueDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">{invoice.dueDate}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800">
                        <Eye size={16} />
                      </button>
                      <button className="text-green-600 hover:text-green-800">
                        <Edit size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const FeedbackView = () => (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Client Feedback</h2>
        <button 
          onClick={() => openModal('feedback')}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-purple-700"
        >
          <Plus className="mr-2" size={16} />
          Add Feedback
        </button>
      </div>

      <div className="grid gap-6">
        {feedback.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg text-gray-800">{item.client}</h3>
                <p className="text-sm text-gray-500">{item.product} • {item.date}</p>
              </div>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={`text-lg ${i < item.rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                    ★
                  </span>
                ))}
                <span className="ml-2 text-sm text-gray-600">({item.rating}/5)</span>
              </div>
            </div>
            <p className="text-gray-700">{item.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const AccountsView = () => (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Chart of Accounts</h2>
        <button 
          onClick={() => openModal('account')}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-indigo-700"
        >
          <Plus className="mr-2" size={16} />
          Add Account
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-lg mb-4 text-green-700">Assets</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Cash & Bank</span>
              <span className="font-medium">$25,000</span>
            </div>
            <div className="flex justify-between">
              <span>Inventory</span>
              <span className="font-medium">$15,500</span>
            </div>
            <div className="flex justify-between">
              <span>Equipment</span>
              <span className="font-medium">$45,000</span>
            </div>
            <hr className="my-2" />
            <div className="flex justify-between font-bold">
              <span>Total Assets</span>
              <span>$85,500</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-lg mb-4 text-red-700">Liabilities</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Accounts Payable</span>
              <span className="font-medium">$8,200</span>
            </div>
            <div className="flex justify-between">
              <span>Equipment Loan</span>
              <span className="font-medium">$15,000</span>
            </div>
            <div className="flex justify-between">
              <span>Accrued Expenses</span>
              <span className="font-medium">$2,300</span>
            </div>
            <hr className="my-2" />
            <div className="flex justify-between font-bold">
              <span>Total Liabilities</span>
              <span>$25,500</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold text-lg mb-4 text-blue-700">Equity</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Owner's Equity</span>
              <span className="font-medium">$50,000</span>
            </div>
            <div className="flex justify-between">
              <span>Retained Earnings</span>
              <span className="font-medium">$10,000</span>
            </div>
            <hr className="my-2" />
            <div className="flex justify-between font-bold">
              <span>Total Equity</span>
              <span>$60,000</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h3 className="font-semibold text-lg mb-4">Revenue & Expenses</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-green-600 mb-3">Revenue Accounts</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Lettuce Sales</span>
                <span>$45,000</span>
              </div>
              <div className="flex justify-between">
                <span>Wholesale Revenue</span>
                <span>$25,000</span>
              </div>
              <div className="flex justify-between">
                <span>Direct Sales</span>
                <span>$12,000</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-red-600 mb-3">Expense Accounts</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Seeds & Supplies</span>
                <span>$8,000</span>
              </div>
              <div className="flex justify-between">
                <span>Labor Costs</span>
                <span>$15,000</span>
              </div>
              <div className="flex justify-between">
                <span>Utilities</span>
                <span>$3,500</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const Modal = () => {
    if (!showModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">
                {modalType === 'inventory' && 'Add New Product'}
                {modalType === 'purchase-order' && 'Create Purchase Order'}
                {modalType === 'invoice' && 'Create Invoice'}
                {modalType === 'feedback' && 'Add Feedback'}
                {modalType === 'account' && 'Add Account'}
              </h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                ×
              </button>
            </div>
            
            <form className="space-y-4">
              {modalType === 'inventory' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-