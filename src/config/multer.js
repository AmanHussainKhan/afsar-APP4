// // src/config/multer.js
// const multer = require('multer');
// const multerS3 = require('multer-s3');
// const s3 = require('./s3');
// const path = require('path');

// const fileFilter = (req, file, cb) => {
//   // Accept only images
//   const ext = path.extname(file.originalname).toLowerCase();
//   if (ext === '.png' || ext === '.jpg' || ext === '.jpeg') {
//     cb(null, true);
//   } else {
//     cb(new Error('Only images are allowed'));
//   }
// };

// // Single file upload
// const uploadSingle = multer({
//   fileFilter,
//   storage: multerS3({
//     s3,
//     bucket: process.env.AWS_BUCKET_NAME,
//     acl: 'public-read', // public access to URL
//     key: (req, file, cb) => {
//       const fileName = `single/${Date.now()}_${file.originalname}`;
//       cb(null, fileName);
//     },
//   }),
// });

// // Multiple files upload
// const uploadMultiple = multer({
//   fileFilter,
//   storage: multerS3({
//     s3,
//     bucket: process.env.AWS_BUCKET_NAME,
//     acl: 'public-read',
//     key: (req, file, cb) => {
//       const fileName = `multiple/${Date.now()}_${file.originalname}`;
//       cb(null, fileName);
//     },
//   }),
// });

// module.exports = { uploadSingle, uploadMultiple };
