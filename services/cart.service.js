const cart=require('../models/cart.model');
const product=require('../models/Products.model');
const httpTextMessages = require('../utils/httpTextMessages');
const calculateTotalPrice = async (items) => {
  let total = 0;

  for (const item of items) {
    const Product = await product.findById(item.productId);
  
console.log({
    product: Product,
    price: Product?.Price,
    quantity: item.Quantity
});
    if (!Product) {
      throw new Error("Product not found");
    }

    total += Product.Price * item.Quantity;
  }

  return total;
};
 const addToCart = async (cartData) => {

    try {
        const userId = cartData.userId;
        const existingCart = await cart.findOne({ userId });
        if (existingCart) {
           return updateCart(cartData);
        }
        if (cartData.items && cartData.items.length > 0) {
    

cartData.totalPrice = await calculateTotalPrice(cartData.items);
const newCart = new cart(cartData);
return await newCart.save();
return savedCart;

}else {
    throw new Error("Cart items are required");

}

    }catch (error) {
        throw new Error("Error adding to cart: " + error.message);
    }

 }
const updateCart = async (cartData) => {
    const userId = cartData.userId;

    cartData.totalPrice = await calculateTotalPrice(cartData.items);

    const updatedCart = await cart.findOneAndUpdate(
        { userId },
        cartData,
        { new: true }
    );

    return updatedCart;
};

const getCartByUserId = async (userId) => {
console.log(userId);

if (!userId) {
    throw new Error("User ID is required");
}
const usercart= await cart.findOne({userId})

return usercart;
}

const removeFromCart =async (userId,productId) => {
const userCart =await cart.findOne({userId });
if (!userCart) {
    throw new Error("Cart not found for the user");
}
// Find the item to be deleted in the cart
const deletedItem = userCart.items.find(
  item => item.productId.toString() === productId
);
console.log(deletedItem);

if (!deletedItem) {
    throw new Error("Product not found in the cart");
}

const updatedCart= await userCart.$set({ items: userCart.items.filter(item => item.productId.toString() !== productId) }).save();

userCart.totalPrice = await calculateTotalPrice(userCart.items);

await userCart.save();
return updatedCart;


}



module.exports = {
    addToCart,
    getCartByUserId,
    removeFromCart,
    updateCart
}  