const express = require("express");
const { registerMember } = require("../controllers/memberController");

const router = express.Router();

router.post("/member-registration", registerMember);

module.exports = router;
