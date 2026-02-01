import express from "express";
const router = express.Router();
import trying from "../trial/hit_and_trial.js";

//import child routes
import userroutes from "./user.routes.js";

//testing index.routes.js connection....
router.get("/", (req, res) => {
  res.send("u are doing great....");
});

router.use("/api/user/", userroutes);

//trial part code...//
router.get("/id", trying.gettinng_user_id_from_jwt_token);
router.put("/api/user/profile", trying.getting_user_data);

export default router;
