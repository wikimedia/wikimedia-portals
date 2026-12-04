/**
 * Adds a data-mobile-app-platform attribute to the <html> element that is one
 * of:
 * - `android`
 * - `ios`
 * - `other`
 *
 * This is so that users on iOS and Android platforms can be shown a single
 * button to install the appropriate version instead of multiple buttons.
 *
 * This mirrors logic used in CentralNotice banners for platform detection.
 */
( function () {
	let detectedPlatform = 'other';

	if ( /ipad|iphone/i.test( window.navigator.userAgent ) ) {
		detectedPlatform = 'ios';
	} else if ( /android/i.test( window.navigator.userAgent ) ) {
		detectedPlatform = 'android';
	}

	document.documentElement.dataset.mobileAppPlatform = detectedPlatform;
}() );
