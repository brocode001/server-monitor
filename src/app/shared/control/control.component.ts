import { Component, ElementRef, Host, HostBinding, inject, input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.component.html',
  styleUrl: './control.component.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'control',
    // '(click)': 'onClick()'
  }
})
export class ControlComponent {
  // @HostBinding('class') class = 'control';
  // @HostBinding('class') class = 'control';
  label = input.required<string>();
  private el = inject(ElementRef);

  // onClick() { 
  //   console.log('Control clicked!');
  //   console.log('Element:', this.el);
  // }
}
