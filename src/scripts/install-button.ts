import { findElement } from './dom';

/** Only some browsers have it, such as Chrome on Android, so TypeScript doesn't know it. */
interface InstallPromptEvent extends Event {
  prompt(): Promise<unknown>;
}

declare global {
  interface WindowEventMap {
    beforeinstallprompt: InstallPromptEvent;
  }
}

/** The button that puts the site on the home screen. It appears once the browser is ready to do that. */
export function connectInstallButton(): void {
  const button = findElement('#install', HTMLButtonElement);
  let installPrompt: InstallPromptEvent | undefined;

  window.addEventListener('beforeinstallprompt', (event) => {
    // Keeps the browser from showing its own message on top of the button.
    event.preventDefault();
    installPrompt = event;
    button.hidden = false;
  });

  // The browser accepts each prompt once, and sends another one if the person says no.
  button.addEventListener('click', () => {
    button.hidden = true;
    installPrompt?.prompt();
  });

  window.addEventListener('appinstalled', () => {
    button.hidden = true;
  });
}
