import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import {
  GenericTableColumn,
  Song,
  ViberatoAddSongOnPlaylistDirective,
  ViberatoAddSongToQueueDirective,
  ViberatoButtonComponent,
  ViberatoCatalogService,
  ViberatoCreatePlaylistDirective,
  ViberatoDeletePlaylistDirective,
  ViberatoGenericTableComponent,
  ViberatoLoaderComponent,
  ViberatoMusicPlayerComponent,
  ViberatoPanelComponent,
  ViberatoPlaybackService,
  ViberatoPlaylistService,
  ViberatoPlaySongDirective,
  ViberatoQueueService,
  ViberatoRemoveFromQueueDirective,
  ViberatoRemoveSongFromPlaylistDirective,
  ViberatoSearchForSongDirective,
  ViberatoSongsRecordService,
  ViberatoYoutubeFrameComponent,
  ViberatoYoutubeService,
} from 'viberato-music-catalog';

type Section = 'Repository' | 'Queue' | 'Playlists' | 'History';

@Component({
  selector: 'app-root',
  imports: [
    DatePipe,
    ViberatoAddSongOnPlaylistDirective,
    ViberatoAddSongToQueueDirective,
    ViberatoButtonComponent,
    ViberatoCreatePlaylistDirective,
    ViberatoDeletePlaylistDirective,
    ViberatoGenericTableComponent,
    ViberatoLoaderComponent,
    ViberatoMusicPlayerComponent,
    ViberatoPanelComponent,
    ViberatoPlaySongDirective,
    ViberatoRemoveFromQueueDirective,
    ViberatoRemoveSongFromPlaylistDirective,
    ViberatoSearchForSongDirective,
    ViberatoYoutubeFrameComponent,
  ],
  templateUrl: './app.viberato.html',
  styleUrl: './app.viberato.css',
})
export class App {
  readonly catalog = inject(ViberatoCatalogService);
  readonly playback = inject(ViberatoPlaybackService);
  readonly playlists = inject(ViberatoPlaylistService);
  readonly queue = inject(ViberatoQueueService);
  readonly history = inject(ViberatoSongsRecordService);
  readonly youtube = inject(ViberatoYoutubeService);

  readonly sections: Section[] = ['Repository', 'Queue', 'Playlists', 'History'];
  readonly section = signal<Section>('Repository');
  readonly query = signal('');
  readonly name = signal('');
  readonly selectedId = signal('');
  readonly confirmId = signal('');
  readonly selected = computed(() =>
    this.playlists.playlists().find((p) => p.id === this.selectedId()),
  );
  readonly columns: readonly GenericTableColumn<Song>[] = [
    { label: 'Title', value: (song) => song.title },
    { label: 'Artist', value: (song) => song.artist },
    { label: 'Album', value: (song) => song.album || '—' },
  ];

  constructor() {
    this.catalog.load();
  }
}
