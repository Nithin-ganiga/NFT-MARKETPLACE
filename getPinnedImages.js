const axios = require('axios');
require('dotenv').config();

const PINATA_JWT = `Bearer ${process.env.VITE_PINATA_JWT_KEY}`;

const getPinnedImages = async () => {
  try {
    const response = await axios.get('https://api.pinata.cloud/data/pinList?status=pinned&pageLimit=1000', {
      headers: {
        Authorization: PINATA_JWT,
        'Content-Type': 'application/json',
      },
    });

    const allFiles = response.data.rows;

    const metadataFiles = allFiles.filter(file => file.mime_type === 'application/json');
    const imageFiles = allFiles.filter(file => file.mime_type && file.mime_type.startsWith('image/'));

    return { metadataFiles, imageFiles };
  } catch (error) {
    console.error('Error fetching pinned files:', error);
    throw error;
  }
};

module.exports = getPinnedImages;
