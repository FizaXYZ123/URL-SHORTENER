const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const cookieParser = require("cookie-parser")

const connectDB = require("./connect");


const URL = require("./models/url");

// routes
const urlRoute = require("./routes/url.routes");
const staticRoute = require("./routes/static.routes");
const userRoute = require("./routes/user.routes");
const app = express();
const port = 3001;

// middlewares 
const {restrictToLoggedInUser,checkAuth} = require("./middlewares/auth.middleware")


app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.set("view engine","ejs");
app.set("views",path.resolve("./views"))

connectDB("mongodb://localhost:27017/short-url").then(()=>console.log("mongodb connected")).catch((err)=>console.log(err));

app.use("/url",restrictToLoggedInUser,urlRoute);
app.use("/user",userRoute)

app.use("/",checkAuth,staticRoute)

app.get("/:shortid",async(req,res)=>{
    const shortId = req.params.shortid;

    const entry  = await URL.findOneAndUpdate({shortId},{
        $push : {
            visitHistory : {
                timestamp : Date.now(),
            }
        }
    })

     res.redirect(entry.redirectUrl);

})






app.listen(port,()=>console.log(`server started at port ${port}`));

