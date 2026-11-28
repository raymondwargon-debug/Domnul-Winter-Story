import { DiscordSDK } from '@discord/embedded-app-sdk';
const params = new URLSearchParams(window.location.search);
// Standalone browser playback remains available. No identity scopes or OAuth tokens are requested.
if (window.parent !== window && params.has('frame_id')) {
  try {
    const sdk = new DiscordSDK('1576274255711043756');
    sdk.ready().then(() => {
      document.documentElement.dataset.discord = 'ready';
      console.info('DOMNUL: Discord SDK ready');
    }).catch(error => console.warn('DOMNUL: Discord handshake failed', error));
  } catch (error) { console.warn('DOMNUL: SDK initialization failed', error); }
}
