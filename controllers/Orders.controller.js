const OrderService=require("../services/Orders.service")
const HttpText=require("../utils/httpTextMessages")

const ShowAllOrders=async(req,res)=>{
try {
    const header=req.headers.authorization
   const token= header.split(" ")[1]

const orders= await OrderService.ShowAllOrders(req,res);
   
res.status(200).json({status:"Success",Orders:orders})
} catch (error) {
    return res.status(500).json({ message: "Error show orders", error: error.message });
}

}
const CreateOrder=async(req,res,next)=>{
    try {
        const OrderData=req.body
        await OrderService.CreateOrder(OrderData,req,res,next)
res.status(200).json({status:HttpText.SUCCESS,Message:"Order created successfully"})

    } catch (error) {
        res.status(500).json({ message: "Error creating order", error: error.message });
    }
}


const getOrderById=async(req,res)=>{
try {
    const orederId= req.params.Id

const Oerder= await OrderService.getOrderById(orederId)

res.status(200).json({status:HttpText.SUCCESS,Order:Oerder})


} catch (error) {
    res.status(500).json({ message: "Error getting order by ID", error: error.message });
}
}
const UpdateOrderStatus=async(req,res)=>{
try {
    const OrderId=req.params.Id
const status=req.body.status
const order= await OrderService.UpdateOrderStatus(OrderId,status)

res.status(200).json({status:HttpText.SUCCESS,message:"Order status updated successfully",Order:order})


} catch (error) {
    res.status(500).json({ message: "Error updating order status", error: error.message });
}


}

const CancelOrder=async(req,res)=>{
    try {
        const OrderId=req.params.Id
    const status=req.body.status
    const order= await OrderService.CancelOrder(OrderId,status)

res.status(200).json({status:HttpText.SUCCESS,message:"Order canceled successfully",Order:order})


} catch (error) {
    res.status(500).json({ message: "Error canceling order", error: error.message });
}

}

module.exports={
ShowAllOrders,
CreateOrder,
getOrderById,
UpdateOrderStatus,
CancelOrder
}
