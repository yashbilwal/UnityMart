import { useState, useEffect } from 'react';
import { Package, ArrowLeft, Calendar, MapPin, Phone, DollarSign } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Order, OrderItem } from '../types';

interface MyOrdersProps {
  onNavigate: (page: string) => void;
}

interface OrderWithItems extends Order {
  order_items: OrderItem[];
}

export const MyOrders = ({ onNavigate }: MyOrdersProps) => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<OrderWithItems | null>(null);

  useEffect(() => {
    if (!user) {
      onNavigate('login');
      return;
    }
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    if (!user) return;

    setLoading(true);
    const { data: ordersData, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items(*)
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (!error && ordersData) {
      setOrders(ordersData as any);
    }
    setLoading(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusStep = (status: string) => {
    const steps: { [key: string]: number } = {
      pending: 1,
      processing: 2,
      completed: 3,
      cancelled: 0,
    };
    return steps[status] || 0;
  };

  if (!user) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-8">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2 text-gray-600 hover:text-green-600 mb-6 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Home</span>
          </button>
          <div className="text-center py-12">
            <Package className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Orders Yet</h2>
            <p className="text-gray-600 mb-6">You haven't placed any orders yet</p>
            <button
              onClick={() => onNavigate('products')}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Start Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center space-x-2 text-gray-600 hover:text-green-600 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">My Orders</h1>

            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setSelectedOrder(order)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Order ID</p>
                      <p className="text-lg font-semibold text-gray-800">
                        #{order.id.substring(0, 8).toUpperCase()}
                      </p>
                    </div>
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4 py-4 border-t border-b border-gray-200">
                    <div>
                      <p className="text-sm text-gray-600">Order Date</p>
                      <p className="font-semibold text-gray-800">
                        {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Amount</p>
                      <p className="font-semibold text-green-600">₹{order.total_amount.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Items</p>
                      <p className="font-semibold text-gray-800">
                        {order.order_items?.length || 0} item(s)
                      </p>
                    </div>
                  </div>

                  <button className="text-green-600 hover:text-green-700 font-semibold text-sm">
                    View Details →
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            {selectedOrder ? (
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">Order Details</h2>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    ✕
                  </button>
                </div>

                <div className="mb-6 pb-6 border-b border-gray-200">
                  <p className="text-sm text-gray-600 mb-2">Order ID</p>
                  <p className="font-semibold text-gray-800 break-all">
                    {selectedOrder.id.substring(0, 12)}...
                  </p>
                </div>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Order Status</p>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                          getStatusStep(selectedOrder.status) >= 1
                            ? 'bg-green-600'
                            : 'bg-gray-300'
                        }`}
                      >
                        ✓
                      </div>
                      <span className="text-sm text-gray-700">Order Placed</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                          getStatusStep(selectedOrder.status) >= 2
                            ? 'bg-green-600'
                            : 'bg-gray-300'
                        }`}
                      >
                        ✓
                      </div>
                      <span className="text-sm text-gray-700">Processing</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                          getStatusStep(selectedOrder.status) >= 3
                            ? 'bg-green-600'
                            : 'bg-gray-300'
                        }`}
                      >
                        ✓
                      </div>
                      <span className="text-sm text-gray-700">Delivered</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pb-6 border-b border-gray-200">
                  <div className="flex items-start space-x-3">
                    <Calendar className="w-5 h-5 text-gray-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-gray-600">Order Date</p>
                      <p className="font-semibold text-gray-800">
                        {new Date(selectedOrder.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <DollarSign className="w-5 h-5 text-gray-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-gray-600">Total Amount</p>
                      <p className="font-semibold text-gray-800">
                        ₹{selectedOrder.total_amount.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-gray-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-gray-600">Shipping Address</p>
                      <p className="font-semibold text-gray-800">{selectedOrder.shipping_address}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone className="w-5 h-5 text-gray-600 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-gray-600">Contact Number</p>
                      <p className="font-semibold text-gray-800">{selectedOrder.phone}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-3">Items</p>
                  <div className="space-y-2">
                    {selectedOrder.order_items?.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-gray-600">
                          Item × {item.quantity}
                        </span>
                        <span className="font-semibold text-gray-800">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg shadow-md p-6">
                <Package className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <p className="text-center text-gray-700">
                  Click on any order to view detailed information and track your shipment
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
