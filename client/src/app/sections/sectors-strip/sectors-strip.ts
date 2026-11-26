import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';

@Component({
  selector: 'app-sectors-strip',
  templateUrl: './sectors-strip.html',
  styleUrl: './sectors-strip.css',
})
export class SectorsStrip {
  protected readonly t = inject(LanguageService).t;

  private readonly items = [
    { icon: 'ti-building-factory-2', label: 'FOOD & BEV' },
    { icon: 'ti-flask', label: 'CHEMICALS' },
    { icon: 'ti-box', label: 'PACKAGING' },
    { icon: 'ti-pill', label: 'PHARMA' },
    { icon: 'ti-hammer', label: 'METALS' },
    { icon: 'ti-truck', label: 'LOGISTICS' },
    { icon: 'ti-droplet', label: 'PLASTICS' },
  ];

  // Listed twice so the scrolling strip loops without a gap.
  protected readonly loop = [...this.items, ...this.items];
}
