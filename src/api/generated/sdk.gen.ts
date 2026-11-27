import { type Client, type ClientMeta, formDataBodySerializer, type Options as Options2, type RequestResult, type TDataShape } from './client';
import { client } from './client.gen';
import type { AccountProfileData, AccountProfileErrors, AccountProfileResponses, AddFallbackTrackData, AddFallbackTrackErrors, AddFallbackTrackResponses, AddFavoriteData, AddFavoriteErrors, AddFavoriteResponses, AdminTrackData, AdminTrackErrors, AdminTrackResponses, AdminTracksData, AdminTracksErrors, AdminTracksResponses, ApproveData, ApproveErrors, ApproveResponses, ArchiveData, ArchiveErrors, ArchiveResponses, ArtistBlacklistData, ArtistBlacklistErrors, ArtistBlacklistResponses, ArtistsRankingData, ArtistsRankingResponses, AttachEmailData, AttachEmailErrors, AttachEmailResponses, AuthCapabilitiesData, AuthCapabilitiesResponses, BanData, BanErrors, BanResponses, BansData, BansErrors, BansResponses, BlacklistArtistData, BlacklistArtistErrors, BlacklistArtistResponses, BlacklistSongData, BlacklistSongErrors, BlacklistSongResponses, BreaksData, BreaksResponses, CalendarData, CalendarErrors, CalendarResponses, ConfirmPasswordRecoveryData, ConfirmPasswordRecoveryErrors, ConfirmPasswordRecoveryResponses, CreateEventData, CreateEventErrors, CreateEventResponses, CreateExceptionBreakData, CreateExceptionBreakErrors, CreateExceptionBreakResponses, CreateExceptionDayData, CreateExceptionDayErrors, CreateExceptionDayResponses, CreateTemplateData, CreateTemplateErrors, CreateTemplateResponses, CreateTrackData, CreateTrackErrors, CreateTrackResponses, DashboardData, DashboardErrors, DashboardResponses, DeleteAccountData, DeleteAccountErrors, DeleteAccountResponses, DeleteEventData, DeleteEventErrors, DeleteEventResponses, DeleteExceptionBreakData, DeleteExceptionBreakErrors, DeleteExceptionBreakResponses, DeleteExceptionDayData, DeleteExceptionDayErrors, DeleteExceptionDayResponses, DeleteTemplateData, DeleteTemplateErrors, DeleteTemplateResponses, DeleteTrackData, DeleteTrackErrors, DeleteTrackResponses, DenyData, DenyErrors, DenyResponses, EventsData, EventsErrors, EventsResponses, ExceptionBreaksData, ExceptionBreaksErrors, ExceptionBreaksResponses, ExceptionDaysData, ExceptionDaysErrors, ExceptionDaysResponses, FallbackTracksData, FallbackTracksErrors, FallbackTracksResponses, FavoritesData, FavoritesErrors, FavoritesResponses, GreenlistData, GreenlistErrors, GreenlistResponses, GreenlistSongData, GreenlistSongErrors, GreenlistSongResponses, LiftBanData, LiftBanErrors, LiftBanResponses, LoginData, LoginErrors, LoginResponses, LogoutSessionData, LogoutSessionErrors, LogoutSessionResponses, MutePlayerData, MutePlayerErrors, MutePlayerResponses, PausePlayerData, PausePlayerErrors, PausePlayerResponses, PendingData, PendingErrors, PendingResponses, PlaybackHistoryData, PlaybackHistoryResponses, PlayerStatusData, PlayerStatusErrors, PlayerStatusResponses, PlayFileData, PlayFileErrors, PlayFileResponses, ProposeData, ProposeErrors, ProposeResponses, QueueForBreakData, QueueForBreakErrors, QueueForBreakResponses, RefreshSessionData, RefreshSessionErrors, RefreshSessionResponses, RegisterData, RegisterErrors, RegisterResponses, RemoveBlacklistedArtistData, RemoveBlacklistedArtistErrors, RemoveBlacklistedArtistResponses, RemoveBlacklistedSongData, RemoveBlacklistedSongErrors, RemoveBlacklistedSongResponses, RemoveFallbackTrackData, RemoveFallbackTrackErrors, RemoveFallbackTrackResponses, RemoveFavoriteData, RemoveFavoriteErrors, RemoveFavoriteResponses, RemoveGreenlistedSongData, RemoveGreenlistedSongErrors, RemoveGreenlistedSongResponses, ReorderQueueData, ReorderQueueErrors, ReorderQueueResponses, RequestPasswordRecoveryData, RequestPasswordRecoveryErrors, RequestPasswordRecoveryResponses, RestoreTrackData, RestoreTrackErrors, RestoreTrackResponses, ResumePlayerData, ResumePlayerErrors, ResumePlayerResponses, SetVolumeData, SetVolumeErrors, SetVolumeResponses, SkipTrackData, SkipTrackErrors, SkipTrackResponses, SongBlacklistData, SongBlacklistErrors, SongBlacklistResponses, SongsRankingData, SongsRankingResponses, SpotifyConnectData, SpotifyConnectErrors, SpotifySearchData, SpotifySearchErrors, SpotifySearchResponses, SpotifyStatusData, SpotifyStatusErrors, SpotifyStatusResponses, StopPlayerData, StopPlayerErrors, StopPlayerResponses, SystemStatusData, SystemStatusResponses, TemplatesData, TemplatesErrors, TemplatesResponses, TrackData, TrackErrors, TrackResponses, TracksData, TracksResponses, UndoVoteData, UndoVoteErrors, UndoVoteResponses, UpdateAccountProfileData, UpdateAccountProfileErrors, UpdateAccountProfileResponses, UpdateBaseBreaksData, UpdateBaseBreaksErrors, UpdateBaseBreaksResponses, UpdateEventData, UpdateEventErrors, UpdateEventResponses, UpdateRoleData, UpdateRoleErrors, UpdateRoleResponses, UpdateTemplateData, UpdateTemplateErrors, UpdateTemplateResponses, UpdateTrackData, UpdateTrackErrors, UpdateTrackResponses, UpdateWeekdayData, UpdateWeekdayErrors, UpdateWeekdayResponses, UpdateWeeklyBreakData, UpdateWeeklyBreakErrors, UpdateWeeklyBreakResponses, UploadAndPlayData, UploadAndPlayErrors, UploadAndPlayResponses, UsersData, UsersErrors, UsersResponses, VerifyEmailData, VerifyEmailErrors, VerifyEmailResponses, VoteData, VoteErrors, VoteResponses, VotingTargetData, VotingTargetErrors, VotingTargetResponses, WeeklyBreaksData, WeeklyBreaksErrors, WeeklyBreaksResponses, WeeklyData, WeeklyResponses } from './types.gen';

export type Options<TData extends TDataShape = TDataShape, ThrowOnError extends boolean = boolean, TResponse = unknown> = Options2<TData, ThrowOnError, TResponse> & {
    client?: Client;
    meta?: keyof ClientMeta extends never ? Record<string, unknown> : ClientMeta;
};

export const login = <ThrowOnError extends boolean = false>(options: Options<LoginData, ThrowOnError>): RequestResult<LoginResponses, LoginErrors, ThrowOnError, 'data'> => (options.client ?? client).post<LoginResponses, LoginErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/auth/login',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const refreshSession = <ThrowOnError extends boolean = false>(options: Options<RefreshSessionData, ThrowOnError>): RequestResult<RefreshSessionResponses, RefreshSessionErrors, ThrowOnError, 'data'> => (options.client ?? client).post<RefreshSessionResponses, RefreshSessionErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/auth/refresh',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const logoutSession = <ThrowOnError extends boolean = false>(options?: Options<LogoutSessionData, ThrowOnError>): RequestResult<LogoutSessionResponses, LogoutSessionErrors, ThrowOnError, 'data'> => (options?.client ?? client).post<LogoutSessionResponses, LogoutSessionErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/auth/logout',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options?.headers
    }
});

export const authCapabilities = <ThrowOnError extends boolean = false>(options?: Options<AuthCapabilitiesData, ThrowOnError>): RequestResult<AuthCapabilitiesResponses, unknown, ThrowOnError, 'data'> => (options?.client ?? client).get<AuthCapabilitiesResponses, unknown, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/auth/capabilities',
    ...options
});

export const accountProfile = <ThrowOnError extends boolean = false>(options?: Options<AccountProfileData, ThrowOnError>): RequestResult<AccountProfileResponses, AccountProfileErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<AccountProfileResponses, AccountProfileErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/auth/me',
    ...options
});

export const updateAccountProfile = <ThrowOnError extends boolean = false>(options: Options<UpdateAccountProfileData, ThrowOnError>): RequestResult<UpdateAccountProfileResponses, UpdateAccountProfileErrors, ThrowOnError, 'data'> => (options.client ?? client).patch<UpdateAccountProfileResponses, UpdateAccountProfileErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/auth/me',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const attachEmail = <ThrowOnError extends boolean = false>(options: Options<AttachEmailData, ThrowOnError>): RequestResult<AttachEmailResponses, AttachEmailErrors, ThrowOnError, 'data'> => (options.client ?? client).post<AttachEmailResponses, AttachEmailErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/auth/me/email',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const requestPasswordRecovery = <ThrowOnError extends boolean = false>(options: Options<RequestPasswordRecoveryData, ThrowOnError>): RequestResult<RequestPasswordRecoveryResponses, RequestPasswordRecoveryErrors, ThrowOnError, 'data'> => (options.client ?? client).post<RequestPasswordRecoveryResponses, RequestPasswordRecoveryErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/auth/password-recovery/request',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const confirmPasswordRecovery = <ThrowOnError extends boolean = false>(options: Options<ConfirmPasswordRecoveryData, ThrowOnError>): RequestResult<ConfirmPasswordRecoveryResponses, ConfirmPasswordRecoveryErrors, ThrowOnError, 'data'> => (options.client ?? client).post<ConfirmPasswordRecoveryResponses, ConfirmPasswordRecoveryErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/auth/password-recovery/confirm',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const verifyEmail = <ThrowOnError extends boolean = false>(options: Options<VerifyEmailData, ThrowOnError>): RequestResult<VerifyEmailResponses, VerifyEmailErrors, ThrowOnError, 'data'> => (options.client ?? client).post<VerifyEmailResponses, VerifyEmailErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/auth/email/verify',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const register = <ThrowOnError extends boolean = false>(options: Options<RegisterData, ThrowOnError>): RequestResult<RegisterResponses, RegisterErrors, ThrowOnError, 'data'> => (options.client ?? client).post<RegisterResponses, RegisterErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/auth/register',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const deleteAccount = <ThrowOnError extends boolean = false>(options?: Options<DeleteAccountData, ThrowOnError>): RequestResult<DeleteAccountResponses, DeleteAccountErrors, ThrowOnError, 'data'> => (options?.client ?? client).delete<DeleteAccountResponses, DeleteAccountErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/auth/delete-acc',
    ...options
});

export const systemStatus = <ThrowOnError extends boolean = false>(options?: Options<SystemStatusData, ThrowOnError>): RequestResult<SystemStatusResponses, unknown, ThrowOnError, 'data'> => (options?.client ?? client).get<SystemStatusResponses, unknown, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/system/status',
    ...options
});

export const tracks = <ThrowOnError extends boolean = false>(options?: Options<TracksData, ThrowOnError>): RequestResult<TracksResponses, unknown, ThrowOnError, 'data'> => (options?.client ?? client).get<TracksResponses, unknown, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Tracks',
    ...options
});

export const spotifySearch = <ThrowOnError extends boolean = false>(options?: Options<SpotifySearchData, ThrowOnError>): RequestResult<SpotifySearchResponses, SpotifySearchErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<SpotifySearchResponses, SpotifySearchErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Tracks/search',
    ...options
});

export const track = <ThrowOnError extends boolean = false>(options: Options<TrackData, ThrowOnError>): RequestResult<TrackResponses, TrackErrors, ThrowOnError, 'data'> => (options.client ?? client).get<TrackResponses, TrackErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Tracks/{id}',
    ...options
});

export const favorites = <ThrowOnError extends boolean = false>(options?: Options<FavoritesData, ThrowOnError>): RequestResult<FavoritesResponses, FavoritesErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<FavoritesResponses, FavoritesErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Tracks/favourites',
    ...options
});

export const addFavorite = <ThrowOnError extends boolean = false>(options: Options<AddFavoriteData, ThrowOnError>): RequestResult<AddFavoriteResponses, AddFavoriteErrors, ThrowOnError, 'data'> => (options.client ?? client).post<AddFavoriteResponses, AddFavoriteErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Tracks/{id}/favourites',
    ...options
});

export const removeFavorite = <ThrowOnError extends boolean = false>(options: Options<RemoveFavoriteData, ThrowOnError>): RequestResult<RemoveFavoriteResponses, RemoveFavoriteErrors, ThrowOnError, 'data'> => (options.client ?? client).delete<RemoveFavoriteResponses, RemoveFavoriteErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Tracks/favourites/{id}',
    ...options
});

export const queueForBreak = <ThrowOnError extends boolean = false>(options: Options<QueueForBreakData, ThrowOnError>): RequestResult<QueueForBreakResponses, QueueForBreakErrors, ThrowOnError, 'data'> => (options.client ?? client).get<QueueForBreakResponses, QueueForBreakErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Queue/break/{breakId}',
    ...options
});

export const votingTarget = <ThrowOnError extends boolean = false>(options?: Options<VotingTargetData, ThrowOnError>): RequestResult<VotingTargetResponses, VotingTargetErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<VotingTargetResponses, VotingTargetErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Queue/voting-target',
    ...options
});

export const propose = <ThrowOnError extends boolean = false>(options: Options<ProposeData, ThrowOnError>): RequestResult<ProposeResponses, ProposeErrors, ThrowOnError, 'data'> => (options.client ?? client).post<ProposeResponses, ProposeErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Queue/propose',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const vote = <ThrowOnError extends boolean = false>(options: Options<VoteData, ThrowOnError>): RequestResult<VoteResponses, VoteErrors, ThrowOnError, 'data'> => (options.client ?? client).post<VoteResponses, VoteErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Queue/vote',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const undoVote = <ThrowOnError extends boolean = false>(options: Options<UndoVoteData, ThrowOnError>): RequestResult<UndoVoteResponses, UndoVoteErrors, ThrowOnError, 'data'> => (options.client ?? client).delete<UndoVoteResponses, UndoVoteErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Queue/vote/{queueItemId}',
    ...options
});

export const archive = <ThrowOnError extends boolean = false>(options: Options<ArchiveData, ThrowOnError>): RequestResult<ArchiveResponses, ArchiveErrors, ThrowOnError, 'data'> => (options.client ?? client).post<ArchiveResponses, ArchiveErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Queue/break/{breakId}/archive',
    ...options
});

export const reorderQueue = <ThrowOnError extends boolean = false>(options: Options<ReorderQueueData, ThrowOnError>): RequestResult<ReorderQueueResponses, ReorderQueueErrors, ThrowOnError, 'data'> => (options.client ?? client).put<ReorderQueueResponses, ReorderQueueErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Queue/break/{breakId}/order',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const breaks = <ThrowOnError extends boolean = false>(options?: Options<BreaksData, ThrowOnError>): RequestResult<BreaksResponses, unknown, ThrowOnError, 'data'> => (options?.client ?? client).get<BreaksResponses, unknown, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/breaks',
    ...options
});

export const calendar = <ThrowOnError extends boolean = false>(options?: Options<CalendarData, ThrowOnError>): RequestResult<CalendarResponses, CalendarErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<CalendarResponses, CalendarErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/schedule/calendar',
    ...options
});

export const songsRanking = <ThrowOnError extends boolean = false>(options?: Options<SongsRankingData, ThrowOnError>): RequestResult<SongsRankingResponses, unknown, ThrowOnError, 'data'> => (options?.client ?? client).get<SongsRankingResponses, unknown, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Rankings/songs',
    ...options
});

export const artistsRanking = <ThrowOnError extends boolean = false>(options?: Options<ArtistsRankingData, ThrowOnError>): RequestResult<ArtistsRankingResponses, unknown, ThrowOnError, 'data'> => (options?.client ?? client).get<ArtistsRankingResponses, unknown, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Rankings/artists',
    ...options
});

export const playbackHistory = <ThrowOnError extends boolean = false>(options?: Options<PlaybackHistoryData, ThrowOnError>): RequestResult<PlaybackHistoryResponses, unknown, ThrowOnError, 'data'> => (options?.client ?? client).get<PlaybackHistoryResponses, unknown, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Rankings/history',
    ...options
});

export const pending = <ThrowOnError extends boolean = false>(options?: Options<PendingData, ThrowOnError>): RequestResult<PendingResponses, PendingErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<PendingResponses, PendingErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/pending',
    ...options
});

export const approve = <ThrowOnError extends boolean = false>(options: Options<ApproveData, ThrowOnError>): RequestResult<ApproveResponses, ApproveErrors, ThrowOnError, 'data'> => (options.client ?? client).post<ApproveResponses, ApproveErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/approve/{proposalId}',
    ...options
});

export const deny = <ThrowOnError extends boolean = false>(options: Options<DenyData, ThrowOnError>): RequestResult<DenyResponses, DenyErrors, ThrowOnError, 'data'> => (options.client ?? client).post<DenyResponses, DenyErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/deny/{proposalId}',
    ...options
});

export const bans = <ThrowOnError extends boolean = false>(options?: Options<BansData, ThrowOnError>): RequestResult<BansResponses, BansErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<BansResponses, BansErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/banned',
    ...options
});

export const ban = <ThrowOnError extends boolean = false>(options: Options<BanData, ThrowOnError>): RequestResult<BanResponses, BanErrors, ThrowOnError, 'data'> => (options.client ?? client).post<BanResponses, BanErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/ban/{userId}',
    ...options
});

export const liftBan = <ThrowOnError extends boolean = false>(options: Options<LiftBanData, ThrowOnError>): RequestResult<LiftBanResponses, LiftBanErrors, ThrowOnError, 'data'> => (options.client ?? client).post<LiftBanResponses, LiftBanErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/unaban/{banId}',
    ...options
});

export const songBlacklist = <ThrowOnError extends boolean = false>(options?: Options<SongBlacklistData, ThrowOnError>): RequestResult<SongBlacklistResponses, SongBlacklistErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<SongBlacklistResponses, SongBlacklistErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/blacklist',
    ...options
});

export const blacklistSong = <ThrowOnError extends boolean = false>(options: Options<BlacklistSongData, ThrowOnError>): RequestResult<BlacklistSongResponses, BlacklistSongErrors, ThrowOnError, 'data'> => (options.client ?? client).post<BlacklistSongResponses, BlacklistSongErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/blacklist',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const removeBlacklistedSong = <ThrowOnError extends boolean = false>(options: Options<RemoveBlacklistedSongData, ThrowOnError>): RequestResult<RemoveBlacklistedSongResponses, RemoveBlacklistedSongErrors, ThrowOnError, 'data'> => (options.client ?? client).delete<RemoveBlacklistedSongResponses, RemoveBlacklistedSongErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/blacklist/{id}',
    ...options
});

export const artistBlacklist = <ThrowOnError extends boolean = false>(options?: Options<ArtistBlacklistData, ThrowOnError>): RequestResult<ArtistBlacklistResponses, ArtistBlacklistErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<ArtistBlacklistResponses, ArtistBlacklistErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/blacklist/artists',
    ...options
});

export const removeBlacklistedArtist = <ThrowOnError extends boolean = false>(options: Options<RemoveBlacklistedArtistData, ThrowOnError>): RequestResult<RemoveBlacklistedArtistResponses, RemoveBlacklistedArtistErrors, ThrowOnError, 'data'> => (options.client ?? client).delete<RemoveBlacklistedArtistResponses, RemoveBlacklistedArtistErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/blacklist/artist/{artistId}',
    ...options
});

export const blacklistArtist = <ThrowOnError extends boolean = false>(options: Options<BlacklistArtistData, ThrowOnError>): RequestResult<BlacklistArtistResponses, BlacklistArtistErrors, ThrowOnError, 'data'> => (options.client ?? client).post<BlacklistArtistResponses, BlacklistArtistErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/blacklist/artist/{artistId}',
    ...options
});

export const greenlist = <ThrowOnError extends boolean = false>(options?: Options<GreenlistData, ThrowOnError>): RequestResult<GreenlistResponses, GreenlistErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<GreenlistResponses, GreenlistErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/greenlist',
    ...options
});

export const greenlistSong = <ThrowOnError extends boolean = false>(options: Options<GreenlistSongData, ThrowOnError>): RequestResult<GreenlistSongResponses, GreenlistSongErrors, ThrowOnError, 'data'> => (options.client ?? client).post<GreenlistSongResponses, GreenlistSongErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/greenlist',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const removeGreenlistedSong = <ThrowOnError extends boolean = false>(options: Options<RemoveGreenlistedSongData, ThrowOnError>): RequestResult<RemoveGreenlistedSongResponses, RemoveGreenlistedSongErrors, ThrowOnError, 'data'> => (options.client ?? client).delete<RemoveGreenlistedSongResponses, RemoveGreenlistedSongErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/Moderation/greenlist/{songId}',
    ...options
});

export const playerStatus = <ThrowOnError extends boolean = false>(options?: Options<PlayerStatusData, ThrowOnError>): RequestResult<PlayerStatusResponses, PlayerStatusErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<PlayerStatusResponses, PlayerStatusErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/player/status',
    ...options
});

export const setVolume = <ThrowOnError extends boolean = false>(options: Options<SetVolumeData, ThrowOnError>): RequestResult<SetVolumeResponses, SetVolumeErrors, ThrowOnError, 'data'> => (options.client ?? client).post<SetVolumeResponses, SetVolumeErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/player/volume',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const pausePlayer = <ThrowOnError extends boolean = false>(options?: Options<PausePlayerData, ThrowOnError>): RequestResult<PausePlayerResponses, PausePlayerErrors, ThrowOnError, 'data'> => (options?.client ?? client).post<PausePlayerResponses, PausePlayerErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/player/pause',
    ...options
});

export const resumePlayer = <ThrowOnError extends boolean = false>(options?: Options<ResumePlayerData, ThrowOnError>): RequestResult<ResumePlayerResponses, ResumePlayerErrors, ThrowOnError, 'data'> => (options?.client ?? client).post<ResumePlayerResponses, ResumePlayerErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/player/resume',
    ...options
});

export const stopPlayer = <ThrowOnError extends boolean = false>(options?: Options<StopPlayerData, ThrowOnError>): RequestResult<StopPlayerResponses, StopPlayerErrors, ThrowOnError, 'data'> => (options?.client ?? client).post<StopPlayerResponses, StopPlayerErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/player/stop',
    ...options
});

export const mutePlayer = <ThrowOnError extends boolean = false>(options?: Options<MutePlayerData, ThrowOnError>): RequestResult<MutePlayerResponses, MutePlayerErrors, ThrowOnError, 'data'> => (options?.client ?? client).post<MutePlayerResponses, MutePlayerErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/player/mute',
    ...options
});

export const skipTrack = <ThrowOnError extends boolean = false>(options?: Options<SkipTrackData, ThrowOnError>): RequestResult<SkipTrackResponses, SkipTrackErrors, ThrowOnError, 'data'> => (options?.client ?? client).post<SkipTrackResponses, SkipTrackErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/player/skip',
    ...options
});

export const playFile = <ThrowOnError extends boolean = false>(options: Options<PlayFileData, ThrowOnError>): RequestResult<PlayFileResponses, PlayFileErrors, ThrowOnError, 'data'> => (options.client ?? client).post<PlayFileResponses, PlayFileErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/player/play-file',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const uploadAndPlay = <ThrowOnError extends boolean = false>(options: Options<UploadAndPlayData, ThrowOnError>): RequestResult<UploadAndPlayResponses, UploadAndPlayErrors, ThrowOnError, 'data'> => (options.client ?? client).post<UploadAndPlayResponses, UploadAndPlayErrors, ThrowOnError, 'data'>({
    ...formDataBodySerializer,
    responseStyle: 'data',
    url: '/api/player/upload-and-play',
    ...options,
    headers: {
        'Content-Type': null,
        ...options.headers
    }
});

export const dashboard = <ThrowOnError extends boolean = false>(options?: Options<DashboardData, ThrowOnError>): RequestResult<DashboardResponses, DashboardErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<DashboardResponses, DashboardErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/statistics/dashboard',
    ...options
});

export const users = <ThrowOnError extends boolean = false>(options?: Options<UsersData, ThrowOnError>): RequestResult<UsersResponses, UsersErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<UsersResponses, UsersErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/users',
    ...options
});

export const updateRole = <ThrowOnError extends boolean = false>(options: Options<UpdateRoleData, ThrowOnError>): RequestResult<UpdateRoleResponses, UpdateRoleErrors, ThrowOnError, 'data'> => (options.client ?? client).put<UpdateRoleResponses, UpdateRoleErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/users/{id}/role',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const weekly = <ThrowOnError extends boolean = false>(options?: Options<WeeklyData, ThrowOnError>): RequestResult<WeeklyResponses, unknown, ThrowOnError, 'data'> => (options?.client ?? client).get<WeeklyResponses, unknown, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/schedule/weekly',
    ...options
});

export const updateWeekday = <ThrowOnError extends boolean = false>(options: Options<UpdateWeekdayData, ThrowOnError>): RequestResult<UpdateWeekdayResponses, UpdateWeekdayErrors, ThrowOnError, 'data'> => (options.client ?? client).put<UpdateWeekdayResponses, UpdateWeekdayErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/schedule/weekly/{weekday}',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const weeklyBreaks = <ThrowOnError extends boolean = false>(options: Options<WeeklyBreaksData, ThrowOnError>): RequestResult<WeeklyBreaksResponses, WeeklyBreaksErrors, ThrowOnError, 'data'> => (options.client ?? client).get<WeeklyBreaksResponses, WeeklyBreaksErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/schedule/weekly/{weekday}/breaks',
    ...options
});

export const updateWeeklyBreak = <ThrowOnError extends boolean = false>(options: Options<UpdateWeeklyBreakData, ThrowOnError>): RequestResult<UpdateWeeklyBreakResponses, UpdateWeeklyBreakErrors, ThrowOnError, 'data'> => (options.client ?? client).put<UpdateWeeklyBreakResponses, UpdateWeeklyBreakErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/schedule/weekly/{weekday}/breaks/{breakNo}',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const templates = <ThrowOnError extends boolean = false>(options?: Options<TemplatesData, ThrowOnError>): RequestResult<TemplatesResponses, TemplatesErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<TemplatesResponses, TemplatesErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/breaks/templates',
    ...options
});

export const createTemplate = <ThrowOnError extends boolean = false>(options: Options<CreateTemplateData, ThrowOnError>): RequestResult<CreateTemplateResponses, CreateTemplateErrors, ThrowOnError, 'data'> => (options.client ?? client).post<CreateTemplateResponses, CreateTemplateErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/breaks/templates',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const deleteTemplate = <ThrowOnError extends boolean = false>(options: Options<DeleteTemplateData, ThrowOnError>): RequestResult<DeleteTemplateResponses, DeleteTemplateErrors, ThrowOnError, 'data'> => (options.client ?? client).delete<DeleteTemplateResponses, DeleteTemplateErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/breaks/templates/{id}',
    ...options
});

export const updateTemplate = <ThrowOnError extends boolean = false>(options: Options<UpdateTemplateData, ThrowOnError>): RequestResult<UpdateTemplateResponses, UpdateTemplateErrors, ThrowOnError, 'data'> => (options.client ?? client).put<UpdateTemplateResponses, UpdateTemplateErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/breaks/templates/{id}',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const updateBaseBreaks = <ThrowOnError extends boolean = false>(options: Options<UpdateBaseBreaksData, ThrowOnError>): RequestResult<UpdateBaseBreaksResponses, UpdateBaseBreaksErrors, ThrowOnError, 'data'> => (options.client ?? client).put<UpdateBaseBreaksResponses, UpdateBaseBreaksErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/breaks/update-break',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const exceptionDays = <ThrowOnError extends boolean = false>(options?: Options<ExceptionDaysData, ThrowOnError>): RequestResult<ExceptionDaysResponses, ExceptionDaysErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<ExceptionDaysResponses, ExceptionDaysErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/breaks/exceptions',
    ...options
});

export const createExceptionDay = <ThrowOnError extends boolean = false>(options: Options<CreateExceptionDayData, ThrowOnError>): RequestResult<CreateExceptionDayResponses, CreateExceptionDayErrors, ThrowOnError, 'data'> => (options.client ?? client).post<CreateExceptionDayResponses, CreateExceptionDayErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/breaks/exceptions',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const deleteExceptionDay = <ThrowOnError extends boolean = false>(options: Options<DeleteExceptionDayData, ThrowOnError>): RequestResult<DeleteExceptionDayResponses, DeleteExceptionDayErrors, ThrowOnError, 'data'> => (options.client ?? client).delete<DeleteExceptionDayResponses, DeleteExceptionDayErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/breaks/exceptions/{id}',
    ...options
});

export const exceptionBreaks = <ThrowOnError extends boolean = false>(options?: Options<ExceptionBreaksData, ThrowOnError>): RequestResult<ExceptionBreaksResponses, ExceptionBreaksErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<ExceptionBreaksResponses, ExceptionBreaksErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/breaks/exception-breaks',
    ...options
});

export const createExceptionBreak = <ThrowOnError extends boolean = false>(options: Options<CreateExceptionBreakData, ThrowOnError>): RequestResult<CreateExceptionBreakResponses, CreateExceptionBreakErrors, ThrowOnError, 'data'> => (options.client ?? client).post<CreateExceptionBreakResponses, CreateExceptionBreakErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/breaks/exception-breaks',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const deleteExceptionBreak = <ThrowOnError extends boolean = false>(options: Options<DeleteExceptionBreakData, ThrowOnError>): RequestResult<DeleteExceptionBreakResponses, DeleteExceptionBreakErrors, ThrowOnError, 'data'> => (options.client ?? client).delete<DeleteExceptionBreakResponses, DeleteExceptionBreakErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/breaks/exception-breaks/{id}',
    ...options
});

export const events = <ThrowOnError extends boolean = false>(options?: Options<EventsData, ThrowOnError>): RequestResult<EventsResponses, EventsErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<EventsResponses, EventsErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/admin/special-events',
    ...options
});

export const createEvent = <ThrowOnError extends boolean = false>(options: Options<CreateEventData, ThrowOnError>): RequestResult<CreateEventResponses, CreateEventErrors, ThrowOnError, 'data'> => (options.client ?? client).post<CreateEventResponses, CreateEventErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/admin/special-events',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const deleteEvent = <ThrowOnError extends boolean = false>(options: Options<DeleteEventData, ThrowOnError>): RequestResult<DeleteEventResponses, DeleteEventErrors, ThrowOnError, 'data'> => (options.client ?? client).delete<DeleteEventResponses, DeleteEventErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/admin/special-events/{id}',
    ...options
});

export const updateEvent = <ThrowOnError extends boolean = false>(options: Options<UpdateEventData, ThrowOnError>): RequestResult<UpdateEventResponses, UpdateEventErrors, ThrowOnError, 'data'> => (options.client ?? client).put<UpdateEventResponses, UpdateEventErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/admin/special-events/{id}',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const fallbackTracks = <ThrowOnError extends boolean = false>(options?: Options<FallbackTracksData, ThrowOnError>): RequestResult<FallbackTracksResponses, FallbackTracksErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<FallbackTracksResponses, FallbackTracksErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/admin/default-songs',
    ...options
});

export const addFallbackTrack = <ThrowOnError extends boolean = false>(options: Options<AddFallbackTrackData, ThrowOnError>): RequestResult<AddFallbackTrackResponses, AddFallbackTrackErrors, ThrowOnError, 'data'> => (options.client ?? client).post<AddFallbackTrackResponses, AddFallbackTrackErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/admin/default-songs',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const removeFallbackTrack = <ThrowOnError extends boolean = false>(options: Options<RemoveFallbackTrackData, ThrowOnError>): RequestResult<RemoveFallbackTrackResponses, RemoveFallbackTrackErrors, ThrowOnError, 'data'> => (options.client ?? client).delete<RemoveFallbackTrackResponses, RemoveFallbackTrackErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/admin/default-songs/{id}',
    ...options
});

export const adminTracks = <ThrowOnError extends boolean = false>(options?: Options<AdminTracksData, ThrowOnError>): RequestResult<AdminTracksResponses, AdminTracksErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<AdminTracksResponses, AdminTracksErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/admin/tracks',
    ...options
});

export const createTrack = <ThrowOnError extends boolean = false>(options: Options<CreateTrackData, ThrowOnError>): RequestResult<CreateTrackResponses, CreateTrackErrors, ThrowOnError, 'data'> => (options.client ?? client).post<CreateTrackResponses, CreateTrackErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/admin/tracks',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const deleteTrack = <ThrowOnError extends boolean = false>(options: Options<DeleteTrackData, ThrowOnError>): RequestResult<DeleteTrackResponses, DeleteTrackErrors, ThrowOnError, 'data'> => (options.client ?? client).delete<DeleteTrackResponses, DeleteTrackErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/admin/tracks/{id}',
    ...options
});

export const adminTrack = <ThrowOnError extends boolean = false>(options: Options<AdminTrackData, ThrowOnError>): RequestResult<AdminTrackResponses, AdminTrackErrors, ThrowOnError, 'data'> => (options.client ?? client).get<AdminTrackResponses, AdminTrackErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/admin/tracks/{id}',
    ...options
});

export const updateTrack = <ThrowOnError extends boolean = false>(options: Options<UpdateTrackData, ThrowOnError>): RequestResult<UpdateTrackResponses, UpdateTrackErrors, ThrowOnError, 'data'> => (options.client ?? client).put<UpdateTrackResponses, UpdateTrackErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/admin/tracks/{id}',
    ...options,
    headers: {
        'Content-Type': 'application/json',
        ...options.headers
    }
});

export const restoreTrack = <ThrowOnError extends boolean = false>(options: Options<RestoreTrackData, ThrowOnError>): RequestResult<RestoreTrackResponses, RestoreTrackErrors, ThrowOnError, 'data'> => (options.client ?? client).post<RestoreTrackResponses, RestoreTrackErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/admin/tracks/{id}/restore',
    ...options
});

export const spotifyStatus = <ThrowOnError extends boolean = false>(options?: Options<SpotifyStatusData, ThrowOnError>): RequestResult<SpotifyStatusResponses, SpotifyStatusErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<SpotifyStatusResponses, SpotifyStatusErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/spotify-playback/status',
    ...options
});

export const spotifyConnect = <ThrowOnError extends boolean = false>(options?: Options<SpotifyConnectData, ThrowOnError>): RequestResult<unknown, SpotifyConnectErrors, ThrowOnError, 'data'> => (options?.client ?? client).get<unknown, SpotifyConnectErrors, ThrowOnError, 'data'>({
    responseStyle: 'data',
    url: '/api/spotify-playback/connect',
    ...options
});
