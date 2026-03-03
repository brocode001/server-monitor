import { AfterViewInit, Component, DestroyRef, inject, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-server-status',
  standalone: true,
  imports: [],
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.css'
})
export class ServerStatusComponent implements OnInit , OnDestroy, AfterViewInit {
  currentStatus !:'online'|'offline'|'unknown';
  // private interval ?:ReturnType<typeof setInterval>;
  private destroyed = inject(DestroyRef);
  constructor() {
    
  }
  
  ngOnInit(){
    console.log ('ONINIT')
    const interval =setInterval(() => {
      const randomValue = Math.random();
      if (randomValue < 0.3) {
        this.currentStatus = 'online';
      } else if (randomValue < 0.7) {
        this.currentStatus = 'offline';
      } else {
        this.currentStatus = 'unknown';
      }
    }, 500);
    this.destroyed.onDestroy(() => {
      clearInterval(interval);
    });
  }
  
  ngAfterViewInit() {
    console.log('ServerStatusComponent view initialized');
  }

  ngOnDestroy() {
    // clearTimeout(this.interval);
  }
}
