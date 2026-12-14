import { Directive, ElementRef, inject, HostListener } from '@angular/core';

@Directive({
  selector: '[appDisableCopyPaste]',
})
export class DisableCopyPaste {
  private el = inject(ElementRef);
  @HostListener('copy', ['$event'])
  @HostListener('paste', ['$event'])
  onAction(event: Event) {
    event.preventDefault();
  }
}
