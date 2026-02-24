import { Cloudinary } from "@cloudinary/url-gen";
import { quality, format } from "@cloudinary/url-gen/actions/delivery";
import { auto } from "@cloudinary/url-gen/qualifiers/quality";
import { auto as autoFormat } from "@cloudinary/url-gen/qualifiers/format";

// Configure your Cloudinary instance
// Replace 'your_cloud_name' with your actual Cloudinary cloud name
export const cld = new Cloudinary({
  cloud: {
    cloudName: "dqrb9sesl",
  },
});

// Helper function to optimize videos
export const getOptimizedVideoUrl = (publicId) => {
  return cld
    .video(publicId)
    .delivery(quality(auto()))
    .delivery(format(autoFormat()))
    .toURL();
};

// Video public IDs mapping - update these with your actual Cloudinary public IDs
// After uploading videos to Cloudinary, replace the placeholder IDs below
export const videoPublicIds = {
  // Ring videos
  "ring/folder1/IMG_1621": "ring/IMG_1621",
  "ring/folder2/IMG_7117": "ring/IMG_7117",
  
  // Earring videos
  "earring/images/1/IMG_6268": "earring/IMG_6268",
  "earring/images/2/IMG_4247": "earring/IMG_4247",
  
  // Necklace set videos
  "necklaceset/images/1/IMG_3426": "necklaceset/IMG_3426",
  
  // Pendal videos
  "pendal/images/1/IMG_3531": "pendal/IMG_3531",
  "pendal/images/2/IMG_2458": "pendal/IMG_2458",
  "pendal/images/3/IMG_5288": "pendal/IMG_5288",
  
  // Pendal set videos
  "pendalset/images/1/IMG_7288": "pendalset/IMG_7288",
  
  // 360 Normal videos
  "360_normal/images/IMG_7309": "360_normal/IMG_7309",
  "360_normal/images/IMG_7353": "360_normal/IMG_7353",
  "360_normal/images/IMG_7922": "360_normal/IMG_7922",
  "360_normal/images/IMG_7993": "360_normal/IMG_7993",
  "360_normal/images/IMG_7998": "360_normal/IMG_7998",
  "360_normal/images/IMG_9052 (1)": "360_normal/IMG_9052_1",
  "360_normal/images/V_2025-11-10 124049 +0000": "360_normal/V_2025_11_10_124049",
  "360_normal/images/V_2025-11-10 125458 +0000": "360_normal/V_2025_11_10_125458",
  "360_normal/images/V_2026-02-07 083155 +0000": "360_normal/V_2026_02_07_083155",
  
  // 360 Editing videos
  "360_editing/images/IMG_0460": "360_editing/IMG_0460",
  "360_editing/images/IMG_0461": "360_editing/IMG_0461",
  
  // 360 High Resolution videos
  "360_high_resolution/images/IMG_0460": "360_high_res/IMG_0460",
  "360_high_resolution/images/IMG_0461": "360_high_res/IMG_0461",
  "360_high_resolution/images/IMG_2896": "360_high_res/IMG_2896",
  "360_high_resolution/images/IMG_3414": "360_high_res/IMG_3414",
};

// Get Cloudinary URL for a video based on local path
export const getCloudinaryVideoUrl = (localPath) => {
  // Remove leading slash and file extension
  const pathWithoutExt = localPath.replace(/^\//, "").replace(/\.(mp4|MP4)$/, "");
  
  const publicId = videoPublicIds[pathWithoutExt];
  if (publicId) {
    return getOptimizedVideoUrl(publicId);
  }
  
  // If not found in mapping, return placeholder
  console.warn(`Cloudinary: No public ID found for ${localPath}`);
  return null;
};
