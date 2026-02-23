import { Component } from '@angular/core';
import { PdfmakeService } from './services/pdfmake';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  constructor(private pdfService: PdfmakeService) {}

  generarPDF() {
    this.pdfService.generarPDF();
  }
}