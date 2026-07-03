const Cart = require("../models/Cart");

// Helper — recalculate total
const calcTotal = (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);

// GET /api/cart
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) {
      return res.json({ success: true, cart: { items: [], totalAmount: 0 } });
    }
    res.json({ success: true, cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/cart
const addToCart = async (req, res) => {
  try {
    const { productId, productType, quantity, price, name, image } = req.body;

    if (!productId || !productType || !price || !name) {
      return res.status(400).json({ message: "productId, productType, price and name are required" });
    }

    if (!["Vehicle", "SparePart"].includes(productType)) {
      return res.status(400).json({ message: "productType must be Vehicle or SparePart" });
    }

    let cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) {
      const items = [{ productId, productType, quantity: quantity || 1, price, name, image }];
      cart = await Cart.create({
        userId: req.user.id,
        items,
        totalAmount: calcTotal(items),
      });
    } else {
      const existingIndex = cart.items.findIndex(
        (item) => item.productId.toString() === productId && item.productType === productType
      );

      if (existingIndex >= 0) {
        cart.items[existingIndex].quantity += quantity || 1;
      } else {
        cart.items.push({ productId, productType, quantity: quantity || 1, price, name, image });
      }

      cart.totalAmount = calcTotal(cart.items);
      await Cart.findOneAndUpdate(
        { userId: req.user.id },
        { items: cart.items, totalAmount: cart.totalAmount },
        { new: true }
      );
      cart = await Cart.findOne({ userId: req.user.id });
    }

    res.json({ success: true, cart });
  } catch (error) {
    console.error("CART ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/cart/:productId
const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const { productId } = req.params;

    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const itemIndex = cart.items.findIndex(
      (item) => item.productId.toString() === productId
    );
    if (itemIndex === -1) return res.status(404).json({ message: "Item not found in cart" });

    cart.items[itemIndex].quantity = quantity;
    const totalAmount = calcTotal(cart.items);

    const updated = await Cart.findOneAndUpdate(
      { userId: req.user.id },
      { items: cart.items, totalAmount },
      { new: true }
    );

    res.json({ success: true, cart: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/cart/clear
const clearCart = async (req, res) => {
  try {
    await Cart.findOneAndUpdate(
      { userId: req.user.id },
      { items: [], totalAmount: 0 }
    );
    res.json({ success: true, message: "Cart cleared" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/cart/:productId
const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    const cart = await Cart.findOne({ userId: req.user.id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const updatedItems = cart.items.filter(
      (item) => item.productId.toString() !== productId
    );
    const totalAmount = calcTotal(updatedItems);

    const updated = await Cart.findOneAndUpdate(
      { userId: req.user.id },
      { items: updatedItems, totalAmount },
      { new: true }
    );

    res.json({ success: true, cart: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart, clearCart };