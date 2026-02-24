import express from "express";
import ImageKit from "imagekit";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

console.log("IMAGEKIT_PUBLIC_KEY exists?", !!process.env.IMAGEKIT_PUBLIC_KEY);
console.log("IMAGEKIT_PRIVATE_KEY exists?", !!process.env.IMAGEKIT_PRIVATE_KEY);
console.log("IMAGEKIT_URL_ENDPOINT exists?", !!process.env.IMAGEKIT_URL_ENDPOINT);

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

app.get("/imagekit/auth", (req, res) => {
    const result = imagekit.getAuthenticationParameters();
    res.json(result);
});

app.listen(process.env.PORT || 3000, () =>
    console.log("Server running on port 3000")
);