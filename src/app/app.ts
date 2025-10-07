import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from "./pages/login/login";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Login],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
resetPassword() {
throw new Error('Method not implemented.');
}
onLogin() {
throw new Error('Method not implemented.');
}
  protected readonly title = signal('project_dev');
message: any;
}
