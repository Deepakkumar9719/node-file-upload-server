## File upload on server using node js
## npm install cloudinary multer multer-storage-cloudinary


cloudinary → Cloudinary SDK
multer → File upload middleware
multer-storage-cloudinary → Multer storage engine for Cloudinary


## API 
Single File Upload
Method: POST

URL: http://localhost:3000/api/upload/cloud/single
Body → form-data:
Key: file (File type)
Value: Choose image/pdf

Multiple Files Upload

Method: POST
URL: http://localhost:3000/api/upload/cloud/multiple
Body → form-data:
Key: files (File type, multiple)
Value: Select up to 5 files