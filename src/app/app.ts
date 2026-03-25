import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainBackgound } from "./components/main-backgound/main-backgound";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MainBackgound],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontend-address-service');
}
