import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-form',
  styleUrls: ['./product-list.component.css'],
  template: `
    <div class="form-container">
      <h3>{{product ? 'Edit' : 'Add'}} Product</h3>
      <form (ngSubmit)="onSubmit()">
        <input [(ngModel)]="formData.name" name="name" placeholder="Product Name" required />
        <input [(ngModel)]="formData.id" name="id" placeholder="Product ID" required [readonly]="!!product" />
        <input type="number" [(ngModel)]="formData.size" name="size" placeholder="Size" required />
        <input type="number" [(ngModel)]="formData.quantity" name="quantity" placeholder="Quantity" required />
        <input type="number" step="0.00" [(ngModel)]="formData.price" name="price" placeholder="Price" required />
        <input [(ngModel)]="formData.image" name="image" placeholder="Image URL" required />
        <select [(ngModel)]="formData.category" name="category" required>
          <option value="">Select Category</option>
          <option *ngFor="let cat of categories" [value]="cat">{{cat}}</option>
        </select>
        
        <div class="actions">
          <button type="submit">{{product ? 'Update' : 'Add'}}</button>
          <button type="button" (click)="cancel.emit()">Cancel</button>
        </div>
      </form>
    </div>
  `,
})
export class ProductFormComponent {
  @Input() product: Product | null = null;
  @Output() save = new EventEmitter<Product>();
  @Output() cancel = new EventEmitter<void>();

  categories = ['Gravel', 'Sand', 'Cement', 'Steel', 'Other'];
  formData: any = {};

  ngOnInit() {
    this.resetForm();
  }

  resetForm() {
    this.formData = this.product
      ? { ...this.product }
      : { id: '', name: '', category: '', quantity: "", image: '', price: ""};
  }

  constructor(private productService: ProductService) {}

  onSubmit() {
    this.save.emit(this.formData);
  }
}
