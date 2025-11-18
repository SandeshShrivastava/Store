const express = require("express");
const Order = require("../models/Order");
const { protect, admin } = require("../Middleware/authMiddleware");

const router = express.Router();

/// @route   PUT /api/admin/orders/:id
// @desc    Update order status
// @access  Private/Admin
router.put("/:id", protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      order.status = req.body.status || order.status;

      if (req.body.status === "Delivered") {
        order.isDelivered === true;
        order.deliveredAt = Date.now(); // ✅ Use this for timestamp
      }

      const updatedOrder = await order.save();
      res.status(200).json(updatedOrder);
    } else {
      res.status(404).json({ message: "Order not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});
// @route delet /api.order/:id

router.delete("/:id",protect,admin , async (req,res)=>{
  try {
     const order =await Order.findById(req.params.id);
     if(order){
      await order.deleteOne()
      res.json({message : " Order Removed"});
     }else{
       res.status(404).json({message : "Order Not Found"})
     }
  } catch (error) {
    console.log(error);
    res.status(500).json({message : "Server Error"})
  }
})


module.exports = router;
