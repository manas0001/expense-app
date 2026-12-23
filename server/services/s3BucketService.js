const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { aws_access_key_id, aws_secret_access_key } = require('../utils/config');

const region = 'ap-south-1';

const s3 = new S3Client({
  region,
  credentials: {
    accessKeyId: aws_access_key_id,
    secretAccessKey: aws_secret_access_key,
  },
});

async function uploadTxtFile(data, fileName) {
  const bucketName = 'expenseapp-806523058779-ap-south-1-an';

  const command = new PutObjectCommand({
    Bucket: bucketName,
    Key: fileName,
    Body: data,
    ContentType: 'text/plain',
    ACL: 'public-read',
  });

  try {
    const response = await s3.send(command);

    // const encodedKey = fileName.split('/').map(encodeURIComponent).join('/');
    console.log(response);
    return `https://${bucketName}.s3.${region}.amazonaws.com/${fileName}`;
  } catch (error) {
    console.log('Error uploading file:', error);
  }
}

module.exports = uploadTxtFile;
