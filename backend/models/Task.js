const mongoose = require("mongoose");

module.exports = mongoose.model("Task", {
    title:String,
    status:{
        type:String,
        default:"Pending"
    }
});