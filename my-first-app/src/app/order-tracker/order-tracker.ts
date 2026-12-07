import { Component } from '@angular/core';

@Component({
  selector: 'app-order-tracker',
  standalone: true,
  imports: [],
  templateUrl: './order-tracker.html',
  styleUrl: './order-tracker.css'
})
export class OrderTracker {
  orderStatus: 'pending' | 'shipping' | 'delivered' | 'cancelled' = 'pending';

  setStatus(status: 'pending' | 'shipping' | 'delivered' | 'cancelled') {
    this.orderStatus = status;
  }
}
