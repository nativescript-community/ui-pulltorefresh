// The single entry of a Svelte 5 app: `register()` and the `pullrefresh` JSX typings.
// The `reference` brings in the `svelteNative.JSX` types declared below: an `import type {}` would be dropped by the declaration emit.
/// <reference types="@nativescript-community/svelte-native" preserve="true" />
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { Color } from '@nativescript/core';
import type { PullToRefreshEventData, PullToRefreshProperties } from '..';

/** registers `<pullrefresh>`. The plugin is only loaded when the tag is first used. */
export function register() {
    registerNativeViewElement('pullrefresh', () => require('..').PullToRefresh);
}

/** the attributes of a `<pullrefresh>`, to type the element when it is registered under another name */
export type PullToRefreshAttributes = svelteNative.JSX.PullToRefreshAttributes;

// The attributes are the `PullToRefreshProperties` of the plugin; only what a template writes differently is here.
declare global {
    namespace svelteNative.JSX {
        interface PullToRefreshAttributes extends ContentViewAttributes, Partial<Omit<PullToRefreshProperties, 'indicatorColor' | 'indicatorFillColor'>> {
            // converted by the plugin, so a template can write `indicatorColor="#ff0000"`
            indicatorColor?: Color | string;
            indicatorFillColor?: Color | string;
            /** the user pulled the content down: set `refreshing` back to `false` when done */
            'on:refresh'?: (args: PullToRefreshEventData) => void;
        }
        interface IntrinsicElements {
            pullrefresh: PullToRefreshAttributes;
        }
    }
}
