import { Color, ContentView, EventData } from '@nativescript/core';

/**
 * The attributes of a `PullToRefresh`: the JSX typings of the svelte bindings are built from this interface.
 * Merged into `PullToRefresh` below.
 */
export interface PullToRefreshProperties {
  /**
   * Gets or sets if the view is refreshing. Set it back to `false` when the refresh is done.
   */
  refreshing: boolean;

  /**
   * The color of the indicator icon.
   */
  indicatorColor: Color;

  /**
   * The background color of the indicator.
   */
  indicatorFillColor: Color;
}

/**
 * The data of the `refresh` event, sent when the user pulls the content down.
 */
export interface PullToRefreshEventData extends EventData {
  object: PullToRefresh;
}

export interface PullToRefresh extends PullToRefreshProperties {}

/**
 * Contains the PullToRefresh class, which represents a Layout that contains the UI pattern for pull-to-refresh
 */
export class PullToRefresh extends ContentView {
  /**
   * String value used when hooking to the onRefresh event.
   */
  public static refreshEvent: string;

  /**
   * Gets the native [android widget](http://developer.android.com/reference/android/support/v4/widget/SwipeRefreshLayout.html) that represents the user interface for this component. Valid only when running on Android OS.
   */
  android: any /* android.support.v4.widget.SwipeRefreshLayout */;

  /**
   * Because of iOS specific this returns the basic UIView. In order to access UIRefreshControl use the refreshControl property!
   */
  ios: any;

  /**
   * Returns the native iOS UIRefreshControl
   */
  refreshControl?: any; /// UIRefreshControl
}
