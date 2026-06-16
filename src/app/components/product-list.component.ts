import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-list',
  styleUrls: ['./product-list.component.css'],
  template: `
    <div class="container">
      <h2>Marbella's Trading - Gravel & Sand Inventory</h2>
      
      <div class="filters">
        <input 
          [(ngModel)]="searchTerm" 
          placeholder="Search by name..." 
          (input)="applyFilters()"
        />
        <select [(ngModel)]="sortBy" (change)="applyFilters()">
          <option value="name">Sort by Name</option>
          <option value="price">Sort by Price</option>
          <option value="quantity">Sort by Quantity</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Image</th><th>ID</th><th>Name</th>
            <th>Category</th><th>Size</th><th>Qty</th><th>Price</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let product of filteredProducts">
            <td><img [src]="product.image" width="50" height="50" /></td>
            <td>{{product.id}}</td>
            <td>{{product.name}}</td>
            <td>{{product.category}}</td>
            <td>{{product.size}}</td>
            <td>{{product.quantity}}</td>
            <td>{{product.price}}</td>
            <td>
              <button (click)="editProduct(product)">Edit</button>
              <button (click)="deleteProduct(product.id)">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>

      <button (click)="showAddForm = !showAddForm">Add Product</button>

      <app-product-form 
        *ngIf="showAddForm || editingProduct"
        [product]="editingProduct"
        (save)="saveProduct($event)"
        (cancel)="cancelForm()">
      </app-product-form>
    </div>
  `,
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm = '';
  sortBy = 'name';
  showAddForm = false;
  editingProduct: Product | null = null;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.products = this.productService.getProducts();
    this.applyFilters();
  }

  applyFilters() {
    let filtered = this.products.filter(p => 
      p.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );

    filtered.sort((a, b) => {
      if (this.sortBy === 'name') return a.name.localeCompare(b.name);
      if (this.sortBy === 'price') return a.price - b.price;
      return a.quantity - b.quantity;
    });

    this.filteredProducts = filtered;
  }

  saveProduct(product: Product) {
    if (this.editingProduct) {
      this.productService.updateProduct(product);
    } else {
      this.productService.addProduct(product);
    }
    this.loadProducts();
    this.cancelForm();
  }

  editProduct(product: Product) {
    this.editingProduct = { ...product };
    this.showAddForm = true;
  }

  deleteProduct(id: string) {
    if (confirm('Delete this product?')) {
      this.productService.deleteProduct(id);
      this.loadProducts();
    }
  }

  cancelForm() {
    this.showAddForm = false;
    this.editingProduct = null;
  }
}
