import Order from "../models/Order.js";
import Product from "../models/Product.js";

// Get all orders
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email");
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error });
  }
};

// Create new order
export const createOrder = async (req, res) => {
  try {
    const { orderItems, shippingAddress, paymentMethod, taxPrice, shippingPrice } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: "Order must have at least one item." });
    }

    const items = [];
    let itemsPrice = 0; // Renamed from totalPrice to avoid confusion
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.product}` });
      }
      const itemPrice = product.price * item.quantity;
      itemsPrice += itemPrice;
      items.push({
        name: product.name,
        quantity: item.quantity,
        image: product.image || 'image',
        price: product.price,
        product: item.product,
      });
    }

    const calculatedTaxPrice = taxPrice || 0;
    const calculatedShippingPrice = shippingPrice || 0;
    const totalPrice = itemsPrice + calculatedTaxPrice + calculatedShippingPrice;

    const order = await Order.create({
      user: req.user._id,
      orderItems: items,
      shippingAddress,
      paymentMethod,
      taxPrice: calculatedTaxPrice,
      shippingPrice: calculatedShippingPrice,
      totalPrice,
    });

    res.status(201).json(order);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error creating order", error });
  }
};

// Update order status
export const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { isPaid, isDelivered, paymentResult } = req.body;

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (isPaid !== undefined) {
      order.isPaid = isPaid;
      if (isPaid && !order.paidAt) {
        order.paidAt = Date.now();
      }
    }

    if (isDelivered !== undefined) {
      order.isDelivered = isDelivered;
      if (isDelivered && !order.deliveredAt) {
        order.deliveredAt = Date.now();
      }
    }

    if (paymentResult) {
      order.paymentResult = paymentResult;
    }

    const updatedOrder = await order.save();
    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: "Error updating order", error });
  }
};

// Delete order
export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findByIdAndDelete(id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting order", error });
  }
};
