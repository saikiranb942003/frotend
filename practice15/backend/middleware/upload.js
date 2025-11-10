const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ensure uploads folder exists 
const uploadPath = path.join(__dirname, 'uploads');
if(!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
}
// Storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadPath); // folder to save files
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  },
});

// Filter optional (if you want to allow only images)
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  }
  cb(new Error('Only images are allowed'));
};

const upload = multer({ storage, fileFilter });

module.exports = upload;
