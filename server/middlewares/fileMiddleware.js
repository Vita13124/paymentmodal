const path = require("path");
const multer = require("multer");

// --- Настройки хранилища ---
const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, "public/assets/checks");
    },
    filename(req, file, cb) {
        const id = req.headers["x-id"];
        const type = req.headers["type"];
        console.log(id, type);

        const fileName = id + "_" + type + "_" + file.originalname;
        cb(null, fileName);
    }
});

// --- Разрешённые форматы ---
const types = [
    // документы + фото
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/jpg',

    // видео
    'video/mp4',
    'video/quicktime',
    'video/webm',
    'video/x-msvideo',
    'video/x-matroska'
];

const fileFilter = (req, file, cb) => {
    if (types.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(null, false);
    }
};

const upload = multer({ storage, fileFilter });

// --- Middleware для формирования ссылки ---
const addFileUrl = (req, res, next) => {
    console.log("этап1 ")
    if (req.file) {
        console.log("этап2 ")

        const baseUrl = process.env.API_URL;

        const filePath = `assets/checks/${req.file.filename}`;

        req.body.file = `${baseUrl}${filePath}`;
    }
    next();
};

module.exports = {
    upload,
    addFileUrl
};
