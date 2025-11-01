
import asyncHandler from "express-async-handler";

export const userData = asyncHandler( async (req, res) => {
    res.json({
        message: "Hollo js"
    })
})