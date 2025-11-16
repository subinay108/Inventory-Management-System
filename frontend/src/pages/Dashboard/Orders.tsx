import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Search, Eye, CheckCircle, Trash2, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { getOrders, deleteOrder, updateOrder } from "@/lib/api";
import OrderForm from "@/components/order-form";
import OrderDetailsDialog from "@/components/order-details-dialog";
import { toast } from "sonner";

// Define the Order type
interface Order {
  _id: string;
  user: {
    name: string;
    email: string;
  };
  orderItems: {
    name: string;
    quantity: number;
    image: string;
    price: number;
    product: string;
  }[];
  shippingAddress: {
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
  paymentResult?: {
    id?: string;
    status?: string;
    update_time?: string;
    email_address?: string;
  };
  taxPrice: number;
  shippingPrice: number;
  totalPrice: number;
  isPaid: boolean;
  paidAt?: string;
  isDelivered: boolean;
  deliveredAt?: string;
  createdAt: string;
  updatedAt: string;
}

export default function Orders() {
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await getOrders();
        setOrders(response.data);
      } catch (err) {
        toast.error("Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deleteOrder(id);
      setOrders(orders.filter((o) => o._id !== id));
      toast.success("Order deleted successfully");
    } catch (err) {
      toast.error("Failed to delete order");
    }
  };

  const handleSave = (savedOrder: Order) => {
    setOrders([...orders, savedOrder]);
    toast.success("Order created successfully");
  };

  const openForm = () => {
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
  };

  const openDetails = (order: Order) => {
    setSelectedOrderDetails(order);
    setIsDetailsOpen(true);
  };

  const closeDetails = () => {
    setSelectedOrderDetails(null);
    setIsDetailsOpen(false);
  };

  const handleMarkAsDelivered = async (id: string) => {
    try {
      const updatedOrder = await updateOrder(id, { isDelivered: true });
      setOrders(
        orders.map((o) => (o._id === id ? updatedOrder.data : o))
      );
      toast.success("Order marked as delivered");
    } catch (err) {
      toast.error("Failed to mark order as delivered");
    }
  };

  const filtered = orders.filter(
    (order) =>
      (order.user && order.user.name.toLowerCase().includes(search.toLowerCase())) ||
      (order._id && order._id.toLowerCase().includes(search.toLowerCase()))
  );

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-3">
        <h1 className="text-3xl font-bold">Orders</h1>
        <Button className="flex items-center gap-2" onClick={openForm}>
          <PlusCircle size={18} /> Create Order
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4">
          <div className="flex items-center w-full sm:w-1/2">
            <Search className="mr-2 text-gray-500" size={18} />
            <Input
              placeholder="Search by order ID or customer name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filtered.map((order) => (
                <TableRow
                  key={order._id}
                  className={cn(
                    order.isDelivered && "bg-green-50"
                  )}
                >
                  <TableCell className="font-medium">{order._id}</TableCell>
                  <TableCell>{order.user.name}</TableCell>
                  <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell>₹{order.totalPrice}</TableCell>

                  {/* Payment Badge */}
                  <TableCell>
                    <Badge
                      variant={
                        order.isPaid
                          ? "default"
                          : "secondary"
                      }
                    >
                      {order.isPaid ? "Paid" : "Not Paid"}
                    </Badge>
                  </TableCell>

                  {/* Delivery Status Badge */}
                  <TableCell>
                    <Badge
                      variant={
                        order.isDelivered
                          ? "default"
                          : "outline"
                      }
                    >
                      {order.isDelivered ? "Delivered" : "Pending"}
                    </Badge>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="icon" title="View Details" onClick={() => openDetails(order)}>
                      <Eye size={16} />
                    </Button>
                    {!order.isDelivered && (
                      <Button variant="outline" size="icon" title="Mark Delivered" onClick={() => handleMarkAsDelivered(order._id)}>
                        <CheckCircle size={16} />
                      </Button>
                    )}
                    <Button variant="destructive" size="icon" title="Delete Order" onClick={() => handleDelete(order._id)}>
                      <Trash2 size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <OrderForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSave={handleSave}
      />
      <OrderDetailsDialog
        isOpen={isDetailsOpen}
        onClose={closeDetails}
        order={selectedOrderDetails}
      />
    </div>
  );
}
