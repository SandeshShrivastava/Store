const { default: mongoose } = require("mongoose");
const mongooose = require("mongoose");
const subscriberSchema = new mongooose.Schema({
    email :{
        type : String,
        requried :true,
        unique : true,
        trim : true,
        lowercase : true
    },
    subscribedAt: {
        type : Date,
        default: Date.now,
    }
})
module.exports = mongoose.model("subscriber" , subscriberSchema)