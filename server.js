require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { v2: cloudinary } = require('cloudinary');

const app = express();

app.use(cors());

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET
});

// app.get('/photos', async (req, res) => {
//   try {

//     const result = await cloudinary.search
//       .expression('folder=focusfolio')
//       .max_results(500)
//       .execute();

//     const photos = result.resources.map(photo => ({
//       id: photo.asset_id,
//       publicId: photo.public_id,
//       url: photo.secure_url,
//       category: photo.public_id.split('/')[1] || 'Other'
//     }));

//     res.json(photos);

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: 'Failed to fetch photos' });
//   }
// });

app.get('/photos', async (req, res) => {
  try {

    const result = await cloudinary.search
      .expression('resource_type:image')
      .max_results(500)
      .execute();

    const photos = result.resources
      .filter(photo => photo.asset_folder?.startsWith('Focusfolio'))
      .map(photo => ({
        id: photo.asset_id,
        publicId: photo.public_id,
        url: photo.secure_url,
        category: photo.asset_folder.split('/')[1] || 'other'
      }));

    res.json(photos);

  } catch (err) {
    console.error(err);
    res.status(500).json(err);
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});