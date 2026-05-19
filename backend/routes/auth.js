const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

router.post("/register", async(req,res)=>{
    const hashed = await bcrypt.hash(req.body.password,10);

    const user = await User.create({
        name:req.body.name,
        email:req.body.email,
        password:hashed
    });

    res.json(user);
});

router.post("/login", async(req,res)=>{
    const user = await User.findOne({email:req.body.email});

    if(!user) return res.status(400).json("No user");

    const match = await bcrypt.compare(req.body.password,user.password);

    if(!match) return res.status(400).json("Wrong password");

    const token = jwt.sign({id:user._id},"secret");

    res.json({token});
});

module.exports = router;