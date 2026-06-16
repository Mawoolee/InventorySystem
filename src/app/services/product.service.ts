import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private storageKey = 'products';

  getProducts(): Product[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  saveProducts(products: Product[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(products));
  }

  addProduct(product: Product): void {
    const products = this.getProducts();
    products.push(product);
    this.saveProducts(products);
  }

  updateProduct(updated: Product): void {
    const products = this.getProducts();
    const index = products.findIndex(p => p.id === updated.id);
    if (index > -1) products[index] = updated;
    this.saveProducts(products);
  }

  deleteProduct(id: string): void {
    const products = this.getProducts().filter(p => p.id !== id);
    this.saveProducts(products);
  }

  generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
  }
}
