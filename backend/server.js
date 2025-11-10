const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser")
const compilerRoute = require("./routes/compiler")

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Example API endpoint
app.use("/api", compilerRoute);
// app.use("/api/data", compilerRoute);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
