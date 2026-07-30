const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const userRoutes = require("./routes/userRoutes");
const logger = require("./middleware/logger");
const skillRoutes = require("./routes/skillRoutes");
const errorHandler = require("./middleware/errorHandler");
require("dotenv").config();

const routes = require("./routes");
const authRoutes = require("./routes/authRoutes");




const app = express();


app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.use(logger);

app.use("/", routes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/skills", skillRoutes); 
app.use(errorHandler);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});