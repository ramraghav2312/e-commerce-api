const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
} = require("../controllers/authController");

const {protect} = require("../middlewares/authMiddleware");

// register user
router.post("/register", registerUser);

// login user
router.post("/login", loginUser);

router.get("/profile", protect, (req, res)=>{
    res.status(200).json({
        message:"You are authorized",
        user: req.user,
    });
});

module.exports = router;