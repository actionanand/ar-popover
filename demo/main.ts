import { Component, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { MdePopoverModule } from '@ng-ar/ar-popover';

@Component({
  selector: 'legacy-demo',
  template: `
    <main>
      <nav aria-label="Version navigation"><a href="../">All demos</a><a href="https://github.com/actionanand/ar-popover/tree/3-popover-ng-17">Source &amp; README</a><a href="https://www.npmjs.com/package/@ng-ar/ar-popover">npm package</a></nav>
      <h1>Angular 17 · Legacy Popover</h1>
      <p>Interactive examples of &#64;ng-ar/ar-popover 17.0.1, using the original MdePopover API.</p>
      <p class="notice">Deprecated package. For new development use <a href="https://www.npmjs.com/package/@ng-ar/popover">&#64;ng-ar/popover</a>.</p>
      <div class="examples">
        <section><h2>Click menu</h2><p>Open an anchored panel. Click outside to dismiss.</p>
          <button type="button" [mdePopoverTriggerFor]="menu" mdePopoverTriggerOn="click">Open menu</button>
          <mde-popover #menu="mdePopover" [mdePopoverOverlapTrigger]="false"><div class="panel"><p>Menu content</p><button type="button">Select item</button></div></mde-popover>
        </section>
        <section><h2>Hover preview</h2><p>Move the pointer over the trigger.</p>
          <button type="button" [mdePopoverTriggerFor]="preview" mdePopoverTriggerOn="hover">Preview</button>
          <mde-popover #preview="mdePopover" [mdeFocusTrapEnabled]="false" [mdeFocusTrapAutoCaptureEnabled]="false"><div class="panel">A contextual preview.</div></mde-popover>
        </section>
        <section><h2>Manual control</h2><p>Open an interactive editor and close it explicitly.</p>
          <button type="button" [mdePopoverTriggerFor]="editor" mdePopoverTriggerOn="none" #trigger="mdePopoverTrigger" (click)="trigger.togglePopover()">Edit name</button>
          <mde-popover #editor="mdePopover" [mdePopoverCloseOnClick]="false" [mdePopoverOverlapTrigger]="false"><div class="panel"><label>Name <input #name [value]="savedName"></label><button type="button" (click)="savedName = name.value; trigger.closePopover()">Save</button></div></mde-popover>
          <p>Saved name: {{ savedName }}</p>
        </section>
        <section><h2>Position and offset</h2><p>Request placement above the trigger.</p>
          <button type="button" [mdePopoverTriggerFor]="positioned" mdePopoverTriggerOn="click">Show above</button>
          <mde-popover #positioned="mdePopover" mdePopoverPositionX="before" mdePopoverPositionY="above" [mdePopoverOverlapTrigger]="false" [mdePopoverOffsetY]="-8"><div class="panel">Above the anchor, when space allows.</div></mde-popover>
        </section>
      </div>
      <footer>Fork of <a href="https://github.com/joejordanbrown/popover">Angular Popover by Joe Jordan Brown / UIXD</a>. Copyright (c) 2018 UIXD LTD. MIT license.</footer>
    </main>
  `
})
export class DemoComponent { savedName = 'Angular'; }

@NgModule({
  declarations: [DemoComponent],
  imports: [BrowserModule, BrowserAnimationsModule, MdePopoverModule],
  bootstrap: [DemoComponent]
})
export class DemoModule {}
platformBrowserDynamic().bootstrapModule(DemoModule).catch(error => console.error(error));
