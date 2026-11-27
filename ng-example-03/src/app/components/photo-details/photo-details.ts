import { Component, HostListener, inject} from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from '../../services/theme-service';
import { PhotoService } from '../../services/photo-service';
// import { Photo } from '../../models/photo';

@Component({
  imports: [],
  selector: 'app-photo-details',
  styleUrl: './photo-details.css',
  templateUrl: './photo-details.html',
})
export class PhotoDetails {
  private router = inject(Router);
  private theme = inject(ThemeService);
  private photoSvc = inject(PhotoService);

  @HostListener('document:keydown.escape')
  onEscapeKey() {
    this.gotoPhotos();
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

  gotoPhotos(){
    this.router.navigate(['photos']);
  }

  nextPhoto(id: number){
    const nextPhoto=this.photoSvc.getPhoto(id);
    if(nextPhoto?.id != undefined){
    this.photoSvc.cachePhotoId(nextPhoto.id);
    }
  }
  
}
