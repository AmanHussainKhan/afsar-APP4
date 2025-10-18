// // src/modules/camera/camera.controller.js
// const { uploadSingle, uploadMultiple } = require('../../config/multer');

// exports.uploadSingleImage = (req, res) => {
//   uploadSingle.single('image')(req, res, function (err) {
//     if (err) {
//       console.error('Upload error:', err);
//       return res.status(400).json({ message: err.message });
//     }
//     if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

//     res.status(200).json({
//       message: 'Image uploaded successfully',
//       url: req.file.location,
//     });
//   });
// };

// exports.uploadMultipleImages = (req, res) => {
//   uploadMultiple.array('images', 10)(req, res, function (err) {
//     if (err) {
//       console.error('Upload error:', err);
//       return res.status(400).json({ message: err.message });
//     }
//     if (!req.files || req.files.length === 0)
//       return res.status(400).json({ message: 'No files uploaded' });

//     const urls = req.files.map((file) => file.location);

//     res.status(200).json({
//       message: 'Images uploaded successfully',
//       urls,
//     });
//   });
// };
