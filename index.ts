
import express from "express";
import path from "path";
import { router } from "./routes";

const app = express();
const PORT = process.env.PORT || 3001;



app.set("view engine", "ejs")
app.set("views", path.join(process.cwd(), "views"));


app.use(express.static(path.join(process.cwd(), "public")));
app.use("/", router);


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

