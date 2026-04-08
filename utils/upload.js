const multer = require("multer");
const { v4: uuid } = require("uuid");
const path = require("path");
const fs = require("fs");

// Ensure the upload directory exists
// const uploadDirectory = "uploads";
// if (!fs.existsSync(uploadDirectory)) {
//     fs.mkdirSync(uploadDirectory);
// }

const storage = multer.diskStorage({
    // destination: (req, file, cb) => {
    //     cb(null, uploadDirectory);
    // },
    filename: (req, file, cb) => {
        const fn = uuid() + path.extname(file.originalname);
        cb(null, fn);
    }
});

exports.uploadImage = multer({ storage }).single("image");