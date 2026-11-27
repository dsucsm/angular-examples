import { Component, signal } from '@angular/core';
// import { FormsModule } from '@angular/forms'; // FormsModule is required for ngModel Twoway Binding
// import { RouterOutlet } from '@angular/router';

@Component({
  // imports: [RouterOutlet],
  // imports: [FormsModule], // FormsModule is required for ngModel Twoway Binding
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly color = signal('#00ff00'); // using signal to manage the color state
  // protected color = '#00ff00'; // using a simple string to manage the color state
  protected readonly title = signal('preview');
  onColorChange(color: string) {
    this.color.set(color);  // using signal to update the color state
    // this.color = color; // using a simple string to update the color state
    console.log(`Color changed to: ${color}`);
  }

  copyToClipboard() {
    const textToCopy = this.color(); // using signal to get the current color value
    // const textToCopy = this.color; // using a simple string to get the current color value
    navigator.clipboard.writeText(textToCopy);
    alert(`Copied to clipboard: ${textToCopy}`);
  }
}
