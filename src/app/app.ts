import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ButtonModule } from 'primeng/button';
import { Navbar } from "./components/navbar/navbar";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatSlideToggleModule, ButtonModule, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hooks_angular');
}
