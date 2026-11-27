import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  username = '';
  email = '';
  profession = '';
  location = '';
  password = '';
  repeatPassword = '';
  router= inject(Router);

  onRegister(){
    alert(`Username: ${this.username}\n` +
      ` Email: ${this.email}\n` +
      ` Profession: ${this.profession}\n` +
      ` Location: ${this.location}\n` +
      ` Password: ${this.password}`);
    this.router.navigate(['home']);
  }

  onCancel(){
    this.router.navigateByUrl('login');
  }
}
