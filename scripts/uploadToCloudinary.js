/**
 * Cloudinary Upload Script
 * 
 * Instructions:
 * 1. Install Cloudinary CLI: npm install -g cloudinary
 * 2. Set up Cloudinary credentials:
 *    cloudinary login
 * 3. Run this script: node scripts/uploadToCloudinary.js
 * 
 * Or use the Cloudinary Dashboard to upload manually.
 */

import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure Cloudinary with your credentials
cloudinary.config({
  cloud_name: 'dqrb9sesl',
  api_key: '197895112772192',
  api_secret: 'V7iwVjJ1ybmteIVt5RCaNYJGYxc'
});

// Video files to upload
const videoFiles = [
  // Ring videos
  { local: 'public/images/ring/folder1/IMG_1621.MP4', folder: 'jdphotostudio/ring', name: 'IMG_1621' },
  { local: 'public/images/ring/folder2/IMG_7117.MP4', folder: 'jdphotostudio/ring', name: 'IMG_7117' },
  
  // Earring videos
  { local: 'public/images/earring/images/1/IMG_6268.MP4', folder: 'jdphotostudio/earring', name: 'IMG_6268' },
  { local: 'public/images/earring/images/2/IMG_4247.MP4', folder: 'jdphotostudio/earring', name: 'IMG_4247' },
  
  // Necklace set videos
  { local: 'public/images/necklaceset/images/1/IMG_3426.MP4', folder: 'jdphotostudio/necklaceset', name: 'IMG_3426' },
  
  // Pendal videos
  { local: 'public/images/pendal/images/1/IMG_3531.MP4', folder: 'jdphotostudio/pendal', name: 'IMG_3531' },
  { local: 'public/images/pendal/images/2/IMG_2458.MP4', folder: 'jdphotostudio/pendal', name: 'IMG_2458' },
  { local: 'public/images/pendal/images/3/IMG_5288.MP4', folder: 'jdphotostudio/pendal', name: 'IMG_5288' },
  
  // Pendal set videos
  { local: 'public/images/pendalset/images/1/IMG_7288.MP4', folder: 'jdphotostudio/pendalset', name: 'IMG_7288' },
  
  // 360 Normal videos
  { local: 'public/images/360_normal/images/IMG_7309.MP4', folder: 'jdphotostudio/360_normal', name: 'IMG_7309' },
  { local: 'public/images/360_normal/images/IMG_7353.MP4', folder: 'jdphotostudio/360_normal', name: 'IMG_7353' },
  { local: 'public/images/360_normal/images/IMG_7922.MP4', folder: 'jdphotostudio/360_normal', name: 'IMG_7922' },
  { local: 'public/images/360_normal/images/IMG_7993.MP4', folder: 'jdphotostudio/360_normal', name: 'IMG_7993' },
  { local: 'public/images/360_normal/images/IMG_7998.MP4', folder: 'jdphotostudio/360_normal', name: 'IMG_7998' },
  { local: 'public/images/360_normal/images/IMG_9052 (1).MP4', folder: 'jdphotostudio/360_normal', name: 'IMG_9052_1' },
  { local: 'public/images/360_normal/images/V_2025-11-10 124049 +0000.mp4', folder: 'jdphotostudio/360_normal', name: 'V_2025_11_10_124049' },
  { local: 'public/images/360_normal/images/V_2025-11-10 125458 +0000.mp4', folder: 'jdphotostudio/360_normal', name: 'V_2025_11_10_125458' },
  { local: 'public/images/360_normal/images/V_2026-02-07 083155 +0000.mp4', folder: 'jdphotostudio/360_normal', name: 'V_2026_02_07_083155' },
  
  // 360 Editing videos
  { local: 'public/images/360_editing/images/IMG_0460.mp4', folder: 'jdphotostudio/360_editing', name: 'IMG_0460' },
  { local: 'public/images/360_editing/images/IMG_0461.mp4', folder: 'jdphotostudio/360_editing', name: 'IMG_0461' },
  
  // 360 High Resolution videos
  { local: 'public/images/360_high_resolution/images/IMG_0460.mp4', folder: 'jdphotostudio/360_high_res', name: 'IMG_0460' },
  { local: 'public/images/360_high_resolution/images/IMG_0461.mp4', folder: 'jdphotostudio/360_high_res', name: 'IMG_0461' },
  { local: 'public/images/360_high_resolution/images/IMG_2896.mp4', folder: 'jdphotostudio/360_high_res', name: 'IMG_2896' },
  { local: 'public/images/360_high_resolution/images/IMG_3414.MP4', folder: 'jdphotostudio/360_high_res', name: 'IMG_3414' },
];

async function uploadVideo(file) {
  const fullPath = path.join(__dirname, '..', file.local);
  
  if (!fs.existsSync(fullPath)) {
    console.log(`⚠️  File not found: ${file.local}`);
    return null;
  }
  
  try {
    console.log(`⬆️  Uploading: ${file.local}...`);
    
    const result = await cloudinary.uploader.upload(fullPath, {
      folder: file.folder,
      public_id: file.name,
      resource_type: 'video',
      transformation: [
        { quality: 'auto', fetch_format: 'auto' }
      ]
    });
    
    console.log(`✅ Success! Public ID: ${result.public_id}`);
    console.log(`   URL: ${result.secure_url}`);
    console.log('');
    
    return {
      name: file.name,
      publicId: result.public_id,
      url: result.secure_url
    };
  } catch (error) {
    console.error(`❌ Error uploading ${file.local}:`, error.message);
    return null;
  }
}

async function main() {
  console.log('🚀 Starting Cloudinary Video Upload...\n');
  
  const results = [];
  
  for (const file of videoFiles) {
    const result = await uploadVideo(file);
    if (result) {
      results.push(result);
    }
  }
  
  console.log('\n📊 Upload Summary:');
  console.log(`   Total uploaded: ${results.length}/${videoFiles.length}`);
  
  // Generate mapping for mediaData.js
  console.log('\n📝 Add these to your cloudinaryConfig.js:');
  results.forEach(r => {
    console.log(`   "${r.name}": "${r.publicId}",`);
  });
  
  console.log('\n✨ Done!');
}

main();
