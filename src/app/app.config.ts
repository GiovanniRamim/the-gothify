import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

import { csvSongLoader, provideViberatoMusicCatalog } from 'viberato-music-catalog';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideViberatoMusicCatalog({ loadSongs: csvSongLoader('assets/songs.csv') }),
  ],
};
