import { Component } from '@angular/core';
import { Footer } from './layout/footer/footer';
import { Navbar } from './layout/navbar/navbar';
import { DemoCta } from './sections/demo-cta/demo-cta';
import { Engines } from './sections/engines/engines';
import { Hero } from './sections/hero/hero';
import { HowItWorks } from './sections/how-it-works/how-it-works';
import { Integrations } from './sections/integrations/integrations';
import { Modules } from './sections/modules/modules';
import { Problem } from './sections/problem/problem';
import { Sectors } from './sections/sectors/sectors';
import { SectorsStrip } from './sections/sectors-strip/sectors-strip';
import { Stats } from './sections/stats/stats';
import { Testimonial } from './sections/testimonial/testimonial';

@Component({
  selector: 'app-root',
  imports: [
    Navbar, Hero, SectorsStrip, Problem, Modules, Engines, HowItWorks,
    Stats, Sectors, Integrations, Testimonial, DemoCta, Footer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
