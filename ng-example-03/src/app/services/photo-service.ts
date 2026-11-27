import { HttpClient } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';
import { Photo } from '../models/photo';

@Service()
export class PhotoService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/photos';
  private cachedPhotos = signal<Photo[]>([]);
  currentPhotoId = signal<string>("");
  

  cachePhotos(photos: Photo[]){
    this.cachedPhotos.set(photos);
  }
  cachePhotoId(photoId: string){
    this.currentPhotoId.set(photoId);
  }
  getPhotos(){
      return this.http.get<Photo[]>(`${this.apiUrl}`);
  }

  getPhoto(nextNum: number) {
    const currentIndex = this.getCurrentPhotoIndex();
    if (currentIndex === -1) return undefined;
    const totalPhotos = this.cachedPhotos().length;
    const nextIndex = (((currentIndex + nextNum) % totalPhotos) + totalPhotos) % totalPhotos;
    return this.cachedPhotos()[nextIndex];
  }

  getCurrentPhotoIndex(){
    return this.cachedPhotos().findIndex((photo) => photo.id === this.currentPhotoId());
  }
}
