import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `<app-product-list></app-product-list>`
})
export class AppComponent {
  title(title: any) {
    throw new Error('Method not implemented.');
  }
}