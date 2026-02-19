import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-editor-filtro',
  standalone: true,
  templateUrl: './editor-filtro.html',
  styleUrl: './editor-filtro.scss',
})
export class EditorFiltroComponent {
  filtroActivo = signal(false);

  toggleColor() {
    if (this.filtroActivo()) {
      this.filtroActivo.set(false);
    } else {
      this.filtroActivo.set(true);
    }
  }
}