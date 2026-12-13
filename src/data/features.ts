/**
 * Feature flags. Flip one in a PR to turn the feature on site-wide.
 */

/**
 * Email sign-up for new posts ("Next in this series" block at the end of a post).
 * Off until the Google Apps Script web app is deployed; when turning it on,
 * set NEWSLETTER_ENDPOINT to the web app's /exec URL in the same PR.
 */
export const NEWSLETTER_SIGNUP = false;
export const NEWSLETTER_ENDPOINT = '';
