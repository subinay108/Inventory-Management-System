
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

interface OrderItem {
  name: string;
  quantity: number;
  image: string;
  price: number;
  product: string;
}

interface ShippingAddress {
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

interface Order {
  _id: string;
  user: {
    name: string;
    email: string;
  };
  orderItems: OrderItem[];
  shippingAddress: ShippingAddress;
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

interface OrderDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
}

export default function OrderDetailsDialog({
  isOpen,
  onClose,
  order,
}: OrderDetailsDialogProps) {
  if (!order) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Order Details - {order._id}</DialogTitle>
          <DialogDescription>
            Detailed information about the order.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <div>
            <h3 className="text-lg font-semibold">Customer Information</h3>
            <p>
              <strong>Name:</strong> {order.user.name}
            </p>
            <p>
              <strong>Email:</strong> {order.user.email}
            </p>
          </div>

          <Separator />

          <div>
            <h3 className="text-lg font-semibold">Shipping Address</h3>
            <p>{order.shippingAddress.address}</p>
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.postalCode}
            </p>
            <p>{order.shippingAddress.country}</p>
          </div>

          <Separator />

          <div>
            <h3 className="text-lg font-semibold">Order Items</h3>
            {order.orderItems.map((item) => (
              <div key={item.product} className="flex justify-between items-center py-1">
                <span>
                  {item.name} x {item.quantity}
                </span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <Separator />

          <div>
            <h3 className="text-lg font-semibold">Payment & Pricing</h3>
            <p>
              <strong>Payment Method:</strong> {order.paymentMethod}
            </p>
            <p>
              <strong>Tax Price:</strong> ₹{order.taxPrice.toFixed(2)}
            </p>
            <p>
              <strong>Shipping Price:</strong> ₹{order.shippingPrice.toFixed(2)}
            </p>
            <p className="text-xl font-bold">
              <strong>Total Price:</strong> ₹{order.totalPrice.toFixed(2)}
            </p>
            <p>
              <strong>Paid:</strong> {order.isPaid ? "Yes" : "No"}
            </p>
            <p>
              <strong>Delivered:</strong> {order.isDelivered ? "Yes" : "No"}
            </p>
          </div>

          <Separator />

          <div>
            <h3 className="text-lg font-semibold">Dates</h3>
            <p>
              <strong>Ordered On:</strong>{" "}
              {new Date(order.createdAt).toLocaleString()}
            </p>
            <p>
              <strong>Last Updated:</strong>{" "}
              {new Date(order.updatedAt).toLocaleString()}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
