import { Injectable } from '@nestjs/common';
import cloudinary from '../../config/cloudinary.config';

@Injectable()
export class UploadService {
  async uploadFile(file: Express.Multer.File) {
    if (!file || !file.path) {
      throw new Error('Invalid file');
    }

    const res = await cloudinary.uploader.upload(file.path);
    return res.secure_url;
  }
}