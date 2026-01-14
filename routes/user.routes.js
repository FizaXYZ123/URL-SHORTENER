const express = require ("express");
const router = express.Router();
const {createUserSignup,handleLogin} = require("../controllers/user.controllers");

router.post ("/",createUserSignup);
router.post("/login",handleLogin);



module.exports = router;
