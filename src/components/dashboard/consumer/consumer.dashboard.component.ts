
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-consumer-dashboard',
  templateUrl: './consumer.dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConsumerDashboardComponent {}
