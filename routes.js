const express = require("express");
const shortid = require("shortid");
const URL = require("../models/Url");
const router = express.Router();
router.post("/shortURL", async (req, res) => {
    try {
        const { longURL } = req.body;
        if (!longURL) {
            return res.status(400).json({
                message: "Long URL is required"
            });
        }
        const shortId = shortid.generate();
        const newURL = await URL.create({
            shortId,
            longURL
        });
        res.status(201).json({
            shortURL: `http://localhost:3000/${shortId}`,
            data: newURL
        });
    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
});
router.get("/:shortId", async (req, res) => {
    try {
        const { shortId } = req.params;
        const urlData = await URL.findOneAndUpdate(
            { shortId },
            { $inc: { accessCount: 1 } },
            { new: true }
        );
        if (!urlData) {
            return res.status(404).json({
                message: "Short URL not found"
            });
        }
        res.redirect(urlData.longURL);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
router.patch("/:shortId", async (req, res) => {
    try {
        const { shortId } = req.params;
        const updatedData = await URL.findOneAndUpdate(
            { shortId },
            req.body,
            { new: true }
        );
        if (!updatedData) {
            return res.status(404).json({
                message: "Short URL not found"
            });
        }
        res.status(200).json({
            message: "Updated successfully",
            data: updatedData
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
module.exports = router;