import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config.js';
import { App } from './app/app.js';
import { provideAnimations } from '@angular/platform-browser/animations';

// Bootstrapping the app
bootstrapApplication(App, {
  ...appConfig,
  providers: [
    ...(appConfig.providers ?? []),
    provideAnimations(), // injecting animation module
  ],
}).catch((err) => console.error(err));
