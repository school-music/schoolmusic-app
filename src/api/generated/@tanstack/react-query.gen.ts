import { type DefaultError, queryOptions, type UseMutationOptions } from '@tanstack/react-query';

import { client } from '../client.gen';
import { accountProfile, addFallbackTrack, addFavorite, adminTrack, adminTracks, approve, archive, artistBlacklist, artistsRanking, attachEmail, authCapabilities, ban, bans, blacklistArtist, blacklistSong, breaks, calendar, confirmPasswordRecovery, createEvent, createExceptionBreak, createExceptionDay, createTemplate, createTrack, dashboard, deleteAccount, deleteEvent, deleteExceptionBreak, deleteExceptionDay, deleteTemplate, deleteTrack, deny, events, exceptionBreaks, exceptionDays, fallbackTracks, favorites, greenlist, greenlistSong, liftBan, login, logoutSession, mutePlayer, type Options, pausePlayer, pending, playbackHistory, playerStatus, playFile, propose, queueForBreak, refreshSession, register, removeBlacklistedArtist, removeBlacklistedSong, removeFallbackTrack, removeFavorite, removeGreenlistedSong, reorderQueue, requestPasswordRecovery, restoreTrack, resumePlayer, setVolume, skipTrack, songBlacklist, songsRanking, spotifyConnect, spotifySearch, spotifyStatus, stopPlayer, systemStatus, templates, track, tracks, undoVote, updateAccountProfile, updateBaseBreaks, updateEvent, updateRole, updateTemplate, updateTrack, updateWeekday, updateWeeklyBreak, uploadAndPlay, users, verifyEmail, vote, votingTarget, weekly, weeklyBreaks } from '../sdk.gen';
import type { AccountProfileData, AccountProfileError, AccountProfileResponse, AddFallbackTrackData, AddFallbackTrackError, AddFallbackTrackResponse, AddFavoriteData, AddFavoriteError, AddFavoriteResponse, AdminTrackData, AdminTrackError, AdminTrackResponse, AdminTracksData, AdminTracksError, AdminTracksResponse, ApproveData, ApproveError, ApproveResponse, ArchiveData, ArchiveError, ArchiveResponse, ArtistBlacklistData, ArtistBlacklistError, ArtistBlacklistResponse, ArtistsRankingData, ArtistsRankingResponse, AttachEmailData, AttachEmailError, AttachEmailResponse, AuthCapabilitiesData, AuthCapabilitiesResponse, BanData, BanError, BanResponse, BansData, BansError, BansResponse, BlacklistArtistData, BlacklistArtistError, BlacklistArtistResponse, BlacklistSongData, BlacklistSongError, BlacklistSongResponse, BreaksData, BreaksResponse, CalendarData, CalendarError, CalendarResponse, ConfirmPasswordRecoveryData, ConfirmPasswordRecoveryError, ConfirmPasswordRecoveryResponse, CreateEventData, CreateEventError, CreateEventResponse, CreateExceptionBreakData, CreateExceptionBreakError, CreateExceptionBreakResponse, CreateExceptionDayData, CreateExceptionDayError, CreateExceptionDayResponse, CreateTemplateData, CreateTemplateError, CreateTemplateResponse, CreateTrackData, CreateTrackError, CreateTrackResponse, DashboardData, DashboardError, DashboardResponse, DeleteAccountData, DeleteAccountError, DeleteAccountResponse, DeleteEventData, DeleteEventError, DeleteEventResponse, DeleteExceptionBreakData, DeleteExceptionBreakError, DeleteExceptionBreakResponse, DeleteExceptionDayData, DeleteExceptionDayError, DeleteExceptionDayResponse, DeleteTemplateData, DeleteTemplateError, DeleteTemplateResponse, DeleteTrackData, DeleteTrackError, DeleteTrackResponse, DenyData, DenyError, DenyResponse, EventsData, EventsError, EventsResponse, ExceptionBreaksData, ExceptionBreaksError, ExceptionBreaksResponse, ExceptionDaysData, ExceptionDaysError, ExceptionDaysResponse, FallbackTracksData, FallbackTracksError, FallbackTracksResponse, FavoritesData, FavoritesError, FavoritesResponse, GreenlistData, GreenlistError, GreenlistResponse, GreenlistSongData, GreenlistSongError, GreenlistSongResponse, LiftBanData, LiftBanError, LiftBanResponse, LoginData, LoginError, LoginResponse, LogoutSessionData, LogoutSessionError, LogoutSessionResponse, MutePlayerData, MutePlayerError, MutePlayerResponse, PausePlayerData, PausePlayerError, PausePlayerResponse, PendingData, PendingError, PendingResponse, PlaybackHistoryData, PlaybackHistoryResponse, PlayerStatusData, PlayerStatusError, PlayerStatusResponse, PlayFileData, PlayFileError, PlayFileResponse, ProposeData, ProposeError, ProposeResponse, QueueForBreakData, QueueForBreakError, QueueForBreakResponse, RefreshSessionData, RefreshSessionError, RefreshSessionResponse, RegisterData, RegisterError, RegisterResponse, RemoveBlacklistedArtistData, RemoveBlacklistedArtistError, RemoveBlacklistedArtistResponse, RemoveBlacklistedSongData, RemoveBlacklistedSongError, RemoveBlacklistedSongResponse, RemoveFallbackTrackData, RemoveFallbackTrackError, RemoveFallbackTrackResponse, RemoveFavoriteData, RemoveFavoriteError, RemoveFavoriteResponse, RemoveGreenlistedSongData, RemoveGreenlistedSongError, RemoveGreenlistedSongResponse, ReorderQueueData, ReorderQueueError, ReorderQueueResponse, RequestPasswordRecoveryData, RequestPasswordRecoveryError, RequestPasswordRecoveryResponse, RestoreTrackData, RestoreTrackError, RestoreTrackResponse, ResumePlayerData, ResumePlayerError, ResumePlayerResponse, SetVolumeData, SetVolumeError, SetVolumeResponse, SkipTrackData, SkipTrackError, SkipTrackResponse, SongBlacklistData, SongBlacklistError, SongBlacklistResponse, SongsRankingData, SongsRankingResponse, SpotifyConnectData, SpotifyConnectError, SpotifySearchData, SpotifySearchError, SpotifySearchResponse, SpotifyStatusData, SpotifyStatusError, SpotifyStatusResponse, StopPlayerData, StopPlayerError, StopPlayerResponse, SystemStatusData, SystemStatusResponse, TemplatesData, TemplatesError, TemplatesResponse, TrackData, TrackError, TrackResponse, TracksData, TracksResponse, UndoVoteData, UndoVoteError, UndoVoteResponse, UpdateAccountProfileData, UpdateAccountProfileError, UpdateAccountProfileResponse, UpdateBaseBreaksData, UpdateBaseBreaksError, UpdateBaseBreaksResponse, UpdateEventData, UpdateEventError, UpdateEventResponse, UpdateRoleData, UpdateRoleError, UpdateRoleResponse, UpdateTemplateData, UpdateTemplateError, UpdateTemplateResponse, UpdateTrackData, UpdateTrackError, UpdateTrackResponse, UpdateWeekdayData, UpdateWeekdayError, UpdateWeekdayResponse, UpdateWeeklyBreakData, UpdateWeeklyBreakError, UpdateWeeklyBreakResponse, UploadAndPlayData, UploadAndPlayError, UploadAndPlayResponse, UsersData, UsersError, UsersResponse, VerifyEmailData, VerifyEmailError, VerifyEmailResponse, VoteData, VoteError, VoteResponse, VotingTargetData, VotingTargetError, VotingTargetResponse, WeeklyBreaksData, WeeklyBreaksError, WeeklyBreaksResponse, WeeklyData, WeeklyResponse } from '../types.gen';

export const loginMutation = (options?: Partial<Options<LoginData>>): UseMutationOptions<LoginResponse, LoginError, Options<LoginData>> => {
    const mutationOptions: UseMutationOptions<LoginResponse, LoginError, Options<LoginData>> = {
        mutationFn: async (fnOptions) => await login({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const refreshSessionMutation = (options?: Partial<Options<RefreshSessionData>>): UseMutationOptions<RefreshSessionResponse, RefreshSessionError, Options<RefreshSessionData>> => {
    const mutationOptions: UseMutationOptions<RefreshSessionResponse, RefreshSessionError, Options<RefreshSessionData>> = {
        mutationFn: async (fnOptions) => await refreshSession({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const logoutSessionMutation = (options?: Partial<Options<LogoutSessionData>>): UseMutationOptions<LogoutSessionResponse, LogoutSessionError, Options<LogoutSessionData>> => {
    const mutationOptions: UseMutationOptions<LogoutSessionResponse, LogoutSessionError, Options<LogoutSessionData>> = {
        mutationFn: async (fnOptions) => await logoutSession({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export type QueryKey<TOptions extends Options> = [
    Pick<TOptions, 'baseUrl' | 'body' | 'headers' | 'path' | 'query'> & {
        _id: string;
        _infinite?: boolean;
        tags?: ReadonlyArray<string>;
    }
];

const createQueryKey = <TOptions extends Options>(id: string, options?: TOptions, infinite?: boolean, tags?: ReadonlyArray<string>): [
    QueryKey<TOptions>[0]
] => {
    const params: QueryKey<TOptions>[0] = { _id: id, baseUrl: options?.baseUrl || (options?.client ?? client).getConfig().baseUrl } as QueryKey<TOptions>[0];
    if (infinite) {
        params._infinite = infinite;
    }
    if (tags) {
        params.tags = tags;
    }
    if (options?.body) {
        params.body = options.body;
    }
    if (options?.headers) {
        params.headers = options.headers;
    }
    if (options?.path) {
        params.path = options.path;
    }
    if (options?.query) {
        params.query = options.query;
    }
    return [params];
};

export const authCapabilitiesQueryKey = (options?: Options<AuthCapabilitiesData>) => createQueryKey('authCapabilities', options);

export const authCapabilitiesOptions = (options?: Options<AuthCapabilitiesData>) => queryOptions<AuthCapabilitiesResponse, DefaultError, AuthCapabilitiesResponse, ReturnType<typeof authCapabilitiesQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await authCapabilities({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: authCapabilitiesQueryKey(options)
});

export const accountProfileQueryKey = (options?: Options<AccountProfileData>) => createQueryKey('accountProfile', options);

export const accountProfileOptions = (options?: Options<AccountProfileData>) => queryOptions<AccountProfileResponse, AccountProfileError, AccountProfileResponse, ReturnType<typeof accountProfileQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await accountProfile({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: accountProfileQueryKey(options)
});

export const updateAccountProfileMutation = (options?: Partial<Options<UpdateAccountProfileData>>): UseMutationOptions<UpdateAccountProfileResponse, UpdateAccountProfileError, Options<UpdateAccountProfileData>> => {
    const mutationOptions: UseMutationOptions<UpdateAccountProfileResponse, UpdateAccountProfileError, Options<UpdateAccountProfileData>> = {
        mutationFn: async (fnOptions) => await updateAccountProfile({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const attachEmailMutation = (options?: Partial<Options<AttachEmailData>>): UseMutationOptions<AttachEmailResponse, AttachEmailError, Options<AttachEmailData>> => {
    const mutationOptions: UseMutationOptions<AttachEmailResponse, AttachEmailError, Options<AttachEmailData>> = {
        mutationFn: async (fnOptions) => await attachEmail({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const requestPasswordRecoveryMutation = (options?: Partial<Options<RequestPasswordRecoveryData>>): UseMutationOptions<RequestPasswordRecoveryResponse, RequestPasswordRecoveryError, Options<RequestPasswordRecoveryData>> => {
    const mutationOptions: UseMutationOptions<RequestPasswordRecoveryResponse, RequestPasswordRecoveryError, Options<RequestPasswordRecoveryData>> = {
        mutationFn: async (fnOptions) => await requestPasswordRecovery({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const confirmPasswordRecoveryMutation = (options?: Partial<Options<ConfirmPasswordRecoveryData>>): UseMutationOptions<ConfirmPasswordRecoveryResponse, ConfirmPasswordRecoveryError, Options<ConfirmPasswordRecoveryData>> => {
    const mutationOptions: UseMutationOptions<ConfirmPasswordRecoveryResponse, ConfirmPasswordRecoveryError, Options<ConfirmPasswordRecoveryData>> = {
        mutationFn: async (fnOptions) => await confirmPasswordRecovery({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const verifyEmailMutation = (options?: Partial<Options<VerifyEmailData>>): UseMutationOptions<VerifyEmailResponse, VerifyEmailError, Options<VerifyEmailData>> => {
    const mutationOptions: UseMutationOptions<VerifyEmailResponse, VerifyEmailError, Options<VerifyEmailData>> = {
        mutationFn: async (fnOptions) => await verifyEmail({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const registerMutation = (options?: Partial<Options<RegisterData>>): UseMutationOptions<RegisterResponse, RegisterError, Options<RegisterData>> => {
    const mutationOptions: UseMutationOptions<RegisterResponse, RegisterError, Options<RegisterData>> = {
        mutationFn: async (fnOptions) => await register({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const deleteAccountMutation = (options?: Partial<Options<DeleteAccountData>>): UseMutationOptions<DeleteAccountResponse, DeleteAccountError, Options<DeleteAccountData>> => {
    const mutationOptions: UseMutationOptions<DeleteAccountResponse, DeleteAccountError, Options<DeleteAccountData>> = {
        mutationFn: async (fnOptions) => await deleteAccount({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const systemStatusQueryKey = (options?: Options<SystemStatusData>) => createQueryKey('systemStatus', options);

export const systemStatusOptions = (options?: Options<SystemStatusData>) => queryOptions<SystemStatusResponse, DefaultError, SystemStatusResponse, ReturnType<typeof systemStatusQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await systemStatus({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: systemStatusQueryKey(options)
});

export const tracksQueryKey = (options?: Options<TracksData>) => createQueryKey('tracks', options);

export const tracksOptions = (options?: Options<TracksData>) => queryOptions<TracksResponse, DefaultError, TracksResponse, ReturnType<typeof tracksQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await tracks({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: tracksQueryKey(options)
});

export const spotifySearchQueryKey = (options?: Options<SpotifySearchData>) => createQueryKey('spotifySearch', options);

export const spotifySearchOptions = (options?: Options<SpotifySearchData>) => queryOptions<SpotifySearchResponse, SpotifySearchError, SpotifySearchResponse, ReturnType<typeof spotifySearchQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await spotifySearch({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: spotifySearchQueryKey(options)
});

export const trackQueryKey = (options: Options<TrackData>) => createQueryKey('track', options);

export const trackOptions = (options: Options<TrackData>) => queryOptions<TrackResponse, TrackError, TrackResponse, ReturnType<typeof trackQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await track({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: trackQueryKey(options)
});

export const favoritesQueryKey = (options?: Options<FavoritesData>) => createQueryKey('favorites', options);

export const favoritesOptions = (options?: Options<FavoritesData>) => queryOptions<FavoritesResponse, FavoritesError, FavoritesResponse, ReturnType<typeof favoritesQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await favorites({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: favoritesQueryKey(options)
});

export const addFavoriteMutation = (options?: Partial<Options<AddFavoriteData>>): UseMutationOptions<AddFavoriteResponse, AddFavoriteError, Options<AddFavoriteData>> => {
    const mutationOptions: UseMutationOptions<AddFavoriteResponse, AddFavoriteError, Options<AddFavoriteData>> = {
        mutationFn: async (fnOptions) => await addFavorite({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const removeFavoriteMutation = (options?: Partial<Options<RemoveFavoriteData>>): UseMutationOptions<RemoveFavoriteResponse, RemoveFavoriteError, Options<RemoveFavoriteData>> => {
    const mutationOptions: UseMutationOptions<RemoveFavoriteResponse, RemoveFavoriteError, Options<RemoveFavoriteData>> = {
        mutationFn: async (fnOptions) => await removeFavorite({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const queueForBreakQueryKey = (options: Options<QueueForBreakData>) => createQueryKey('queueForBreak', options);

export const queueForBreakOptions = (options: Options<QueueForBreakData>) => queryOptions<QueueForBreakResponse, QueueForBreakError, QueueForBreakResponse, ReturnType<typeof queueForBreakQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await queueForBreak({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: queueForBreakQueryKey(options)
});

export const votingTargetQueryKey = (options?: Options<VotingTargetData>) => createQueryKey('votingTarget', options);

export const votingTargetOptions = (options?: Options<VotingTargetData>) => queryOptions<VotingTargetResponse, VotingTargetError, VotingTargetResponse, ReturnType<typeof votingTargetQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await votingTarget({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: votingTargetQueryKey(options)
});

export const proposeMutation = (options?: Partial<Options<ProposeData>>): UseMutationOptions<ProposeResponse, ProposeError, Options<ProposeData>> => {
    const mutationOptions: UseMutationOptions<ProposeResponse, ProposeError, Options<ProposeData>> = {
        mutationFn: async (fnOptions) => await propose({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const voteMutation = (options?: Partial<Options<VoteData>>): UseMutationOptions<VoteResponse, VoteError, Options<VoteData>> => {
    const mutationOptions: UseMutationOptions<VoteResponse, VoteError, Options<VoteData>> = {
        mutationFn: async (fnOptions) => await vote({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const undoVoteMutation = (options?: Partial<Options<UndoVoteData>>): UseMutationOptions<UndoVoteResponse, UndoVoteError, Options<UndoVoteData>> => {
    const mutationOptions: UseMutationOptions<UndoVoteResponse, UndoVoteError, Options<UndoVoteData>> = {
        mutationFn: async (fnOptions) => await undoVote({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const archiveMutation = (options?: Partial<Options<ArchiveData>>): UseMutationOptions<ArchiveResponse, ArchiveError, Options<ArchiveData>> => {
    const mutationOptions: UseMutationOptions<ArchiveResponse, ArchiveError, Options<ArchiveData>> = {
        mutationFn: async (fnOptions) => await archive({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const reorderQueueMutation = (options?: Partial<Options<ReorderQueueData>>): UseMutationOptions<ReorderQueueResponse, ReorderQueueError, Options<ReorderQueueData>> => {
    const mutationOptions: UseMutationOptions<ReorderQueueResponse, ReorderQueueError, Options<ReorderQueueData>> = {
        mutationFn: async (fnOptions) => await reorderQueue({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const breaksQueryKey = (options?: Options<BreaksData>) => createQueryKey('breaks', options);

export const breaksOptions = (options?: Options<BreaksData>) => queryOptions<BreaksResponse, DefaultError, BreaksResponse, ReturnType<typeof breaksQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await breaks({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: breaksQueryKey(options)
});

export const calendarQueryKey = (options?: Options<CalendarData>) => createQueryKey('calendar', options);

export const calendarOptions = (options?: Options<CalendarData>) => queryOptions<CalendarResponse, CalendarError, CalendarResponse, ReturnType<typeof calendarQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await calendar({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: calendarQueryKey(options)
});

export const songsRankingQueryKey = (options?: Options<SongsRankingData>) => createQueryKey('songsRanking', options);

export const songsRankingOptions = (options?: Options<SongsRankingData>) => queryOptions<SongsRankingResponse, DefaultError, SongsRankingResponse, ReturnType<typeof songsRankingQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await songsRanking({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: songsRankingQueryKey(options)
});

export const artistsRankingQueryKey = (options?: Options<ArtistsRankingData>) => createQueryKey('artistsRanking', options);

export const artistsRankingOptions = (options?: Options<ArtistsRankingData>) => queryOptions<ArtistsRankingResponse, DefaultError, ArtistsRankingResponse, ReturnType<typeof artistsRankingQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await artistsRanking({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: artistsRankingQueryKey(options)
});

export const playbackHistoryQueryKey = (options?: Options<PlaybackHistoryData>) => createQueryKey('playbackHistory', options);

export const playbackHistoryOptions = (options?: Options<PlaybackHistoryData>) => queryOptions<PlaybackHistoryResponse, DefaultError, PlaybackHistoryResponse, ReturnType<typeof playbackHistoryQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await playbackHistory({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: playbackHistoryQueryKey(options)
});

export const pendingQueryKey = (options?: Options<PendingData>) => createQueryKey('pending', options);

export const pendingOptions = (options?: Options<PendingData>) => queryOptions<PendingResponse, PendingError, PendingResponse, ReturnType<typeof pendingQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await pending({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: pendingQueryKey(options)
});

export const approveMutation = (options?: Partial<Options<ApproveData>>): UseMutationOptions<ApproveResponse, ApproveError, Options<ApproveData>> => {
    const mutationOptions: UseMutationOptions<ApproveResponse, ApproveError, Options<ApproveData>> = {
        mutationFn: async (fnOptions) => await approve({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const denyMutation = (options?: Partial<Options<DenyData>>): UseMutationOptions<DenyResponse, DenyError, Options<DenyData>> => {
    const mutationOptions: UseMutationOptions<DenyResponse, DenyError, Options<DenyData>> = {
        mutationFn: async (fnOptions) => await deny({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const bansQueryKey = (options?: Options<BansData>) => createQueryKey('bans', options);

export const bansOptions = (options?: Options<BansData>) => queryOptions<BansResponse, BansError, BansResponse, ReturnType<typeof bansQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await bans({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: bansQueryKey(options)
});

export const banMutation = (options?: Partial<Options<BanData>>): UseMutationOptions<BanResponse, BanError, Options<BanData>> => {
    const mutationOptions: UseMutationOptions<BanResponse, BanError, Options<BanData>> = {
        mutationFn: async (fnOptions) => await ban({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const liftBanMutation = (options?: Partial<Options<LiftBanData>>): UseMutationOptions<LiftBanResponse, LiftBanError, Options<LiftBanData>> => {
    const mutationOptions: UseMutationOptions<LiftBanResponse, LiftBanError, Options<LiftBanData>> = {
        mutationFn: async (fnOptions) => await liftBan({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const songBlacklistQueryKey = (options?: Options<SongBlacklistData>) => createQueryKey('songBlacklist', options);

export const songBlacklistOptions = (options?: Options<SongBlacklistData>) => queryOptions<SongBlacklistResponse, SongBlacklistError, SongBlacklistResponse, ReturnType<typeof songBlacklistQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await songBlacklist({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: songBlacklistQueryKey(options)
});

export const blacklistSongMutation = (options?: Partial<Options<BlacklistSongData>>): UseMutationOptions<BlacklistSongResponse, BlacklistSongError, Options<BlacklistSongData>> => {
    const mutationOptions: UseMutationOptions<BlacklistSongResponse, BlacklistSongError, Options<BlacklistSongData>> = {
        mutationFn: async (fnOptions) => await blacklistSong({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const removeBlacklistedSongMutation = (options?: Partial<Options<RemoveBlacklistedSongData>>): UseMutationOptions<RemoveBlacklistedSongResponse, RemoveBlacklistedSongError, Options<RemoveBlacklistedSongData>> => {
    const mutationOptions: UseMutationOptions<RemoveBlacklistedSongResponse, RemoveBlacklistedSongError, Options<RemoveBlacklistedSongData>> = {
        mutationFn: async (fnOptions) => await removeBlacklistedSong({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const artistBlacklistQueryKey = (options?: Options<ArtistBlacklistData>) => createQueryKey('artistBlacklist', options);

export const artistBlacklistOptions = (options?: Options<ArtistBlacklistData>) => queryOptions<ArtistBlacklistResponse, ArtistBlacklistError, ArtistBlacklistResponse, ReturnType<typeof artistBlacklistQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await artistBlacklist({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: artistBlacklistQueryKey(options)
});

export const removeBlacklistedArtistMutation = (options?: Partial<Options<RemoveBlacklistedArtistData>>): UseMutationOptions<RemoveBlacklistedArtistResponse, RemoveBlacklistedArtistError, Options<RemoveBlacklistedArtistData>> => {
    const mutationOptions: UseMutationOptions<RemoveBlacklistedArtistResponse, RemoveBlacklistedArtistError, Options<RemoveBlacklistedArtistData>> = {
        mutationFn: async (fnOptions) => await removeBlacklistedArtist({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const blacklistArtistMutation = (options?: Partial<Options<BlacklistArtistData>>): UseMutationOptions<BlacklistArtistResponse, BlacklistArtistError, Options<BlacklistArtistData>> => {
    const mutationOptions: UseMutationOptions<BlacklistArtistResponse, BlacklistArtistError, Options<BlacklistArtistData>> = {
        mutationFn: async (fnOptions) => await blacklistArtist({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const greenlistQueryKey = (options?: Options<GreenlistData>) => createQueryKey('greenlist', options);

export const greenlistOptions = (options?: Options<GreenlistData>) => queryOptions<GreenlistResponse, GreenlistError, GreenlistResponse, ReturnType<typeof greenlistQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await greenlist({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: greenlistQueryKey(options)
});

export const greenlistSongMutation = (options?: Partial<Options<GreenlistSongData>>): UseMutationOptions<GreenlistSongResponse, GreenlistSongError, Options<GreenlistSongData>> => {
    const mutationOptions: UseMutationOptions<GreenlistSongResponse, GreenlistSongError, Options<GreenlistSongData>> = {
        mutationFn: async (fnOptions) => await greenlistSong({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const removeGreenlistedSongMutation = (options?: Partial<Options<RemoveGreenlistedSongData>>): UseMutationOptions<RemoveGreenlistedSongResponse, RemoveGreenlistedSongError, Options<RemoveGreenlistedSongData>> => {
    const mutationOptions: UseMutationOptions<RemoveGreenlistedSongResponse, RemoveGreenlistedSongError, Options<RemoveGreenlistedSongData>> = {
        mutationFn: async (fnOptions) => await removeGreenlistedSong({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const playerStatusQueryKey = (options?: Options<PlayerStatusData>) => createQueryKey('playerStatus', options);

export const playerStatusOptions = (options?: Options<PlayerStatusData>) => queryOptions<PlayerStatusResponse, PlayerStatusError, PlayerStatusResponse, ReturnType<typeof playerStatusQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await playerStatus({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: playerStatusQueryKey(options)
});

export const setVolumeMutation = (options?: Partial<Options<SetVolumeData>>): UseMutationOptions<SetVolumeResponse, SetVolumeError, Options<SetVolumeData>> => {
    const mutationOptions: UseMutationOptions<SetVolumeResponse, SetVolumeError, Options<SetVolumeData>> = {
        mutationFn: async (fnOptions) => await setVolume({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const pausePlayerMutation = (options?: Partial<Options<PausePlayerData>>): UseMutationOptions<PausePlayerResponse, PausePlayerError, Options<PausePlayerData>> => {
    const mutationOptions: UseMutationOptions<PausePlayerResponse, PausePlayerError, Options<PausePlayerData>> = {
        mutationFn: async (fnOptions) => await pausePlayer({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const resumePlayerMutation = (options?: Partial<Options<ResumePlayerData>>): UseMutationOptions<ResumePlayerResponse, ResumePlayerError, Options<ResumePlayerData>> => {
    const mutationOptions: UseMutationOptions<ResumePlayerResponse, ResumePlayerError, Options<ResumePlayerData>> = {
        mutationFn: async (fnOptions) => await resumePlayer({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const stopPlayerMutation = (options?: Partial<Options<StopPlayerData>>): UseMutationOptions<StopPlayerResponse, StopPlayerError, Options<StopPlayerData>> => {
    const mutationOptions: UseMutationOptions<StopPlayerResponse, StopPlayerError, Options<StopPlayerData>> = {
        mutationFn: async (fnOptions) => await stopPlayer({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const mutePlayerMutation = (options?: Partial<Options<MutePlayerData>>): UseMutationOptions<MutePlayerResponse, MutePlayerError, Options<MutePlayerData>> => {
    const mutationOptions: UseMutationOptions<MutePlayerResponse, MutePlayerError, Options<MutePlayerData>> = {
        mutationFn: async (fnOptions) => await mutePlayer({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const skipTrackMutation = (options?: Partial<Options<SkipTrackData>>): UseMutationOptions<SkipTrackResponse, SkipTrackError, Options<SkipTrackData>> => {
    const mutationOptions: UseMutationOptions<SkipTrackResponse, SkipTrackError, Options<SkipTrackData>> = {
        mutationFn: async (fnOptions) => await skipTrack({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const playFileMutation = (options?: Partial<Options<PlayFileData>>): UseMutationOptions<PlayFileResponse, PlayFileError, Options<PlayFileData>> => {
    const mutationOptions: UseMutationOptions<PlayFileResponse, PlayFileError, Options<PlayFileData>> = {
        mutationFn: async (fnOptions) => await playFile({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const uploadAndPlayMutation = (options?: Partial<Options<UploadAndPlayData>>): UseMutationOptions<UploadAndPlayResponse, UploadAndPlayError, Options<UploadAndPlayData>> => {
    const mutationOptions: UseMutationOptions<UploadAndPlayResponse, UploadAndPlayError, Options<UploadAndPlayData>> = {
        mutationFn: async (fnOptions) => await uploadAndPlay({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const dashboardQueryKey = (options?: Options<DashboardData>) => createQueryKey('dashboard', options);

export const dashboardOptions = (options?: Options<DashboardData>) => queryOptions<DashboardResponse, DashboardError, DashboardResponse, ReturnType<typeof dashboardQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await dashboard({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: dashboardQueryKey(options)
});

export const usersQueryKey = (options?: Options<UsersData>) => createQueryKey('users', options);

export const usersOptions = (options?: Options<UsersData>) => queryOptions<UsersResponse, UsersError, UsersResponse, ReturnType<typeof usersQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await users({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: usersQueryKey(options)
});

export const updateRoleMutation = (options?: Partial<Options<UpdateRoleData>>): UseMutationOptions<UpdateRoleResponse, UpdateRoleError, Options<UpdateRoleData>> => {
    const mutationOptions: UseMutationOptions<UpdateRoleResponse, UpdateRoleError, Options<UpdateRoleData>> = {
        mutationFn: async (fnOptions) => await updateRole({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const weeklyQueryKey = (options?: Options<WeeklyData>) => createQueryKey('weekly', options);

export const weeklyOptions = (options?: Options<WeeklyData>) => queryOptions<WeeklyResponse, DefaultError, WeeklyResponse, ReturnType<typeof weeklyQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await weekly({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: weeklyQueryKey(options)
});

export const updateWeekdayMutation = (options?: Partial<Options<UpdateWeekdayData>>): UseMutationOptions<UpdateWeekdayResponse, UpdateWeekdayError, Options<UpdateWeekdayData>> => {
    const mutationOptions: UseMutationOptions<UpdateWeekdayResponse, UpdateWeekdayError, Options<UpdateWeekdayData>> = {
        mutationFn: async (fnOptions) => await updateWeekday({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const weeklyBreaksQueryKey = (options: Options<WeeklyBreaksData>) => createQueryKey('weeklyBreaks', options);

export const weeklyBreaksOptions = (options: Options<WeeklyBreaksData>) => queryOptions<WeeklyBreaksResponse, WeeklyBreaksError, WeeklyBreaksResponse, ReturnType<typeof weeklyBreaksQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await weeklyBreaks({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: weeklyBreaksQueryKey(options)
});

export const updateWeeklyBreakMutation = (options?: Partial<Options<UpdateWeeklyBreakData>>): UseMutationOptions<UpdateWeeklyBreakResponse, UpdateWeeklyBreakError, Options<UpdateWeeklyBreakData>> => {
    const mutationOptions: UseMutationOptions<UpdateWeeklyBreakResponse, UpdateWeeklyBreakError, Options<UpdateWeeklyBreakData>> = {
        mutationFn: async (fnOptions) => await updateWeeklyBreak({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const templatesQueryKey = (options?: Options<TemplatesData>) => createQueryKey('templates', options);

export const templatesOptions = (options?: Options<TemplatesData>) => queryOptions<TemplatesResponse, TemplatesError, TemplatesResponse, ReturnType<typeof templatesQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await templates({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: templatesQueryKey(options)
});

export const createTemplateMutation = (options?: Partial<Options<CreateTemplateData>>): UseMutationOptions<CreateTemplateResponse, CreateTemplateError, Options<CreateTemplateData>> => {
    const mutationOptions: UseMutationOptions<CreateTemplateResponse, CreateTemplateError, Options<CreateTemplateData>> = {
        mutationFn: async (fnOptions) => await createTemplate({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const deleteTemplateMutation = (options?: Partial<Options<DeleteTemplateData>>): UseMutationOptions<DeleteTemplateResponse, DeleteTemplateError, Options<DeleteTemplateData>> => {
    const mutationOptions: UseMutationOptions<DeleteTemplateResponse, DeleteTemplateError, Options<DeleteTemplateData>> = {
        mutationFn: async (fnOptions) => await deleteTemplate({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const updateTemplateMutation = (options?: Partial<Options<UpdateTemplateData>>): UseMutationOptions<UpdateTemplateResponse, UpdateTemplateError, Options<UpdateTemplateData>> => {
    const mutationOptions: UseMutationOptions<UpdateTemplateResponse, UpdateTemplateError, Options<UpdateTemplateData>> = {
        mutationFn: async (fnOptions) => await updateTemplate({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const updateBaseBreaksMutation = (options?: Partial<Options<UpdateBaseBreaksData>>): UseMutationOptions<UpdateBaseBreaksResponse, UpdateBaseBreaksError, Options<UpdateBaseBreaksData>> => {
    const mutationOptions: UseMutationOptions<UpdateBaseBreaksResponse, UpdateBaseBreaksError, Options<UpdateBaseBreaksData>> = {
        mutationFn: async (fnOptions) => await updateBaseBreaks({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const exceptionDaysQueryKey = (options?: Options<ExceptionDaysData>) => createQueryKey('exceptionDays', options);

export const exceptionDaysOptions = (options?: Options<ExceptionDaysData>) => queryOptions<ExceptionDaysResponse, ExceptionDaysError, ExceptionDaysResponse, ReturnType<typeof exceptionDaysQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await exceptionDays({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: exceptionDaysQueryKey(options)
});

export const createExceptionDayMutation = (options?: Partial<Options<CreateExceptionDayData>>): UseMutationOptions<CreateExceptionDayResponse, CreateExceptionDayError, Options<CreateExceptionDayData>> => {
    const mutationOptions: UseMutationOptions<CreateExceptionDayResponse, CreateExceptionDayError, Options<CreateExceptionDayData>> = {
        mutationFn: async (fnOptions) => await createExceptionDay({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const deleteExceptionDayMutation = (options?: Partial<Options<DeleteExceptionDayData>>): UseMutationOptions<DeleteExceptionDayResponse, DeleteExceptionDayError, Options<DeleteExceptionDayData>> => {
    const mutationOptions: UseMutationOptions<DeleteExceptionDayResponse, DeleteExceptionDayError, Options<DeleteExceptionDayData>> = {
        mutationFn: async (fnOptions) => await deleteExceptionDay({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const exceptionBreaksQueryKey = (options?: Options<ExceptionBreaksData>) => createQueryKey('exceptionBreaks', options);

export const exceptionBreaksOptions = (options?: Options<ExceptionBreaksData>) => queryOptions<ExceptionBreaksResponse, ExceptionBreaksError, ExceptionBreaksResponse, ReturnType<typeof exceptionBreaksQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await exceptionBreaks({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: exceptionBreaksQueryKey(options)
});

export const createExceptionBreakMutation = (options?: Partial<Options<CreateExceptionBreakData>>): UseMutationOptions<CreateExceptionBreakResponse, CreateExceptionBreakError, Options<CreateExceptionBreakData>> => {
    const mutationOptions: UseMutationOptions<CreateExceptionBreakResponse, CreateExceptionBreakError, Options<CreateExceptionBreakData>> = {
        mutationFn: async (fnOptions) => await createExceptionBreak({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const deleteExceptionBreakMutation = (options?: Partial<Options<DeleteExceptionBreakData>>): UseMutationOptions<DeleteExceptionBreakResponse, DeleteExceptionBreakError, Options<DeleteExceptionBreakData>> => {
    const mutationOptions: UseMutationOptions<DeleteExceptionBreakResponse, DeleteExceptionBreakError, Options<DeleteExceptionBreakData>> = {
        mutationFn: async (fnOptions) => await deleteExceptionBreak({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const eventsQueryKey = (options?: Options<EventsData>) => createQueryKey('events', options);

export const eventsOptions = (options?: Options<EventsData>) => queryOptions<EventsResponse, EventsError, EventsResponse, ReturnType<typeof eventsQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await events({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: eventsQueryKey(options)
});

export const createEventMutation = (options?: Partial<Options<CreateEventData>>): UseMutationOptions<CreateEventResponse, CreateEventError, Options<CreateEventData>> => {
    const mutationOptions: UseMutationOptions<CreateEventResponse, CreateEventError, Options<CreateEventData>> = {
        mutationFn: async (fnOptions) => await createEvent({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const deleteEventMutation = (options?: Partial<Options<DeleteEventData>>): UseMutationOptions<DeleteEventResponse, DeleteEventError, Options<DeleteEventData>> => {
    const mutationOptions: UseMutationOptions<DeleteEventResponse, DeleteEventError, Options<DeleteEventData>> = {
        mutationFn: async (fnOptions) => await deleteEvent({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const updateEventMutation = (options?: Partial<Options<UpdateEventData>>): UseMutationOptions<UpdateEventResponse, UpdateEventError, Options<UpdateEventData>> => {
    const mutationOptions: UseMutationOptions<UpdateEventResponse, UpdateEventError, Options<UpdateEventData>> = {
        mutationFn: async (fnOptions) => await updateEvent({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const fallbackTracksQueryKey = (options?: Options<FallbackTracksData>) => createQueryKey('fallbackTracks', options);

export const fallbackTracksOptions = (options?: Options<FallbackTracksData>) => queryOptions<FallbackTracksResponse, FallbackTracksError, FallbackTracksResponse, ReturnType<typeof fallbackTracksQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await fallbackTracks({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: fallbackTracksQueryKey(options)
});

export const addFallbackTrackMutation = (options?: Partial<Options<AddFallbackTrackData>>): UseMutationOptions<AddFallbackTrackResponse, AddFallbackTrackError, Options<AddFallbackTrackData>> => {
    const mutationOptions: UseMutationOptions<AddFallbackTrackResponse, AddFallbackTrackError, Options<AddFallbackTrackData>> = {
        mutationFn: async (fnOptions) => await addFallbackTrack({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const removeFallbackTrackMutation = (options?: Partial<Options<RemoveFallbackTrackData>>): UseMutationOptions<RemoveFallbackTrackResponse, RemoveFallbackTrackError, Options<RemoveFallbackTrackData>> => {
    const mutationOptions: UseMutationOptions<RemoveFallbackTrackResponse, RemoveFallbackTrackError, Options<RemoveFallbackTrackData>> = {
        mutationFn: async (fnOptions) => await removeFallbackTrack({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const adminTracksQueryKey = (options?: Options<AdminTracksData>) => createQueryKey('adminTracks', options);

export const adminTracksOptions = (options?: Options<AdminTracksData>) => queryOptions<AdminTracksResponse, AdminTracksError, AdminTracksResponse, ReturnType<typeof adminTracksQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await adminTracks({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: adminTracksQueryKey(options)
});

export const createTrackMutation = (options?: Partial<Options<CreateTrackData>>): UseMutationOptions<CreateTrackResponse, CreateTrackError, Options<CreateTrackData>> => {
    const mutationOptions: UseMutationOptions<CreateTrackResponse, CreateTrackError, Options<CreateTrackData>> = {
        mutationFn: async (fnOptions) => await createTrack({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const deleteTrackMutation = (options?: Partial<Options<DeleteTrackData>>): UseMutationOptions<DeleteTrackResponse, DeleteTrackError, Options<DeleteTrackData>> => {
    const mutationOptions: UseMutationOptions<DeleteTrackResponse, DeleteTrackError, Options<DeleteTrackData>> = {
        mutationFn: async (fnOptions) => await deleteTrack({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const adminTrackQueryKey = (options: Options<AdminTrackData>) => createQueryKey('adminTrack', options);

export const adminTrackOptions = (options: Options<AdminTrackData>) => queryOptions<AdminTrackResponse, AdminTrackError, AdminTrackResponse, ReturnType<typeof adminTrackQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await adminTrack({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: adminTrackQueryKey(options)
});

export const updateTrackMutation = (options?: Partial<Options<UpdateTrackData>>): UseMutationOptions<UpdateTrackResponse, UpdateTrackError, Options<UpdateTrackData>> => {
    const mutationOptions: UseMutationOptions<UpdateTrackResponse, UpdateTrackError, Options<UpdateTrackData>> = {
        mutationFn: async (fnOptions) => await updateTrack({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const restoreTrackMutation = (options?: Partial<Options<RestoreTrackData>>): UseMutationOptions<RestoreTrackResponse, RestoreTrackError, Options<RestoreTrackData>> => {
    const mutationOptions: UseMutationOptions<RestoreTrackResponse, RestoreTrackError, Options<RestoreTrackData>> = {
        mutationFn: async (fnOptions) => await restoreTrack({
            ...options,
            ...fnOptions,
            throwOnError: true
        })
    };
    return mutationOptions;
};

export const spotifyStatusQueryKey = (options?: Options<SpotifyStatusData>) => createQueryKey('spotifyStatus', options);

export const spotifyStatusOptions = (options?: Options<SpotifyStatusData>) => queryOptions<SpotifyStatusResponse, SpotifyStatusError, SpotifyStatusResponse, ReturnType<typeof spotifyStatusQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await spotifyStatus({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: spotifyStatusQueryKey(options)
});

export const spotifyConnectQueryKey = (options?: Options<SpotifyConnectData>) => createQueryKey('spotifyConnect', options);

export const spotifyConnectOptions = (options?: Options<SpotifyConnectData>) => queryOptions<unknown, SpotifyConnectError, unknown, ReturnType<typeof spotifyConnectQueryKey>>({
    queryFn: async ({ queryKey, signal }) => await spotifyConnect({
        ...options,
        ...queryKey[0],
        signal,
        throwOnError: true
    }),
    queryKey: spotifyConnectQueryKey(options)
});
