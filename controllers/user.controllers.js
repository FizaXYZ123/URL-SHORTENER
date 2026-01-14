const User = require("../models/user");
// const {v4:uuidv4} = require("uuid");
const {setUser} = require("../service/auth")

async function createUserSignup(req,res) {
    const {name,email,password} = req.body;

    await User.create({
        name,
        email,
        password
    });

    return res.status(201).render("login");
}

async function handleLogin(req,res) {
    const {email,password} = req.body;
    const user = await User.findOne({email,password});

    if(!user){
        return res.render("login",{message : "incorrect email or password"});
    }

    
    const token = setUser(user);

    res.cookie("jwt",token);

    return res.render("home");
}

module.exports = {
    createUserSignup,
    handleLogin,
}
