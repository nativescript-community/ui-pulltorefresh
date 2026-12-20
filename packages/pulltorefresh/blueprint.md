{{ load:../../tools/readme/edit-warning.md }}
{{ template:title }}
{{ template:badges }}
{{ template:description }}

| <img src="https://raw.githubusercontent.com/nativescript-community/ui-pulltorefresh/master/screens/ios_refresh.gif" height="500" /> | <img src="https://raw.githubusercontent.com/nativescript-community/ui-pulltorefresh/master/screens/android_refresh.gif" height="500" /> |
| --- | ----------- |
| iOS Demo | Android Demo |

{{ template:toc }}

## Installation
Run the following command from the root of your project:

`ns plugin add {{ pkg.name }}`

[Android - _SwipeRefreshLayout_](http://developer.android.com/reference/android/support/v4/widget/SwipeRefreshLayout.html)

[iOS - _UIRefreshControl_](https://developer.apple.com/library/ios/documentation/UIKit/Reference/UIRefreshControl_class/)

## Usage

### NativeScript Core

#### XML

```xml
<page xmlns="http://schemas.nativescript.org/tns.xsd"
      xmlns:PullRefresh="@nativescript-community/ui-pulltorefresh"
      loaded="pageLoaded">
    <PullRefresh:PullToRefresh refresh="refreshList">
        <list-view items="{{ users }}">
            <list-view.itemTemplate>
                <label text="{{ name }}" row="0" col="1" textWrap="true" class="message" />
            </list-view.itemTemplate>
        </list-view>
    </PullRefresh:PullToRefresh>
</page>
```

#### JS

```javascript
function refreshList(args) {
  // Get reference to the PullToRefresh component;
  var pullRefresh = args.object;

  // Do work here... and when done call set refreshing property to false to stop the refreshing
  loadItems().then(
    resp => {
      // ONLY USING A TIMEOUT TO SIMULATE/SHOW OFF THE REFRESHING
      setTimeout(() => {
        pullRefresh.refreshing = false;
      }, 1000);
    },
    err => {
      pullRefresh.refreshing = false;
    }
  );
}
exports.refreshList = refreshList;
```

### Angular NativeScript

```typescript
import { registerElement } from '@nativescript/angular';
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh';
registerElement('PullToRefresh', () => PullToRefresh);

refreshList(args) {
         const pullRefresh = args.object;
         setTimeout(function () {
            pullRefresh.refreshing = false;
         }, 1000);
    }
```

#### HTML

```html
<PullToRefresh (refresh)="refreshList($event)">
  <ListView [items]="itemList">
    <template let-item="item">
      <label [text]="item.id"></label>
    </template>
  </ListView>
</PullToRefresh>
```

### NativeScript Vue

```javascript
import Vue from 'nativescript-vue';

Vue.registerElement(
  'PullToRefresh',
  () => require('@nativescript-community/ui-pulltorefresh').PullToRefresh
);
```

#### Component

```vue
<template>
  <Page>
    <PullToRefresh @refresh="refreshList">
      <ListView for="item in listOfItems" @itemTap="onItemTap">
        <v-template>
          <!-- Shows the list item label in the default color and style. -->
          <label :text="item.text" />
        </v-template>
      </ListView>
    </PullToRefresh>
  </Page>
</template>

<script>
export default {
  methods: {
    refreshList(args) {
      var pullRefresh = args.object;
      setTimeout(function() {
        pullRefresh.refreshing = false;
      }, 1000);
    }
  }
};
</script>
```

### NativeScript Svelte 5

For an app using `@nativescript-community/svelte-native` 5. One import registers the `<pullrefresh>` element and types its attributes and its event for svelte-check, no hand written typings needed:

```ts
// app/main.ts
import { register } from '@nativescript-community/ui-pulltorefresh/svelte5';

register();
```

```svelte
<script lang="ts">
  import type { PullToRefreshEventData } from '@nativescript-community/ui-pulltorefresh';

  async function onRefresh(args: PullToRefreshEventData) {
    await loadItems();
    args.object.refreshing = false;
  }
</script>

<pullrefresh indicatorColor="#ff0000" onrefresh={onRefresh}>
  <collectionview {items} />
</pullrefresh>
```

Every attribute is typed from `PullToRefreshProperties` (also exported by the plugin), and `on:refresh` / `onrefresh` get a `PullToRefreshEventData`. `register()` loads the plugin only when the tag is first used. `@nativescript-community/svelte-native` is not a dependency of the plugin: the app brings it.

#### Another tag name

To use the element under another name, register it yourself and add that name to the JSX elements with the exported `PullToRefreshAttributes`:

```ts
import { registerNativeViewElement } from '@nativescript-community/svelte-native/dom';
import type { PullToRefreshAttributes } from '@nativescript-community/ui-pulltorefresh/svelte5';

registerNativeViewElement('pullToRefresh', () => require('@nativescript-community/ui-pulltorefresh').PullToRefresh);

declare global {
  namespace svelteNative.JSX {
    interface IntrinsicElements {
      pullToRefresh: PullToRefreshAttributes;
    }
  }
}
```

At runtime svelte-native lower-cases the registered name, so `<pullToRefresh>` and `<pulltorefresh>` are the same element. svelte-check is case sensitive: the tag in a template must be written exactly as the key of `IntrinsicElements` (`<pullToRefresh>` here) to be typed, `<pulltorefresh>` is accepted but not checked.

## Properties

- **refresh : function** _required_
- **refreshing: boolean** - Notifies the widget that the refresh state has
  changed.
- **indicatorColor: Color** - The color of the indicator icon.
- **indicatorFillColor: Color** - The background color of the indicator.

{{ load:../../tools/readme/demos-and-development.md }}
{{ load:../../tools/readme/questions.md }}
