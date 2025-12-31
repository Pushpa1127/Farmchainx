
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-farmer-dashboard',
  templateUrl: './farmer.dashboard.component.html',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FarmerDashboardComponent {
  dataService = inject(DataService);
  fb = inject(FormBuilder);

  crops = this.dataService.crops;
  batches = this.dataService.batches;

  addCropForm = this.fb.group({
    name: ['', Validators.required],
    type: ['', Validators.required],
    yield: [0, [Validators.required, Validators.min(1)]],
    plantationDate: ['', Validators.required],
  });

  addBatchForm = this.fb.group({
    cropId: ['', Validators.required],
    quantity: [0, [Validators.required, Validators.min(1)]],
    harvestDate: ['', Validators.required],
  });

  onAddCrop() {
    if (this.addCropForm.valid) {
        const formValue = this.addCropForm.value;
        this.dataService.addCrop({
            name: formValue.name!,
            type: formValue.type!,
            yield: formValue.yield!,
            plantationDate: formValue.plantationDate!,
        });
        this.addCropForm.reset();
    }
  }

  onAddBatch() {
    if (this.addBatchForm.valid) {
        const formValue = this.addBatchForm.value;
        const selectedCrop = this.crops().find(c => c.id === formValue.cropId);
        if (selectedCrop) {
            this.dataService.addBatch({
                cropId: selectedCrop.id,
                cropName: selectedCrop.name,
                quantity: formValue.quantity!,
                harvestDate: formValue.harvestDate!,
                status: 'Harvested'
            });
            this.addBatchForm.reset();
        }
    }
  }
}
