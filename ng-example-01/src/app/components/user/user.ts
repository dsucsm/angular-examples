import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Navmain } from '../navmain/navmain';

@Component({
  imports: [FormsModule, Navmain],
  selector: 'app-user',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class User {
  username = 'John Doe';
  message: string = this.username + ', How you have been doing recently ?';
  onUsernameChange(username: string) {
    this.username = username;
    this.message = this.username + ', How you have been doing recently ?';
  }
}
