const { Router } = require("express");
const authController = require("../controllers/auth.controller");

const authRouter = Router();
const authMiddleware = require("../middlewares/auth.middleware");
authRouter.post("/register", authController.registerUserController);
authRouter.post("/login", authController.loginUserController);


// get method clear token  
authRouter.get("/logout",authController.logoutUserController)




//get current logged in user details private
authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController)
module.exports = authRouter;
