import { Component, ElementRef, input, signal, viewChild } from '@angular/core';

/** A video in a pop-up over the page. The file is only downloaded once the dialog is opened. */
@Component({
  selector: 'app-video-dialog',
  template: `
    <dialog #dialog [attr.aria-label]="label()" (close)="playing.set(false)" (click)="closeOnBackdrop($event)">
      @if (playing()) {
        <button type="button" class="close" [attr.aria-label]="closeLabel()" (click)="dialog.close()">
          <i class="ti ti-x" aria-hidden="true"></i>
        </button>
        <video [src]="src()" controls autoplay playsinline></video>
      }
    </dialog>
  `,
  styles: `
    dialog {
      width: min(1100px, 94vw, calc(84dvh * 16 / 9)); margin: auto; padding: 0; overflow: visible;
      border: 1px solid var(--line2); border-radius: 16px; background: #000;
    }
    dialog::backdrop { background: rgba(3, 6, 14, 0.82); backdrop-filter: blur(6px); }
    dialog[open] { animation: pop 0.22s ease-out; }
    video { display: block; width: 100%; aspect-ratio: 16 / 9; border-radius: 15px; }
    .close {
      position: absolute; inset-inline-end: 0; bottom: calc(100% + 10px); width: 44px; height: 44px;
      display: grid; place-items: center; border: 0; border-radius: 50%; cursor: pointer;
      background: rgba(255, 255, 255, 0.16); color: #fff; font-size: 22px;
    }
    .close:hover { background: rgba(255, 255, 255, 0.3); }
    @keyframes pop { from { opacity: 0; transform: scale(0.96); } }
  `,
})
export class VideoDialog {
  readonly src = input.required<string>();
  readonly label = input.required<string>();
  readonly closeLabel = input.required<string>();

  protected readonly playing = signal(false);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open(): void {
    this.playing.set(true);
    this.dialog().nativeElement.showModal();
  }

  protected closeOnBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.dialog().nativeElement.close();
  }
}
