
const shortid = require("shortid")
const URL = require("../models/url")

async function handleGeneratenewUrl(req,res){
    let data = req.body;


    if(!data.url){
        return res.status(404).json({message:"url is required"});
    }

    let shortId = shortid.generate();
    await URL.create({
        shortId : shortId,
        redirectUrl : data.url,
        visitHistory : [],
        createdBy : req.user._id
    })

    // return res.json({id : shortId});
    return res.render("home",{id : shortId});

}

async function getAnalytics(req,res){
const shortId = req.params.shortid;
const result = await URL.findOne({shortId});
return res.json({totalClicks : result.visitHistory.length,analytics : result.visitHistory})
}

module.exports = {
    handleGeneratenewUrl,
    getAnalytics,
}