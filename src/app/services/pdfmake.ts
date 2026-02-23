import { Injectable } from '@angular/core';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';

@Injectable({
  providedIn: 'root'
})
export class PdfmakeService {

  constructor() {
    (pdfMake as any)['vfs'] = (pdfFonts as any)['vfs'];
  }

 generarPDF() {

  const productos = [
    { descripcion: 'Laptop', cantidad: 1, precio: 800 },
    { descripcion: 'Mouse', cantidad: 2, precio: 25 },
    { descripcion: 'Teclado', cantidad: 1, precio: 45 }
  ];

  const subtotal = productos.reduce((acc, p) => acc + (p.cantidad * p.precio), 0);
  const iva = subtotal * 0.15;
  const total = subtotal + iva;

  const tablaBody: any[] = [
    ['Cant.', 'Descripción', 'P. Unit.', 'Total']
  ];

  productos.forEach(p => {
    tablaBody.push([
      p.cantidad.toString(),
      p.descripcion,
      '$ ' + p.precio.toFixed(2),
      '$ ' + (p.cantidad * p.precio).toFixed(2)
    ]);
  });

  const documentDefinition: any = {

    content: [

      { text: 'FACTURA', fontSize: 16, bold: true, alignment: 'right' },

      {
        columns: [
          [
            { text: 'BRIXS CLOUD S.A.', bold: true },
            { text: 'RUC: 1790012345001' },
            { text: 'Dir: Quito - Ecuador' },
            { text: 'Tel: 032999999' }
          ],
          [
            { text: 'No. 001-001-0000001', alignment: 'right' },
            { text: 'AUT. SRI: 1234567890', alignment: 'right' },
            { text: 'Fecha: ' + new Date().toLocaleDateString(), alignment: 'right' }
          ]
        ]
      },

      { text: '\nCliente: Juan Pérez' },
      { text: 'Cédula/RUC: 1801234567' },
      { text: 'Dirección: Ambato\n\n' },

      {
        table: {
          headerRows: 1,
          widths: ['auto', '*', 'auto', 'auto'],
          body: tablaBody
        }
      },

      { text: '\n' },

      {
        columns: [
          { width: '*', text: '' },
          {
            width: 'auto',
            table: {
              body: [
                ['Subtotal', '$ ' + subtotal.toFixed(2)],
                ['IVA 15%', '$ ' + iva.toFixed(2)],
                [{ text: 'TOTAL', bold: true }, { text: '$ ' + total.toFixed(2), bold: true }]
              ]
            }
          }
        ]
      }

    ]
  };

  pdfMake.createPdf(documentDefinition).open();
}
}