const Order = require("../models/order");
const Cart = require("../models/cartModel");
const { ObjectId } = require("mongodb");
const path = require("path");
const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middlewares/catchAsyncErrors");
const dotenv = require("dotenv");

//setting up config file
dotenv.config({ path: path.join(__dirname, "../config/config.env") });

const getStripe = () => {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  return require("stripe")(process.env.STRIPE_SECRET_KEY);
};

// Create a new order   =>  /api/v1/eats/orders/new
exports.newOrder = catchAsyncErrors(async (req, res, next) => {
  const { session_id } = req.body;

  if (!session_id) {
    return next(new ErrorHandler("Stripe session_id is required", 400));
  }

  const stripe = getStripe();
  const session = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["customer"],
  });

  // Idempotency check in case /success page reloads
  if (session.payment_intent) {
    const existingOrder = await Order.findOne({
      "paymentInfo.id": session.payment_intent,
    });
    if (existingOrder) {
      return res.status(200).json({
        success: true,
        order: existingOrder,
      });
    }
  }

  const cart = await Cart.findOne({ user: req.user._id })
    .populate({
      path: "items.foodItem",
      select: "name price images",
    })
    .populate({
      path: "restaurant",
      select: "name",
    });

  if (!cart || !cart.items || cart.items.length === 0) {
    return next(new ErrorHandler("Cart is empty or order already placed", 400));
  }

  const shippingDetails =
    session.shipping_details ||
    session.collected_information?.shipping_details ||
    {};
  const addressObj =
    shippingDetails.address || session.customer_details?.address || {};

  const line1 = addressObj.line1 || "N/A";
  const line2 = addressObj.line2 ? ` ${addressObj.line2}` : "";

  const deliveryInfo = {
    address: `${line1}${line2}`,
    city: addressObj.city || "N/A",
    phoneNo: session.customer_details?.phone || "N/A",
    postalCode: addressObj.postal_code || "N/A",
    country: addressObj.country || "N/A",
  };

  const validItems = cart.items.filter((item) => item.foodItem);
  const orderItems = validItems.map((item) => ({
    name: item.foodItem.name,
    quantity: item.quantity,
    image: item.foodItem.images?.[0]?.url || "/images/images.png",
    price: item.foodItem.price,
    fooditem: item.foodItem._id,
  }));

  const paymentInfo = {
    id: session.payment_intent || session.id,
    status: session.payment_status,
  };

  const order = await Order.create({
    orderItems,
    deliveryInfo,
    paymentInfo,
    deliveryCharge: +(session.shipping_cost?.amount_subtotal || 0) / 100,
    itemsPrice: +(session.amount_subtotal || 0) / 100,
    finalTotal: +(session.amount_total || 0) / 100,
    user: req.user.id,
    restaurant: cart.restaurant?._id,
    paidAt: Date.now(),
  });

  await Cart.findOneAndDelete({ user: req.user._id });

  res.status(200).json({
    success: true,
    order,
  });
});

// Get single order   =>   /api/v1/orders/:id
exports.getSingleOrder = catchAsyncErrors(async (req, res, next) => {
  const order = await Order.findById(req.params.id)
    .populate("user", "name email")
    .populate("restaurant")
    .exec();

  if (!order) {
    return next(new ErrorHandler("No Order found with this ID", 404));
  }

  res.status(200).json({
    success: true,
    order,
  });
});

// Get logged in user orders   =>   /api/v1/orders/me
exports.myOrders = catchAsyncErrors(async (req, res, next) => {
  // Get the user ID from req.user
  const userId = new ObjectId(req.user.id);
  // Find orders for the specific user using the retrieved user ID
  const orders = await Order.find({ user: userId })
    .populate("user", "name email")
    .populate("restaurant")
    .exec();

  res.status(200).json({
    success: true,
    orders,
  });
});

// Get all orders - ADMIN  =>   /api/v1/admin/orders/
exports.allOrders = catchAsyncErrors(async (req, res, next) => {
  const orders = await Order.find();

  let totalAmount = 0;

  orders.forEach((order) => {
    totalAmount += order.finalTotal;
  });

  res.status(200).json({
    success: true,
    totalAmount,
    orders,
  });
});
