
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { createOrder, updateOrder, getProducts } from "@/lib/api";
import { PlusCircle, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface Order {
  _id?: string;
  user?: string; // Assuming user ID is a string on the frontend
  orderItems: {
    name: string;
    quantity: number;
    image: string;
    price: number;
    product: string; // Product ID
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
  taxPrice?: number;
  shippingPrice?: number;
  totalPrice?: number;
  isPaid?: boolean;
  paidAt?: string; // Date as string
  isDelivered?: boolean;
  deliveredAt?: string; // Date as string
}

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
}

interface OrderFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (order: any) => void;
  order?: Order | null;
}

export default function OrderForm({
  isOpen,
  onClose,
  onSave,
  order,
}: OrderFormProps) {
  const [formData, setFormData] = useState<Order>({
    orderItems: [{ product: "", quantity: 1, name: "", image: "", price: 0 }],
    shippingAddress: {
      address: "",
      city: "",
      postalCode: "",
      country: "",
    },
    paymentMethod: "Stripe",
  });
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getProducts();
        setProducts(response.data);
      } catch (error) {
        toast.error("Failed to fetch products");
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (order) {
      setFormData(order);
    } else {
      setFormData({
        orderItems: [{ product: "", quantity: 1, name: "", image: "", price: 0 }],
        shippingAddress: {
          address: "",
          city: "",
          postalCode: "",
          country: "",
        },
        paymentMethod: "Stripe",
      });
    }
  }, [order]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name.startsWith("shippingAddress.")) {
      const field = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        shippingAddress: { ...prev.shippingAddress, [field]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleItemChange = (index: number, field: string, value: string | number) => {
    const newItems = [...formData.orderItems];
    if (field === "product") {
      const selectedProduct = products.find((p) => p._id === value);
      if (selectedProduct) {
        newItems[index] = {
          ...newItems[index],
          product: value as string,
          name: selectedProduct.name,
          image: selectedProduct.image, // Assuming product has an image field
          price: selectedProduct.price,
        };
      } else {
        newItems[index] = {
          ...newItems[index],
          product: value as string,
          name: "",
          image: "",
          price: 0,
        };
      }
    } else {
      (newItems[index] as any)[field] = value;
    }
    setFormData((prev) => ({ ...prev, orderItems: newItems }));
  };

  const addItem = () => {
    setFormData((prev) => ({
      ...prev,
      orderItems: [...prev.orderItems, { product: "", quantity: 1, name: "", image: "", price: 0 }],
    }));
  };

  const removeItem = (index: number) => {
    const newItems = formData.orderItems.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, orderItems: newItems }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      let savedOrder;
      if (order) {
        savedOrder = await updateOrder(order._id!, formData);
      } else {
        savedOrder = await createOrder(formData);
      }
      onSave(savedOrder.data);
      onClose();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to save order");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[625px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{order ? "Edit Order" : "Create Order"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div>
              <Label>Shipping Address</Label>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <Input
                  name="shippingAddress.address"
                  placeholder="Address"
                  value={formData.shippingAddress.address}
                  onChange={handleChange}
                />
                <Input
                  name="shippingAddress.city"
                  placeholder="City"
                  value={formData.shippingAddress.city}
                  onChange={handleChange}
                />
                <Input
                  name="shippingAddress.postalCode"
                  placeholder="Postal Code"
                  value={formData.shippingAddress.postalCode}
                  onChange={handleChange}
                />
                <Input
                  name="shippingAddress.country"
                  placeholder="Country"
                  value={formData.shippingAddress.country}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div>
              <Label>Payment Method</Label>
              <Input
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                className="mt-2"
              />
            </div>
            <div>
              <Label>Items</Label>
              {formData.orderItems.map((item, index) => (
                <div key={index} className="flex items-center gap-2 mt-2">
                  <select
                    value={item.product}
                    onChange={(e) => handleItemChange(index, "product", e.target.value)}
                    className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">Select a product</option>
                    {products.map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <Input
                    type="number"
                    value={item.quantity}
                    onChange={(e) =>
                      handleItemChange(index, "quantity", parseInt(e.target.value))
                    }
                    className="w-24"
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    onClick={() => removeItem(index)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-2"
                onClick={addItem}
              >
                <PlusCircle size={16} className="mr-2" />
                Add Item
              </Button>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
