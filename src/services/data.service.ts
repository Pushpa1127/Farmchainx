
import { Injectable, signal } from '@angular/core';

export interface Crop {
  id: string;
  name: string;
  type: string;
  yield: number; // in kg
  plantationDate: string;
}

export interface Batch {
  id: string;
  cropId: string;
  cropName: string;
  quantity: number; // in kg
  harvestDate: string;
  status: 'Harvested' | 'In Transit' | 'In Storage' | 'Delivered';
}

@Injectable({
  providedIn: 'root',
})
export class DataService {
  crops = signal<Crop[]>([
    { id: 'c1', name: 'Organic Tomatoes', type: 'Vegetable', yield: 500, plantationDate: '2024-03-15' },
    { id: 'c2', name: 'Gala Apples', type: 'Fruit', yield: 1200, plantationDate: '2023-11-20' },
    { id: 'c3', name: 'Russet Potatoes', type: 'Tuber', yield: 2000, plantationDate: '2024-04-01' },
  ]);

  batches = signal<Batch[]>([
    { id: 'b1', cropId: 'c1', cropName: 'Organic Tomatoes', quantity: 150, harvestDate: '2024-06-20', status: 'In Transit' },
    { id: 'b2', cropId: 'c2', cropName: 'Gala Apples', quantity: 400, harvestDate: '2024-06-22', status: 'In Storage' },
    { id: 'b3', cropId: 'c1', cropName: 'Organic Tomatoes', quantity: 120, harvestDate: '2024-06-25', status: 'Harvested' },
  ]);

  addCrop(crop: Omit<Crop, 'id'>) {
    const newCrop: Crop = { ...crop, id: `c${this.crops().length + 1}` };
    this.crops.update(crops => [...crops, newCrop]);
  }

  addBatch(batch: Omit<Batch, 'id'>) {
    const newBatch: Batch = { ...batch, id: `b${this.batches().length + 1}` };
    this.batches.update(batches => [...batches, newBatch]);
  }
}
