import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';
import { RevealDirective } from '../../shared/reveal.directive';
import { VideoDialog } from '../../shared/video-dialog';

interface GanttBar { start: number; width: number; color: 1 | 2 | 3 | 4; }

@Component({
  selector: 'app-hero',
  imports: [RevealDirective, VideoDialog],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly t = inject(LanguageService).t;

  // Same order as hero.mock.kpis in the translation files.
  protected readonly kpis = [
    { value: '94%', tone: 'green' },
    { value: '98.6%', tone: 'blue' },
    { value: '312K', tone: 'gold' },
  ];

  // Illustrative schedule, one array per row (row names come from hero.mock.rows).
  // start/width are percentages of the week, measured from the reading start side.
  protected readonly ganttRows: GanttBar[][] = [
    [{ start: 0, width: 30, color: 1 }, { start: 32, width: 24, color: 2 }, { start: 60, width: 36, color: 4 }],
    [{ start: 4, width: 40, color: 3 }, { start: 47, width: 28, color: 1 }],
    [{ start: 0, width: 18, color: 2 }, { start: 20, width: 34, color: 4 }, { start: 57, width: 30, color: 3 }],
    [{ start: 10, width: 50, color: 1 }, { start: 64, width: 26, color: 2 }],
    [{ start: 2, width: 22, color: 4 }, { start: 28, width: 44, color: 3 }],
  ];
}
