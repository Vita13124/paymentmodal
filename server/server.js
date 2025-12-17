require("dotenv").config();
const cors = require("cors")
const axios = require("axios")
const express = require("express");
const { addFileUrl, upload } = require("./middlewares/fileMiddleware");
const app = express();
const PORT = process.env.PORT;

// чтобы парсить JSON
app.use(express.json());


app.use(cors({
    credentials: true,
    origin: [process.env.CLIENT_URL_AGENT],
    optionsSuccessStatus: 200
}));
// простой роут
app.post("/api/get_order", async (req, res) => {
    const response = await axios.post(process.env.SERVER_URL + "/api/get_order", req.body)
    return res.json(response.data)
});
app.post("/api/cancel_order_payin", async (req, res) => {
    const response = await axios.post(process.env.SERVER_URL + "/api/cancel_order_payin", req.body)

    return res.json(response.data)
});
app.post("/api/set_check", upload.single('check'), addFileUrl, async (req, res) => {

    console.log({ PASS_TOKEN_VERIFY7814123: process.env.PASS_TOKEN_VERIFY, ...req.body },req.headers)
    const body = { ...req.body,PASS_TOKEN_VERIFY7814123: process.env.PASS_TOKEN_VERIFY }
    console.log({PASS_TOKEN_VERIFY7814123: process.env.PASS_TOKEN_VERIFY})
    const response = await axios.post(
        process.env.SERVER_URL + "/api_merchant/payin_set_check",
        body,             // если тебе нужны только поля
        {
            headers: {
               PASS_TOKEN_VERIFY7814123: process.env.PASS_TOKEN_VERIFY
            }
        }
    );

    return res.json(response.data);
});

app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});
