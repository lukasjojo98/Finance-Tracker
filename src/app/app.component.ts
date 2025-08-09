import { Component, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { MainViewComponent } from './components/main-view/main-view.component';
import { SideCardComponent } from './components/side-card/side-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, MainViewComponent, SideCardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Finance-Tracker';

  private unlistener1!: (() => void);
  private unlistener2!: (() => void);

  constructor(private renderer2: Renderer2) {}

  private resize(event: any, service?: any): void {
  const canvasItem: any = document.querySelector('.canvas-item');
  canvasItem.style.width = (event.clientX - canvasItem.offsetLeft) + 'px';
  const menuPanel: any = document.querySelector('.menu-panel');
  menuPanel.style.width = (window.innerWidth - canvasItem.offsetWidth) + 'px';
  const width  = canvasItem.offsetWidth;
  const height = window.innerHeight;
  }

  private stopResize(): void {
    this.unlistener1();
    this.unlistener2();
  }

  handleMouseDown(): void {
    this.unlistener1 = this.renderer2.listen("document", "mousemove", event => {
      this.resize(event);
    });
    this.unlistener2 = this.renderer2.listen("document", "mouseup", event => {
      this.stopResize();
    });
  }

}
