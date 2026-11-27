import { Component, inject, signal, OnInit, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from '../../services/theme-service';
import { PhotoService } from '../../services/photo-service';
import { Photo } from '../../models/photo';

@Component({
  imports: [],
  selector: 'app-photos',
  styleUrl: './photos.css',
  templateUrl: './photos.html',
})
export class Photos implements OnInit {
  private router = inject(Router);
  private theme = inject(ThemeService);
  private photoSvc = inject(PhotoService);
  private photos = signal<Photo[]>([]);
  visibility = signal<string>('invisible');

  ngOnInit(): void {
    this.photoSvc.getPhotos().subscribe((data) => {
      this.photos.set(data);
      this.photoSvc.cachePhotos(data);
    });
  }
  @HostListener('document:keydown.escape')
  onEscapeKey() {
    this.close();
  }
  @HostListener('document:keydown.arrowright', ['$event'])
  onRightArrow(event: Event) {
    event.preventDefault();
    const currentIndex = this.photoSvc.getCurrentPhotoIndex();
    if (currentIndex >= 0) {
      this.nextPhoto(currentIndex + 1);
    }
  }
  @HostListener('document:keydown.arrowLeft', ['$event'])
  onLeftArrow(event: Event) {
    event.preventDefault();
    const currentIndex = this.photoSvc.getCurrentPhotoIndex();
    if (currentIndex >= 0) {
      this.nextPhoto(currentIndex - 1);
    }
  }

  // Route to the PhotoDetails component
  showPhotoDetails(photoId: string) {
    this.photoSvc.cachePhotoId(photoId);
    this.router.navigate(['photoDetails']);
  }
  // Load and display the photo detail on same component using HTML css div
  loadPhoto(id: string) {
    this.photoSvc.cachePhotoId(id);
    this.close();
  }
  // on button click of prev next
  nextPhoto(id: number) {
    const nextPhoto = this.photoSvc.getPhoto(id);
    if (nextPhoto?.id != undefined) {
      this.photoSvc.cachePhotoId(nextPhoto.id);
    }
  }
  close() {
    if (this.visibility() === 'invisible') {
      this.visibility.set('visible');
      const element = document.getElementById(this.photoSvc.currentPhotoId());
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else if (this.visibility() === 'visible') {
      this.visibility.set('invisible');
    }
  }
}
