
const cartService = require('../services/cart.service');
const httpTextMessages = require('../utils/httpTextMessages');

const addToCart = async (req, res) => {
try {
       const cartData = req.body;
   const result =await cartService.addToCart(cartData);
    res.status(201).json({ message: httpTextMessages.CART_ADDED_SUCCESSFULLY, data: result });
} catch (error) {
    res.status(500).json({ message: httpTextMessages.INTERNAL_SERVER_ERROR, error: error.message });
}
 
}

const updateCart = async (req, res) =>{
try{

const cartData=req.body;
const result =await cartService.updateCart(cartData);


res.status(200).json({ message: httpTextMessages.CART_UPDATED_SUCCESSFULLY, data: result });



}catch (error) {
    res.status(500).json({ message: httpTextMessages.INTERNAL_SERVER_ERROR, error: error.message });

}


}
const getCartByUserId = async (req, res) => {
    try {
    const userId = req.params.userId;
        
    const result = await cartService.getCartByUserId(userId);
    if (!result) {
        return res.status(404).json({ message: httpTextMessages.CART_NOT_FOUND });
    }
    res.status(200).json({ message: httpTextMessages.CART_FOUND, data: result });
} catch (error) {
    res.status(500).json({ message: httpTextMessages.INTERNAL_SERVER_ERROR, error: error.message });
}
}


const RemoveFromCart= async (req,res)=>{
    try {
        const { userId, productId } = req.params;
const removedItem= await cartService.removeFromCart(userId, productId);
res.status(200).json({ message: httpTextMessages.CART_ITEM_REMOVED_SUCCESSFULLY, data: removedItem });
    } catch (error) {
        res.status(500).json({ message: httpTextMessages.INTERNAL_SERVER_ERROR, error: error.message });
    }

}



module.exports = {
    addToCart,
    updateCart,
    getCartByUserId,
    RemoveFromCart
    
}