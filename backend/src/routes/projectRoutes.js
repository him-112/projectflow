const express = require("express")
const { getProjects, createProjects } = require("../controllers/projectController");
const authMiddleware = require("../middleware/authMiddleware");
const { check, validationResult } = require("express-validator");

const router = express.Router();

const validateProject = [
    check("title", "Title is required").not().isEmpty().trim().escape(),
    (req, res, next) => {
        const errors = validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json( { errors: errors.array() });
        }
        next()
    },
];

router.get("/", authMiddleware, getProjects);

router.post("/", [authMiddleware, validateProject], createProjects);

module.exports = router;