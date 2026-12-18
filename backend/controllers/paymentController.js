const path = require("path");
const catchAsyncErrors = require("../middlewares/catchAsyncErrors");
const ErrorHandler = require("../utils/errorHandler");
const dotenv = require("dotenv");
dotenv.config({ path: path.join(__dirname, "../config/config.env") });

const getStripe = () => {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  return require("stripe")(process.env.STRIPE_SECRET_KEY);
};

exports.processPayment = catchAsyncErrors(async (req, res, next) => {
  const items = req.body.items || [];
  if (items.length === 0) {
    return next(new ErrorHandler("Cart is empty", 400));
  }

  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    customer_email: req.user.email,
    phone_number_collection: {
      enabled: true,
    },
    line_items: items.map((item) => {
      const imageUrl = item.foodItem?.images?.[0]?.url;
      const validImages =
        imageUrl && /^https?:\/\//i.test(imageUrl) ? [imageUrl] : [];

      return {
        price_data: {
          currency: "inr",
          product_data: {
            name: item.foodItem.name,
            ...(validImages.length > 0 ? { images: validImages } : {}),
          },
          unit_amount: Math.round(item.foodItem.price * 100),
        },
        quantity: item.quantity,
      };
    }),
    mode: "payment",
    shipping_address_collection: {
      allowed_countries: ["US", "IN"],
    },
    shipping_options: [
      {
        shipping_rate_data: {
          display_name: "Delivery Charges",
          type: "fixed_amount",
          fixed_amount: {
            amount: 5500, // Amount in paise (e.g., 5500 = 55 INR)
            currency: "inr",
          },
          delivery_estimate: {
            minimum: {
              unit: "hour",
              value: 1,
            },
            maximum: {
              unit: "hour",
              value: 3,
            },
          },
        },
      },
    ],
    success_url: `${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.FRONTEND_URL}/cart`,
  });
  res.status(200).json({ url: session.url });
});

// exports.paymentDetails = catchAsyncErrors(async (req, res, next) => {
//   const session = await stripe.checkout.sessions.retrieve(
//     "cs_test_b1wjqczdc5wwaNj5FjvxipLWeKZIvZQvsbC2OjfC5FEZw5vJ8aJbdMPRYC",
//     {
//       expand: ["customer"],
//     }
//   );
// console.log(session);
//   res.json({
//     session,
//   });
// });

// Send stripe API Key   =>   /api/v1/stripeapi
exports.sendStripApi = catchAsyncErrors(async (req, res, next) => {
  res.status(200).json({
    stripeApiKey: process.env.STRIPE_API_KEY,
  });
});
