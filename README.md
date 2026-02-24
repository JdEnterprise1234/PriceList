# JDPhotoStudio - Jewelry Photography Showcase

A React-based photography portfolio website for JD Photo Studio, showcasing jewelry pieces with high-quality images and 360° videos.

## Features

- Multiple jewelry categories: Rings, Earrings, Bracelets, Pendants, Necklace Sets
- 360° video showcase with different editing options
- Responsive design
- Video optimization via Cloudinary

## Setup Instructions

### Prerequisites

- Node.js (v18+)
- npm or yarn
- Cloudinary account (for video hosting)

### Installation

```
bash
npm install
```

### Development

```
bash
npm run dev
```

### Build

```
bash
npm run build
```

## Cloudinary Setup (Important!)

This project uses Cloudinary to host videos to avoid exceeding GitHub's 100MB file size limit.

### Step 1: Create Cloudinary Account

1. Go to [cloudinary.com](https://cloudinary.com) and sign up for a free account
2. Note your **Cloud Name** from the dashboard

### Step 2: Upload Videos to Cloudinary

**Option A: Using the Upload Script**

```
bash
# Install Cloudinary SDK
npm install cloudinary

# Configure your credentials in scripts/uploadToCloudinary.js
# Replace 'your_cloud_name', 'your_api_key', 'your_api_secret'

# Run the upload script
node scripts/uploadToCloudinary.js
```

**Option B: Manual Upload via Dashboard**

1. Log in to Cloudinary Dashboard
2. Go to Media Library → Upload
3. Upload all videos from `public/images/` folder
4. Note the public IDs for each video

### Step 3: Configure the Application

1. Open `src/cloudinaryConfig.js`
2. Replace `your_cloud_name` with your actual Cloudinary cloud name
3. Update the `videoPublicIds` mapping with your uploaded video public IDs

### Step 4: Remove Local Videos (Optional)

After successfully uploading to Cloudinary, you can remove local video files:

```
bash
# This will save ~970MB
Get-ChildItem -Path "public/images" -Recurse -Include *.mp4,*.MP4 | Remove-Item -Recurse
```

Then uncomment the video exclusion in `.gitignore`:

```
# Video files - hosted on Cloudinary
public/images/**/*.mp4
public/images/**/*.MP4
```

## Video Files Summary

Total: 24 videos (~970MB)

| Category | Videos | Size |
|----------|--------|------|
| Ring | 2 | ~90MB |
| Earring | 2 | ~170MB |
| Necklace Set | 1 | ~48MB |
| Pendant | 3 | ~149MB |
| Pendant Set | 1 | ~47MB |
| 360° Normal | 9 | ~174MB |
| 360° Editing | 2 | ~73MB |
| 360° High Resolution | 4 | ~186MB |

## Tech Stack

- React 18
- Vite
- React Router
- Cloudinary (video hosting)

## License

MIT
