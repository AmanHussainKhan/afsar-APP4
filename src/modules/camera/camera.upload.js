// // src/modules/camera/camera.upload.js
// const multer = require('multer');
// const multerS3 = require('multer-s3');
// const s3 = require('../../config/awsS3');

// const bucketName = process.env.S3_BUCKET_NAME;

// const fileFilter = (req, file, cb) => {
//   if (file.mimetype.startsWith('image/')) {
//     cb(null, true);
//   } else {
//     cb(new Error('Only image files are allowed!'), false);
//   }
// };

// const uploadSingle = multer({
//   storage: multerS3({
//     s3,
//     bucket: bucketName,
//     acl: 'public-read',
//     key: (req, file, cb) => {
//       const filename = `${Date.now()}-${file.originalname}`;
//       cb(null, filename);
//     }
//   }),
//   fileFilter,
//   limits: { fileSize: 5 * 1024 * 1024 } // 5MB
// });

// const uploadMultiple = multer({
//   storage: multerS3({
//     s3,
//     bucket: bucketName,
//     acl: 'public-read',
//     key: (req, file, cb) => {
//       const filename = `${Date.now()}-${file.originalname}`;
//       cb(null, filename);
//     }
//   }),
//   fileFilter,
//   limits: { fileSize: 5 * 1024 * 1024 } // 5MB
// });

// module.exports = { uploadSingle, uploadMultiple };
