import { Component } from '@angular/core';

@Component({
  selector: 'button[appButton],a[appButton]',// This allows us to use the button component as an attribute on a button element
  standalone: true,
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css'
})
export class ButtonComponent { 
//   title = input.required<string>();
//   icon = input.required<string>();
}

