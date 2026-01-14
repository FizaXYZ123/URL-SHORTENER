const express = require("express");

const router = express.Router();
const {handleGeneratenewUrl,getAnalytics} = require("../controllers/url.controller")

router.post("/", handleGeneratenewUrl);
router.get("/analytics/:shortid",getAnalytics)

module.exports = router;