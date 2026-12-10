# Angular Popover (legacy)

`@ng-ar/ar-popover` is an Angular CDK-based floating panel library. This repository preserves the original directive-based API for existing Angular applications.

> **Deprecated:** New development has moved to [@ng-ar/popover](https://www.npmjs.com/package/@ng-ar/popover). This package is retained for historical compatibility. The replacement has renamed public symbols and selectors; review its documentation before migrating.

**[Demo index](https://actionanand.github.io/ar-popover/) · [Angular 17 examples](https://actionanand.github.io/ar-popover/angular-17/) · [Source](https://github.com/actionanand/ar-popover/tree/3-popover-ng-17) · [Issues](https://github.com/actionanand/ar-popover/issues)**

The hosted demos are built from the corresponding compatibility branch using GitHub Actions.

## Compatibility

| Angular | Package major | Source | Demo |
| --- | --- | --- | --- |
| 15.x | 15.x | [Angular 15](https://github.com/actionanand/ar-popover/tree/1-popover-ng-15) | [Examples](https://actionanand.github.io/ar-popover/angular-15/) |
| 16.x | 16.x | [Angular 16](https://github.com/actionanand/ar-popover/tree/2-popover-ng-16) | [Examples](https://actionanand.github.io/ar-popover/angular-16/) |
| 17.x | 17.x | [Angular 17](https://github.com/actionanand/ar-popover/tree/3-popover-ng-17) | [Examples](https://actionanand.github.io/ar-popover/angular-17/) |

This README describes Angular 17 (`17.0.1`). These Angular versions are historical releases; this legacy package is not actively maintained.

## Installation

For existing Angular 17 applications, install the matching release and CDK major:

```bash
npm install @ng-ar/ar-popover@17.0.1 @angular/cdk@17
```

Match the peer dependency ranges declared by the package: `@angular/animations ^17.0.6`, `@angular/cdk ^17.0.3`, `@angular/common ^17.0.6`, `@angular/core ^17.0.6`. Include the Angular animations package and enable BrowserAnimationsModule or NoopAnimationsModule in the application. Angular Material is optional.

Add CDK overlay structural styles to your global stylesheet:

```css
@import '@angular/cdk/overlay-prebuilt.css';
```

## Module setup

```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MdePopoverModule } from '@ng-ar/ar-popover';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, BrowserAnimationsModule, MdePopoverModule],
  bootstrap: [AppComponent]
})
export class AppModule {}
```

## Click popover

```html
<button type="button" [mdePopoverTriggerFor]="menu" mdePopoverTriggerOn="click">
  Open menu
</button>
<mde-popover #menu="mdePopover" [mdePopoverOverlapTrigger]="false">
  <div class="popover-panel">Settings and help</div>
</mde-popover>
```

Style the projected content yourself; this library provides positioning and interaction, not a Material theme.

```css
.popover-panel {
  background: white;
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 6px 20px #0002;
}
```

## Hover and manual controls

```html
<button type="button" [mdePopoverTriggerFor]="preview" mdePopoverTriggerOn="hover">
  Preview
</button>
<mde-popover #preview="mdePopover"
  [mdeFocusTrapEnabled]="false" [mdeFocusTrapAutoCaptureEnabled]="false">
  <div class="popover-panel">Preview text</div>
</mde-popover>

<button type="button" [mdePopoverTriggerFor]="editor" mdePopoverTriggerOn="none"
  #trigger="mdePopoverTrigger" (click)="trigger.togglePopover()">Edit</button>
<mde-popover #editor="mdePopover" [mdePopoverCloseOnClick]="false">
  <div class="popover-panel">
    <label>Name <input type="text"></label>
    <button type="button" (click)="trigger.closePopover()">Done</button>
  </div>
</mde-popover>
```

Use click/manual triggers for interactive content. The trigger exposes openPopover(), closePopover(), togglePopover() and destroyPopover(), plus opened and closed events.

## API overview

| Input | Values / purpose |
| --- | --- |
| `mdePopoverPositionX` | before, start, center, end, after |
| `mdePopoverPositionY` | above, start, center, end, below |
| `mdePopoverTriggerOn` | click, hover, none |
| `mdePopoverScrollStrategy` | noop, close, block, reposition (panel) |
| `mdePopoverEnterDelay`, `mdePopoverLeaveDelay` | Delay in milliseconds |
| `mdePopoverOverlapTrigger` | Allow overlap with the anchor |
| `mdePopoverOffsetX`, `mdePopoverOffsetY` | Anchor offset in pixels |
| `mdePopoverArrowOffsetX`, `mdePopoverArrowOffsetY` | Arrow offset |
| `mdePopoverArrowWidth`, `mdePopoverArrowColor` | Arrow styling |
| `mdePopoverCloseOnClick` | Close on content click |
| `mdePopoverBackdropCloseOnClick` | Close on backdrop click (trigger) |
| `mdePopoverDisableAnimation` | Disable panel animation |
| `mdeFocusTrapEnabled`, `mdeFocusTrapAutoCaptureEnabled` | Focus behavior |
| `mdeDisablePopoverTrigger` | Disable the trigger |\n
Use `[mdePopoverTargetAt]` with an element marked `mdePopoverTarget` (exported as `mdePopoverTarget`) for a shared anchor. The panel exposes the close event. See the [implementation](https://github.com/actionanand/ar-popover/tree/3-popover-ng-17/projects/ng-ar/ar-popover/src/lib/popover) for the precise API.

## Run the demo locally

Use the corresponding branch with Node.js 18.20.8 (historical toolchain):

```bash
git clone https://github.com/actionanand/ar-popover.git
cd ar-popover
git switch 3-popover-ng-17
npm ci --legacy-peer-deps
npm run legacy:serve
```

Open http://localhost:4200/. Build and package the library with `npm run legacy:build` and `npm run legacy:pack`. The demo imports the compiled scoped package.

## Hosted demo deployment

See [GitHub Pages deployment](DEPLOYMENT.md) for the source/compiled branch layout and maintainer setup.

## Attribution and license

This is a fork and adaptation of [Angular Popover by Joe Jordan Brown / UIXD](https://github.com/joejordanbrown/popover), not an original implementation. The upstream project was created in connection with [Angular Material issue #2691](https://github.com/angular/components/issues/2691). The fork retains the original API and adapts it for historical Angular versions. Original contributors are credited through the Git history.

Copyright (c) 2018 UIXD LTD. Distributed under the MIT license. The original license is included in the package and [repository](https://github.com/actionanand/ar-popover/blob/3-popover-ng-17/LICENSE.md).
