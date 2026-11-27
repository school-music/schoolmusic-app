export type ClientOptions = {
    baseUrl: `${string}://${string}` | (string & {});
};

export type AddDefaultSongDto = {
    songId: number | string;
};

export type AddSongToBlacklistDto = {
    songId: null | number | string;
    artistId: null | number | string;
};

export type AddSongToGreenlistDto = {
    songId: number | string;
};

export type AdminIssuedRecoveryDto = {
    userId: number | string;
    username: string;
    resetToken: string;
    resetUrl: string;
    expiresAtUtc: string;
};

export type AdminTrackItemDto = {
    id: number | string;
    title: string;
    artistId: number | string;
    artistName: string;
    cover: null | string;
    durationMs: number | string;
    genre: null | string;
    source: string;
    songUrl: null | string;
    spotifyId: null | string;
    isActive: boolean;
    createdAt: string;
    totalPlaysCount: number | string;
    currentQueueVotesCount: number | string;
};

export type AdminTracksPagedResponseDto = {
    total: number | string;
    page: number | string;
    pageSize: number | string;
    totalPages: number | string;
    items: Array<AdminTrackItemDto>;
};

export type AdminTrackStatusResponseDto = {
    message: string;
    id: number | string;
    isActive?: null | boolean;
};

export type ApproveProposalResponseDto = {
    message: string;
    queueItemId: number | string;
    songTitle: null | string;
    breakId: number | string;
};

export type ArchiveBreakResponseDto = {
    message: string;
    breakId: number | string;
    breakNumber: number | string;
    archivedTracksCount: number | string;
    totalClearedTracks: number | string;
    archivedTracks: Array<ArchivedPlayedTrackDto>;
};

export type ArchivedPlayedTrackDto = {
    songId: number | string;
    title: string;
    artist: string;
    artistName: string;
    spotifyId: null | string;
    source: string;
    votes: number | string;
};

export type AttachEmailDto = {
    email: string;
};

export type AuthCapabilitiesDto = {
    allowLocalRegistration: boolean;
    emailLoginEnabled: boolean;
    ldapEnabled: boolean;
    passwordRecoveryEnabled: boolean;
    schoolIdentityProviderUrl: null | string;
    schoolRecoveryGuidance: string;
};

export type AuthMessageResponseDto = {
    message: string;
};

export type BannedUserItemDto = {
    id: number | string;
    userId: number | string;
    username: null | string;
    reason: null | string;
    bannedAt: string;
};

export type BannedUsersListResponseDto = {
    message: string;
    bannedUsers: Array<BannedUserItemDto>;
};

export type BlacklistedArtistItemDto = {
    id: number | string;
    artistId: number | string;
    artistName: string;
    moderatorId: number | string;
    moderatorLogin: null | string;
};

export type BlacklistedArtistsPagedResponseDto = {
    total: number | string;
    page: number | string;
    pageSize: number | string;
    totalPages: number | string;
    items: Array<BlacklistedArtistItemDto>;
};

export type BlacklistedSongItemDto = {
    id: number | string;
    songId: number | string;
    title: string;
    artistId: number | string;
    artistName: string;
    cover: null | string;
    genre: null | string;
    durationMs: number | string;
    modId: number | string;
    moderatorLogin: null | string;
};

export type BlacklistMutationResponseDto = {
    message: string;
    blacklistId: number | string;
    songId?: null | number | string;
    artistId?: null | number | string;
    removedFromGreenlist?: null | boolean;
};

export type BlacklistPagedResponseDto = {
    total: number | string;
    page: number | string;
    pageSize: number | string;
    totalPages: number | string;
    items: Array<BlacklistedSongItemDto>;
};

export type BreakMessageResponseDto = {
    message: string;
};

export type BreakResponseDto = {
    id: number | string;
    breakNumber: number | string;
    startAt: string;
    endsAt: string;
    voteEnds: null | string;
    isMuted?: boolean;
    muteReason?: null | string;
};

export type BreaksScheduleResponseDto = {
    date: string;
    isExceptionDay: boolean;
    isMusicEnabled: boolean;
    exceptionDescription: null | string;
    message: string;
    przerwy: Array<BreakResponseDto>;
    wyjatkowePrzerwy: Array<ExceptionBreakItemDto>;
};

export type BreakTemplateDto = {
    id: number | string;
    breakNumber: number | string;
    startsTime: string;
    endsTime: string;
};

export type CalendarBreakDto = {
    breakNumber: number | string;
    startsTime: string;
    endsTime: string;
    startAt: string;
    endsAt: string;
    isMusicEnabled: boolean;
    isOverridden: boolean;
    ruleSource: string;
    reason: null | string;
};

export type CalendarDayDto = {
    date: string;
    weekday: number | string;
    dayName: string;
    dayType: string;
    statusDescription: string;
    isSchoolDay: boolean;
    isMusicEnabled: boolean;
    hasExceptions: boolean;
    exceptionDay: null | CalendarExceptionDayDto;
    bellScheduleTemplate: string;
    breaks: Array<CalendarBreakDto>;
    soundEvents: Array<CalendarSpecialEventDto>;
};

export type CalendarExceptionDayDto = {
    id: number | string;
    startDate: string;
    endDate: string;
    dayType: string;
    description: null | string;
};

export type CalendarScheduleResponseDto = {
    from: string;
    to: string;
    totalDays: number | string;
    schoolDaysCount: number | string;
    daysOffCount: number | string;
    musicActiveDaysCount: number | string;
    days: Array<CalendarDayDto>;
};

export type CalendarSpecialEventDto = {
    id: number | string;
    title: null | string;
    fileUrl: string;
    startsAt: string;
    eventStatus: string;
};

export type ChangePasswordDto = {
    currentPassword: string;
    newPassword: string;
};

export type CreateBreakTemplateDto = {
    breakNumber: number | string;
    startsTime: string;
    endsTime: string;
};

export type CreateExceptionBreakDto = {
    breakDate: string;
    breakNumber: number | string;
    musicEnabled?: boolean;
    description?: null | string;
};

export type CreateExceptionDayDto = {
    startDate: string;
    endDate: null | string;
    dayType: null | string;
    description: null | string;
};

export type CreateSpecialEventDto = {
    title: null | string;
    fileUrl: string;
    startsAt: string;
    eventStatus?: null | string;
};

export type CreateTrackDto = {
    title: string;
    artistName: string;
    genre: null | string;
    durationMs: number | string;
    songUrl: null | string;
    cover: null | string;
    source?: null | string;
    spotifyId?: null | string;
};

export type CurrentBreakStatusResponseDto = {
    currentTime: string;
    isExceptionDay: boolean;
    isExceptionBreak: boolean;
    isBreakActive: boolean;
    isMusicEnabled: boolean;
    muteReason: null | string;
    activeBreak: null | BreakResponseDto;
    nextBreak: null | BreakResponseDto;
    message: string;
};

export type DailyActivityDto = {
    date: string;
    votesCount: number | string;
    playsCount: number | string;
};

export type DashboardStatisticsDto = {
    generatedAt: string;
    votes: VoteTotalsDto;
    genres: Array<GenreStatDto>;
    dailyActivity: Array<DailyActivityDto>;
    topSongs: Array<TopSongStatDto>;
    topArtists: Array<TopArtistStatDto>;
    isAvailable?: boolean;
};

export type DefaultSongItemDto = {
    id: number | string;
    songId: number | string;
    title: string;
    artistId: number | string;
    artistName: string;
    durationMs: number | string;
    cover: null | string;
    genre: null | string;
    songUrl: null | string;
    isActive: boolean;
    spotifyId?: null | string;
    source?: string;
};

export type DeleteSpecialEventResponseDto = {
    message: string;
    id: number | string;
};

export type DenyProposalResponseDto = {
    message: string;
    proposalId: string;
    songTitle: null | string;
    addedToBlacklist: boolean;
};

export type EmailVerificationResultDto = {
    message: string;
    email: string;
    emailVerifiedAtUtc: string;
};

export type ExceptionBreakItemDto = {
    id: number | string;
    breakDate: string;
    breakNumber: number | string;
    musicEnabled: boolean;
    description: null | string;
};

export type ExceptionBreakMutationResponseDto = {
    message: string;
    exceptionBreak: ExceptionBreakItemDto;
};

export type ExceptionBreaksListResponseDto = {
    message: string;
    exceptionBreaks: Array<ExceptionBreakItemDto>;
};

export type ExceptionDayItemDto = {
    id: number | string;
    startDate: string;
    endDate: string;
    dayType: string;
    description: null | string;
};

export type ExceptionDayMutationResponseDto = {
    message: string;
    exceptionDay: ExceptionDayItemDto;
};

export type ExceptionDaysListResponseDto = {
    message: string;
    exceptions: Array<ExceptionDayItemDto>;
};

export type ExternalTrackSearchItemDto = {
    title: string;
    artist: string;
    artistName: string;
    cover: null | string;
    durationMs: number | string;
    externalId: string;
    spotifyId: null | string;
    source: string;
};

export type FavouriteMutationResponseDto = {
    message: string;
    songId: number | string;
};

export type FavouriteTrackItemDto = {
    id: number | string;
    songId: number | string;
    spotifyId: null | string;
    title: string;
    artistId: number | string;
    artistName: string;
    cover: null | string;
    durationMs: number | string;
    genre: null | string;
    source: string;
    songUrl: null | string;
};

export type FavouriteTracksResponseDto = {
    message: string;
    tracks: Array<FavouriteTrackItemDto>;
};

export type GenresListResponseDto = {
    total: number | string;
    genres: Array<string>;
};

export type GenreStatDto = {
    genre: string;
    playsCount: number | string;
    sharePercent: number | string;
};

export type GreenlistedSongItemDto = {
    id: number | string;
    songId: number | string;
    title: string;
    artistId: number | string;
    artistName: string;
    cover: null | string;
    genre: null | string;
    durationMs: number | string;
    modId: number | string;
    moderatorLogin: null | string;
};

export type GreenlistMutationResponseDto = {
    message: string;
    greenlistId: number | string;
    songId: number | string;
};

export type GreenlistPagedResponseDto = {
    total: number | string;
    page: number | string;
    pageSize: number | string;
    totalPages: number | string;
    items: Array<GreenlistedSongItemDto>;
};

export type IFormFile = Blob | File;

export type LoginResponseDto = {
    message: string;
    jwtSecurityToken: string;
    role: string;
    userId: number | string;
    username: string;
    isLdap: boolean;
    displayName?: null | string;
    email?: null | string;
    emailVerified?: boolean;
    authProvider?: string;
    refreshToken?: null | string;
    expiresAtUtc?: null | string;
    refreshTokenExpiresAtUtc?: null | string;
};

export type LogoutRequestDto = {
    refreshToken?: null | string;
};

export type ModerationMessageResponseDto = {
    message: string;
};

export type NowPlayingDto = {
    queueItemId: number | string;
    songId: number | string;
    title: string;
    artistName: string;
    cover: null | string;
    durationMs: number | string;
    votesCount: number | string;
    startedAt: null | string;
    elapsedSeconds: number | string;
    remainingSeconds: number | string;
    isPaused: boolean;
    spotifyId?: null | string;
    source?: string;
    songUrl?: null | string;
};

export type PasswordRecoveryConfirmDto = {
    token: string;
    newPassword: string;
};

export type PasswordRecoveryRequestDto = {
    identifier: string;
};

export type PasswordRecoveryRequestResponseDto = {
    message: string;
    schoolIdentityProviderUrl: null | string;
    schoolGuidance: string;
};

export type PendingProposalsResponseDto = {
    message: string;
    songs: Array<SongProposalDto>;
    proposals: Array<SongProposalDto>;
};

export type PlaybackHistoryDto = {
    historyId: number | string;
    songId: number | string;
    title: string;
    artistName: string;
    cover: string;
    playedAt: string;
    breakId: number | string;
    breakNumber: null | number | string;
    votesCount: number | string;
    spotifyId?: null | string;
    source?: string;
    songUrl?: null | string;
};

export type PlaybackHistoryResponseDto = {
    total: number | string;
    history: Array<PlaybackHistoryDto>;
};

export type PlayerStatusDto = {
    isPlaying: boolean;
    isPaused: boolean;
    volume: number | string;
    isMuted: boolean;
    source: string;
    title: null | string;
    artist: null | string;
    currentPositionMs: number | string;
    totalDurationMs: number | string;
};

export type PlayFileDto = {
    pathOrUrl: string;
    title: null | string;
    artist: null | string;
};

export type ProblemDetails = {
    type?: null | string;
    title?: null | string;
    status?: null | number | string;
    detail?: null | string;
    instance?: null | string;
};

export type ProposedSongMetadataDto = {
    songId: number | string;
    title: string;
    artist: string;
    artistName: string;
    artistId: number | string;
    cover: null | string;
    durationMs: number | string;
    genre: null | string;
    source: string;
    songUrl: null | string;
    spotifyId: null | string;
};

export type ProposeSongApprovedDto = {
    status: string;
    message: string;
    queueItemId: number | string;
    breakId: number | string;
    breakNumber: number | string;
    song: ProposedSongMetadataDto;
    votesCount: number | string;
};

export type ProposeSongDto = {
    songId?: null | number | string;
    spotifyId?: null | string;
    breakId?: null | number | string;
    title?: null | string;
    artist?: null | string;
    genre?: null | string;
    mp3Url?: null | string;
};

export type ProposeSongPendingDto = {
    status: string;
    message: string;
    proposalId: string;
    breakId: number | string;
    breakNumber: number | string;
    song: ProposedSongMetadataDto;
};

export type QueueForBreakResponseDto = {
    breakId: number | string;
    breakNumber: number | string;
    breakDate: string;
    startsAt: string;
    endsAt: string;
    cutoffAt: string;
    timeZone: string;
    isVotingOpen: boolean;
    votingStatus: string;
    votingReasonCode: string;
    votingReason: string;
    totalSongs: number | string;
    userVotedQueueItemIds: Array<number | string>;
    queue: Array<QueueTrackItemDto>;
};

export type QueueTrackItemDto = {
    position: number | string;
    queueItemId: number | string;
    songId: number | string;
    title: string;
    artistId: number | string;
    artistName: string;
    cover: null | string;
    durationMs: number | string;
    genre: null | string;
    source: string;
    songUrl: null | string;
    spotifyId: null | string;
    status: string;
    moderationStatus: null | string;
    votesCount: number | string;
    hasVoted: boolean;
    submittedBy: string;
    orderIndex: number | string;
};

export type RadioBreakInfoDto = {
    breakId?: null | number | string;
    breakNumber?: null | number | string;
    endsAt?: null | string;
    secondsRemaining?: null | number | string;
    nextBreakId?: null | number | string;
    nextBreakNumber?: null | number | string;
    startsAt?: null | string;
    startsInMinutes?: null | number | string;
    leadingSong?: null | RadioUpcomingLeadTrackDto;
};

export type RadioCurrentTrackDto = {
    queueItemId: number | string;
    songId: number | string;
    title: string;
    artistId: number | string;
    artistName: string;
    cover: null | string;
    durationMs: number | string;
    genre: null | string;
    source: string;
    songUrl: null | string;
    spotifyId: null | string;
    votesCount: number | string;
    submittedBy: string;
};

export type RadioNowPlayingResponseDto = {
    isPlaying: boolean;
    isMuted: boolean;
    reason: null | string;
    message: string;
    currentTrack: null | RadioCurrentTrackDto;
    breakInfo: null | RadioBreakInfoDto;
};

export type RadioUpcomingLeadTrackDto = {
    queueItemId: number | string;
    songId: number | string;
    title: string;
    artistId: number | string;
    artistName: string;
    cover: null | string;
    durationMs: number | string;
    genre: null | string;
    source: string;
    songUrl: null | string;
    spotifyId: null | string;
    votesCount: number | string;
};

export type RefreshTokenRequestDto = {
    refreshToken: string;
};

export type RegisterResponseDto = {
    id: number | string;
    username: string;
    displayName: null | string;
    email: null | string;
    emailVerificationRequired: boolean;
    message: string;
};

export type RemoveDefaultSongResponseDto = {
    message: string;
    id: number | string;
    songId: number | string;
};

export type ReorderQueueDto = {
    queueItemIds: Array<number | string>;
};

export type ReorderQueueResponseDto = {
    message: string;
    breakId: number | string;
    newOrder: Array<number | string>;
};

export type ResendEmailVerificationDto = {
    identifier: string;
};

export type ScheduledBreakPlan = {
    breakId: number | string;
    totalBreakDurationSeconds: number | string;
    scheduledMusicDurationSeconds: number | string;
    remainingSeconds: number | string;
    tracks: Array<ScheduledTrackDto>;
};

export type ScheduledTrackDto = {
    queueItemId: number | string;
    songId: number | string;
    title: string;
    artist: string;
    cover: string;
    durationMs: number | string;
    votesCount: number | string;
    startOffsetSeconds: number | string;
    playOrder: number | string;
};

export type SchoolLoginDto = {
    login?: string;
    password?: string;
};

export type SchoolState = 'Lesson' | 'Break' | 'Holiday' | 'AfterHours';

export type SetVolumeDto = {
    volume: number | string;
};

export type SkipTrackResponseDto = {
    success: boolean;
    playerStatus: PlayerStatusDto;
};

export type SongProposalDto = {
    id: string;
    songId: number | string;
    spotifyId?: null | string;
    title?: null | string;
    artist?: null | string;
    cover?: null | string;
    durationMs?: number | string;
    breakId?: number | string;
    breakNumber?: null | number | string;
    userId?: number | string;
    submittedBy?: null | string;
    submittedAt?: null | string;
};

export type SpecialEventDto = {
    id: number | string;
    title: null | string;
    fileUrl: string;
    startsAt: string;
    eventStatus: string;
};

export type SpotifyConnectionStatus = {
    configured: boolean;
    connected: boolean;
    spotifyUserId: null | string;
    deviceName: string;
    deviceAvailable: boolean;
    needsReauthorization: boolean;
    refreshTokenExpiresAtUtc: null | string;
    message: null | string;
};

export type SystemStatusDto = {
    currentState: SchoolState;
    serverTime: string;
    breakEndsAt: null | string;
    nextBreakStartsAt: null | string;
    secondsRemaining: number | string;
    currentBreakNumber: null | number | string;
    nextBreakNumber: null | number | string;
    musicEnabled: boolean;
    muteReason: null | string;
    message: string;
    nowPlaying: null | NowPlayingDto;
    topTracks: Array<TopTrackDto>;
};

export type TopArtistRankingDto = {
    position: number | string;
    artistId: number | string;
    artistName: string;
    playsCount: number | string;
    totalVotes: number | string;
};

export type TopArtistsRankingResponseDto = {
    period: string;
    total: number | string;
    artists: Array<TopArtistRankingDto>;
};

export type TopArtistStatDto = {
    position: number | string;
    artistId: number | string;
    artistName: string;
    playsCount: number | string;
    totalVotes: number | string;
};

export type TopSongRankingDto = {
    position: number | string;
    songId: number | string;
    title: string;
    artistName: string;
    cover: string;
    durationMs: number | string;
    playsCount: number | string;
    totalVotes: number | string;
    spotifyId?: null | string;
    source?: string;
    songUrl?: null | string;
};

export type TopSongsRankingResponseDto = {
    period: string;
    total: number | string;
    songs: Array<TopSongRankingDto>;
};

export type TopSongStatDto = {
    position: number | string;
    songId: number | string;
    title: string;
    artistName: string;
    playsCount: number | string;
    totalVotes: number | string;
};

export type TopTrackDto = {
    position: number | string;
    queueItemId: number | string;
    songId: number | string;
    title: string;
    artistName: string;
    cover: null | string;
    durationMs: number | string;
    votesCount: number | string;
    spotifyId?: null | string;
    source?: string;
    songUrl?: null | string;
};

export type TrackListItemDto = {
    id: number | string;
    title: string;
    artistId: number | string;
    artistName: string;
    cover: null | string;
    durationMs: number | string;
    genre: null | string;
    source: string;
    songUrl: null | string;
    spotifyId: null | string;
    votesCount: number | string;
    isFavorite: boolean;
    queueItemId: null | number | string;
    queueStatus: null | string;
};

export type TracksPagedResponseDto = {
    total: number | string;
    page: number | string;
    pageSize: number | string;
    totalPages: number | string;
    targetBreakId: null | number | string;
    items: Array<TrackListItemDto>;
};

export type UpdateBreakScheduleItemDto = {
    id: number | string;
    startAt: string;
    endsAt: string;
    voteEnds?: null | string;
};

export type UpdateBreakTemplateDto = {
    breakNumber: number | string;
    startsTime: string;
    endsTime: string;
};

export type UpdateProfileDto = {
    displayName: null | string;
};

export type UpdateSpecialEventDto = {
    title: null | string;
    fileUrl: string;
    startsAt: string;
    eventStatus: string;
};

export type UpdateTrackDto = {
    title: null | string;
    artistName: null | string;
    genre: null | string;
    durationMs: null | number | string;
    songUrl: null | string;
    cover: null | string;
    source: null | string;
    spotifyId: null | string;
    isActive: null | boolean;
};

export type UpdateUserRoleDto = {
    rankId: number | string;
};

export type UpdateUserRoleResponseDto = {
    message: string;
    userId: number | string;
    userLogin: string;
    rankId: number | string;
    rankName: string;
    tokenVersion: number | string;
};

export type UpdateWeeklyBreakDto = {
    musicEnabled: boolean;
};

export type UpdateWeeklyBreakResponseDto = {
    message: string;
    weekday: number | string;
    breakNumber: number | string;
    musicEnabled: boolean;
};

export type UpdateWeeklyDayDto = {
    musicEnabled: boolean;
};

export type UpdateWeeklyDayResponseDto = {
    message: string;
    weekday: number | string;
    musicEnabled: boolean;
};

export type UserListItemDto = {
    id: number | string;
    userLogin: string;
    rankId: number | string;
    rankName: string;
    createdAt: string;
    passwordChangedAt: null | string;
    displayName?: null | string;
    email?: null | string;
    emailVerified?: boolean;
    authProvider?: string;
};

export type UserLoginDto = {
    name?: string;
    password?: string;
};

export type UserProfileDto = {
    userId: number | string;
    username: string;
    displayName: null | string;
    email: null | string;
    emailVerified: boolean;
    role: string;
    rankId: number | string;
    isLdap: boolean;
    authProvider: string;
    createdAt: string;
    passwordChangedAt: null | string;
};

export type UserRegisterDto = {
    name?: string;
    password?: string;
    displayName?: null | string;
    email?: null | string;
};

export type UsersPagedResponseDto = {
    totalCount: number | string;
    page: number | string;
    pageSize: number | string;
    totalPages: number | string;
    users: Array<UserListItemDto>;
};

export type VerifyEmailDto = {
    token: string;
};

export type VoteRequestDto = {
    queueItemId: null | number | string;
    songId?: null | number | string;
    breakId?: null | number | string;
};

export type VoteResponseDto = {
    message: string;
    queueItemId: number | string;
    votesCount: number | string;
    hasVoted: boolean;
};

export type VoteTotalsDto = {
    total: number | string;
    thisWeek: number | string;
    today: number | string;
};

export type VotingTargetDto = {
    eligibleBreakId: null | number | string;
    breakId: null | number | string;
    breakNumber: null | number | string;
    breakDate: null | string;
    startsAt: null | string;
    endsAt: null | string;
    cutoffAt: null | string;
    timeZone: string;
    serverTime: string;
    isOpen: boolean;
    status: string;
    reasonCode: string;
    reason: string;
    allowVotingOutsideSchedule: boolean;
};

export type WeeklyBreakDetailDto = {
    breakNumber: number | string;
    startsTime: string;
    endsTime: string;
    musicEnabled: boolean;
    isOverridden: boolean;
};

export type WeeklyDayBreaksResponseDto = {
    weekday: number | string;
    dayName: string;
    dayMusicEnabled: boolean;
    breaks: Array<WeeklyBreakDetailDto>;
};

export type WeeklyDayDto = {
    weekday: number | string;
    dayName: string;
    musicEnabled: boolean;
};

export type MobileLogin = {
    jwtSecurityToken: string;
    userId: number;
    username: string;
    role: string;
    isLdap: boolean;
    displayName?: string | null;
    email?: string | null;
    emailVerified?: boolean;
    refreshToken?: string | null;
};

export type MobileTrack = {
    title: string;
    artistName: string;
    cover: string | null;
    durationMs: number;
    id: number;
    artistId: number;
    genre: string | null;
    source: string;
    songUrl: string | null;
    spotifyId: string | null;
    votesCount: number;
    isFavorite: boolean;
    queueItemId: number | null;
    queueStatus: string | null;
};

export type MobileTrackPage = {
    items: Array<MobileTrack>;
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
    targetBreakId: number | null;
};

export type MobileSpotifyTrack = {
    title: string;
    artist: string;
    cover: string | null;
    durationMs: number;
    externalId: string;
};

export type MobileFavorite = {
    title: string;
    artistName: string;
    cover: string | null;
    durationMs: number;
    id: number;
    spotifyId: string | null;
};

export type MobileQueueTrack = {
    title: string;
    artistName: string;
    cover: string | null;
    durationMs: number;
    position: number;
    songId: number;
    queueItemId: number;
    votesCount: number;
    hasVoted: boolean;
    orderIndex: number;
    submittedBy: string;
    spotifyId: string | null;
    status: string;
};

export type MobileTopTrack = {
    title: string;
    artistName: string;
    cover: string | null;
    durationMs: number;
    position: number;
    songId: number;
    queueItemId: number;
    votesCount: number;
    spotifyId?: string | null;
};

export type MobileSystemStatus = {
    currentState: string;
    serverTime: string;
    musicEnabled: boolean;
    message: string;
    muteReason: string | null;
    secondsRemaining: number;
    breakEndsAt: string | null;
    nextBreakStartsAt: string | null;
    currentBreakNumber: number | null;
    nextBreakNumber: number | null;
    topTracks: Array<MobileTopTrack>;
    nowPlaying: {
        title: string;
        artistName: string;
        cover: string | null;
        durationMs: number;
        songId: number;
        queueItemId: number;
        votesCount: number;
        startedAt: string | null;
        elapsedSeconds: number;
        remainingSeconds: number;
        isPaused: boolean;
    } | null;
};

export type MobileBreak = {
    id: number;
    breakNumber: number;
    startAt: string;
    endsAt: string;
    voteEnds: string | null;
    isMuted: boolean;
    muteReason: string | null;
};

export type MobileCalendarBreak = {
    breakNumber: number;
    startAt: string;
    endsAt: string;
    startsTime: string;
    endsTime: string;
    isMusicEnabled: boolean;
    isOverridden: boolean;
    ruleSource: string;
    reason: string | null;
};

export type MobileCalendarDay = {
    date: string;
    dayName: string;
    isSchoolDay: boolean;
    isMusicEnabled: boolean;
    statusDescription: string;
    breaks: Array<MobileCalendarBreak>;
};

export type MobileSongRank = {
    title: string;
    artistName: string;
    cover: string | null;
    durationMs: number;
    songId: number;
    position: number;
    playsCount: number;
    totalVotes: number;
};

export type MobileArtistRank = {
    position: number;
    artistId: number;
    artistName: string;
    playsCount: number;
    totalVotes: number;
};

export type MobileHistory = {
    historyId: number;
    songId: number;
    title: string;
    artistName: string;
    cover: string | null;
    playedAt: string;
    breakNumber: number | null;
    votesCount: number;
};

export type MobileProposal = {
    id: string;
    songId: number;
    title: string | null;
    artist: string | null;
    durationMs: number;
    cover: string | null;
    breakId: number;
    breakNumber: number | null;
    userId: number;
    submittedBy: string | null;
};

export type MobileBan = {
    id: number;
    userId: number;
    username: string;
    reason: string | null;
    bannedAt: string;
};

export type MobileModeratedSong = {
    title: string;
    artistName: string;
    cover: string | null;
    durationMs: number;
    id: number;
    songId: number;
    artistId: number;
    genre: string | null;
};

export type MobileModeratedArtist = {
    id: number;
    artistId: number;
    artistName: string;
};

export type MobilePlayer = {
    isPlaying: boolean;
    isPaused: boolean;
    volume: number;
    isMuted: boolean;
    source: string;
    title: string | null;
    artist: string | null;
    currentPositionMs: number;
    totalDurationMs: number;
};

export type MobileUser = {
    id: number;
    userLogin: string;
    rankId: number;
    rankName: string;
    createdAt: string;
    passwordChangedAt: string | null;
};

export type MobileWeeklyDay = {
    weekday: number;
    dayName: string;
    musicEnabled: boolean;
};

export type MobileWeeklyBreak = {
    breakNumber: number;
    startsTime: string;
    endsTime: string;
    musicEnabled: boolean;
    isOverridden: boolean;
};

export type MobileTemplate = {
    id: number;
    breakNumber: number;
    startsTime: string;
    endsTime: string;
};

export type MobileExceptionDay = {
    id: number;
    startDate: string;
    endDate: string;
    dayType: string;
    description: string | null;
};

export type MobileExceptionBreak = {
    id: number;
    breakDate: string;
    breakNumber: number;
    musicEnabled: boolean;
    description: string | null;
};

export type MobileEvent = {
    id: number;
    title: string | null;
    fileUrl: string;
    startsAt: string;
    eventStatus: string;
};

export type MobileFallbackTrack = {
    title: string;
    artistName: string;
    cover: string | null;
    durationMs: number;
    id: number;
    songId: number;
    artistId: number;
    genre: string | null;
    isActive: boolean;
    songUrl: string | null;
};

export type MobileAdminTrack = {
    title: string;
    artistName: string;
    cover: string | null;
    durationMs: number;
    id: number;
    artistId: number;
    genre: string | null;
    isActive: boolean;
    songUrl: string | null;
    source: string;
    spotifyId: string | null;
    createdAt: string;
    totalPlaysCount: number;
    currentQueueVotesCount: number;
};

export type MobileSpotifyStatus = {
    configured: boolean;
    connected: boolean;
    deviceName: string;
    deviceAvailable: boolean;
    needsReauthorization: boolean;
    message: string | null;
};

export type MobileDashboard = {
    generatedAt: string;
    isAvailable: boolean;
    votes: {
        total: number;
        thisWeek: number;
        today: number;
    };
    genres: Array<{
        genre: string;
        playsCount: number;
        sharePercent: number;
    }>;
    dailyActivity: Array<{
        date: string;
        votesCount: number;
        playsCount: number;
    }>;
    topSongs: Array<{
        title: string;
        artistName: string;
        songId: number;
        playsCount: number;
        totalVotes: number;
        position: number;
    }>;
    topArtists: Array<MobileArtistRank>;
};

export type LoginData = {
    body: UserLoginDto;
    path?: never;
    query?: never;
    url: '/api/auth/login';
};

export type LoginErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    429: ProblemDetails;
};

export type LoginError = LoginErrors[keyof LoginErrors];

export type LoginResponses = {
    200: MobileLogin;
};

export type LoginResponse = LoginResponses[keyof LoginResponses];

export type RefreshSessionData = {
    body: RefreshTokenRequestDto;
    path?: never;
    query?: never;
    url: '/api/auth/refresh';
};

export type RefreshSessionErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    429: ProblemDetails;
};

export type RefreshSessionError = RefreshSessionErrors[keyof RefreshSessionErrors];

export type RefreshSessionResponses = {
    200: MobileLogin;
};

export type RefreshSessionResponse = RefreshSessionResponses[keyof RefreshSessionResponses];

export type LogoutSessionData = {
    body?: null | LogoutRequestDto;
    path?: never;
    query?: never;
    url: '/api/auth/logout';
};

export type LogoutSessionErrors = {
    401: ProblemDetails;
};

export type LogoutSessionError = LogoutSessionErrors[keyof LogoutSessionErrors];

export type LogoutSessionResponses = {
    204: void;
};

export type LogoutSessionResponse = LogoutSessionResponses[keyof LogoutSessionResponses];

export type AuthCapabilitiesData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/auth/capabilities';
};

export type AuthCapabilitiesResponses = {
    200: AuthCapabilitiesDto;
};

export type AuthCapabilitiesResponse = AuthCapabilitiesResponses[keyof AuthCapabilitiesResponses];

export type AccountProfileData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/auth/me';
};

export type AccountProfileErrors = {
    401: ProblemDetails;
    404: ProblemDetails;
};

export type AccountProfileError = AccountProfileErrors[keyof AccountProfileErrors];

export type AccountProfileResponses = {
    200: UserProfileDto;
};

export type AccountProfileResponse = AccountProfileResponses[keyof AccountProfileResponses];

export type UpdateAccountProfileData = {
    body: UpdateProfileDto;
    path?: never;
    query?: never;
    url: '/api/auth/me';
};

export type UpdateAccountProfileErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    404: ProblemDetails;
};

export type UpdateAccountProfileError = UpdateAccountProfileErrors[keyof UpdateAccountProfileErrors];

export type UpdateAccountProfileResponses = {
    200: UserProfileDto;
};

export type UpdateAccountProfileResponse = UpdateAccountProfileResponses[keyof UpdateAccountProfileResponses];

export type AttachEmailData = {
    body: AttachEmailDto;
    path?: never;
    query?: never;
    url: '/api/auth/me/email';
};

export type AttachEmailErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    404: ProblemDetails;
    409: ProblemDetails;
    429: ProblemDetails;
};

export type AttachEmailError = AttachEmailErrors[keyof AttachEmailErrors];

export type AttachEmailResponses = {
    202: AuthMessageResponseDto;
};

export type AttachEmailResponse = AttachEmailResponses[keyof AttachEmailResponses];

export type RequestPasswordRecoveryData = {
    body: PasswordRecoveryRequestDto;
    path?: never;
    query?: never;
    url: '/api/auth/password-recovery/request';
};

export type RequestPasswordRecoveryErrors = {
    400: ProblemDetails;
    429: ProblemDetails;
};

export type RequestPasswordRecoveryError = RequestPasswordRecoveryErrors[keyof RequestPasswordRecoveryErrors];

export type RequestPasswordRecoveryResponses = {
    202: PasswordRecoveryRequestResponseDto;
};

export type RequestPasswordRecoveryResponse = RequestPasswordRecoveryResponses[keyof RequestPasswordRecoveryResponses];

export type ConfirmPasswordRecoveryData = {
    body: PasswordRecoveryConfirmDto;
    path?: never;
    query?: never;
    url: '/api/auth/password-recovery/confirm';
};

export type ConfirmPasswordRecoveryErrors = {
    400: ProblemDetails;
    429: ProblemDetails;
};

export type ConfirmPasswordRecoveryError = ConfirmPasswordRecoveryErrors[keyof ConfirmPasswordRecoveryErrors];

export type ConfirmPasswordRecoveryResponses = {
    200: AuthMessageResponseDto;
};

export type ConfirmPasswordRecoveryResponse = ConfirmPasswordRecoveryResponses[keyof ConfirmPasswordRecoveryResponses];

export type VerifyEmailData = {
    body: VerifyEmailDto;
    path?: never;
    query?: never;
    url: '/api/auth/email/verify';
};

export type VerifyEmailErrors = {
    400: ProblemDetails;
    409: ProblemDetails;
    429: ProblemDetails;
};

export type VerifyEmailError = VerifyEmailErrors[keyof VerifyEmailErrors];

export type VerifyEmailResponses = {
    200: EmailVerificationResultDto;
};

export type VerifyEmailResponse = VerifyEmailResponses[keyof VerifyEmailResponses];

export type RegisterData = {
    body: UserRegisterDto;
    path?: never;
    query?: never;
    url: '/api/auth/register';
};

export type RegisterErrors = {
    400: ProblemDetails;
    403: ProblemDetails;
    409: ProblemDetails;
    429: ProblemDetails;
};

export type RegisterError = RegisterErrors[keyof RegisterErrors];

export type RegisterResponses = {
    201: {
        id: number;
        username: string;
        message: string;
    };
};

export type RegisterResponse = RegisterResponses[keyof RegisterResponses];

export type DeleteAccountData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/auth/delete-acc';
};

export type DeleteAccountErrors = {
    401: ProblemDetails;
    404: ProblemDetails;
};

export type DeleteAccountError = DeleteAccountErrors[keyof DeleteAccountErrors];

export type DeleteAccountResponses = {
    204: void;
};

export type DeleteAccountResponse = DeleteAccountResponses[keyof DeleteAccountResponses];

export type SystemStatusData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/system/status';
};

export type SystemStatusResponses = {
    200: MobileSystemStatus;
};

export type SystemStatusResponse = SystemStatusResponses[keyof SystemStatusResponses];

export type TracksData = {
    body?: never;
    path?: never;
    query?: {
        search?: string;
        genre?: string;
        breakId?: number | string;
        page?: number | string;
        pageSize?: number | string;
        sortBy?: string;
        sortOrder?: string;
    };
    url: '/api/Tracks';
};

export type TracksResponses = {
    200: MobileTrackPage;
};

export type TracksResponse = TracksResponses[keyof TracksResponses];

export type SpotifySearchData = {
    body?: never;
    headers?: {
        q?: string;
    };
    path?: never;
    query?: {
        q?: string;
        query?: string;
    };
    url: '/api/Tracks/search';
};

export type SpotifySearchErrors = {
    400: ProblemDetails;
    503: ProblemDetails;
};

export type SpotifySearchError = SpotifySearchErrors[keyof SpotifySearchErrors];

export type SpotifySearchResponses = {
    200: Array<MobileSpotifyTrack>;
};

export type SpotifySearchResponse = SpotifySearchResponses[keyof SpotifySearchResponses];

export type TrackData = {
    body?: never;
    path: {
        id: number;
    };
    query?: {
        breakId?: number | string;
    };
    url: '/api/Tracks/{id}';
};

export type TrackErrors = {
    404: ProblemDetails;
};

export type TrackError = TrackErrors[keyof TrackErrors];

export type TrackResponses = {
    200: MobileTrack;
};

export type TrackResponse = TrackResponses[keyof TrackResponses];

export type FavoritesData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/Tracks/favourites';
};

export type FavoritesErrors = {
    401: ProblemDetails;
};

export type FavoritesError = FavoritesErrors[keyof FavoritesErrors];

export type FavoritesResponses = {
    200: {
        tracks: Array<MobileFavorite>;
    };
};

export type FavoritesResponse = FavoritesResponses[keyof FavoritesResponses];

export type AddFavoriteData = {
    body?: never;
    path: {
        id: number;
    };
    query?: never;
    url: '/api/Tracks/{id}/favourites';
};

export type AddFavoriteErrors = {
    401: ProblemDetails;
    404: ProblemDetails;
    409: ProblemDetails;
};

export type AddFavoriteError = AddFavoriteErrors[keyof AddFavoriteErrors];

export type AddFavoriteResponses = {
    200: {
        message?: string;
    };
};

export type AddFavoriteResponse = AddFavoriteResponses[keyof AddFavoriteResponses];

export type RemoveFavoriteData = {
    body?: never;
    path: {
        id: number | string;
    };
    query?: never;
    url: '/api/Tracks/favourites/{id}';
};

export type RemoveFavoriteErrors = {
    401: ProblemDetails;
    404: ProblemDetails;
};

export type RemoveFavoriteError = RemoveFavoriteErrors[keyof RemoveFavoriteErrors];

export type RemoveFavoriteResponses = {
    200: {
        message?: string;
    };
};

export type RemoveFavoriteResponse = RemoveFavoriteResponses[keyof RemoveFavoriteResponses];

export type QueueForBreakData = {
    body?: never;
    path: {
        breakId: number;
    };
    query?: {
        breakId?: number | string;
    };
    url: '/api/Queue/break/{breakId}';
};

export type QueueForBreakErrors = {
    404: ProblemDetails;
};

export type QueueForBreakError = QueueForBreakErrors[keyof QueueForBreakErrors];

export type QueueForBreakResponses = {
    200: {
        breakId: number;
        breakNumber: number;
        totalSongs: number;
        queue: Array<MobileQueueTrack>;
    };
};

export type QueueForBreakResponse = QueueForBreakResponses[keyof QueueForBreakResponses];

export type VotingTargetData = {
    body?: never;
    path?: never;
    query?: {
        breakId?: number | string;
    };
    url: '/api/Queue/voting-target';
};

export type VotingTargetErrors = {
    404: ProblemDetails;
};

export type VotingTargetError = VotingTargetErrors[keyof VotingTargetErrors];

export type VotingTargetResponses = {
    200: VotingTargetDto;
};

export type VotingTargetResponse = VotingTargetResponses[keyof VotingTargetResponses];

export type ProposeData = {
    body: ProposeSongDto;
    path?: never;
    query?: never;
    url: '/api/Queue/propose';
};

export type ProposeErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
    409: ProblemDetails;
    503: ProblemDetails;
};

export type ProposeError = ProposeErrors[keyof ProposeErrors];

export type ProposeResponses = {
    201: {
        status: string;
        message: string;
    };
    202: {
        status: string;
        message: string;
    };
};

export type ProposeResponse = ProposeResponses[keyof ProposeResponses];

export type VoteData = {
    body: VoteRequestDto;
    path?: never;
    query?: never;
    url: '/api/Queue/vote';
};

export type VoteErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
    409: ProblemDetails;
};

export type VoteError = VoteErrors[keyof VoteErrors];

export type VoteResponses = {
    200: {
        message?: string;
    };
};

export type VoteResponse = VoteResponses[keyof VoteResponses];

export type UndoVoteData = {
    body?: never;
    path: {
        queueItemId: number;
    };
    query?: never;
    url: '/api/Queue/vote/{queueItemId}';
};

export type UndoVoteErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    404: ProblemDetails;
};

export type UndoVoteError = UndoVoteErrors[keyof UndoVoteErrors];

export type UndoVoteResponses = {
    200: {
        message?: string;
    };
};

export type UndoVoteResponse = UndoVoteResponses[keyof UndoVoteResponses];

export type ArchiveData = {
    body?: never;
    path: {
        breakId: number;
    };
    query?: never;
    url: '/api/Queue/break/{breakId}/archive';
};

export type ArchiveErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type ArchiveError = ArchiveErrors[keyof ArchiveErrors];

export type ArchiveResponses = {
    200: {
        message?: string;
    };
};

export type ArchiveResponse = ArchiveResponses[keyof ArchiveResponses];

export type ReorderQueueData = {
    body: ReorderQueueDto;
    path: {
        breakId: number;
    };
    query?: never;
    url: '/api/Queue/break/{breakId}/order';
};

export type ReorderQueueErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
    500: ProblemDetails;
};

export type ReorderQueueError = ReorderQueueErrors[keyof ReorderQueueErrors];

export type ReorderQueueResponses = {
    200: {
        message?: string;
    };
};

export type ReorderQueueResponse = ReorderQueueResponses[keyof ReorderQueueResponses];

export type BreaksData = {
    body?: never;
    path?: never;
    query?: {
        date?: string;
    };
    url: '/api/breaks';
};

export type BreaksResponses = {
    200: {
        date: string;
        przerwy: Array<MobileBreak>;
        message: string;
    };
};

export type BreaksResponse = BreaksResponses[keyof BreaksResponses];

export type CalendarData = {
    body?: never;
    path?: never;
    query?: {
        from?: string;
        to?: string;
    };
    url: '/api/schedule/calendar';
};

export type CalendarErrors = {
    400: ProblemDetails;
};

export type CalendarError = CalendarErrors[keyof CalendarErrors];

export type CalendarResponses = {
    200: {
        days: Array<MobileCalendarDay>;
    };
};

export type CalendarResponse = CalendarResponses[keyof CalendarResponses];

export type SongsRankingData = {
    body?: never;
    path?: never;
    query?: {
        period?: string;
        limit?: number | string;
    };
    url: '/api/Rankings/songs';
};

export type SongsRankingResponses = {
    200: {
        songs: Array<MobileSongRank>;
    };
};

export type SongsRankingResponse = SongsRankingResponses[keyof SongsRankingResponses];

export type ArtistsRankingData = {
    body?: never;
    path?: never;
    query?: {
        period?: string;
        limit?: number | string;
    };
    url: '/api/Rankings/artists';
};

export type ArtistsRankingResponses = {
    200: {
        artists: Array<MobileArtistRank>;
    };
};

export type ArtistsRankingResponse = ArtistsRankingResponses[keyof ArtistsRankingResponses];

export type PlaybackHistoryData = {
    body?: never;
    path?: never;
    query?: {
        limit?: number | string;
        offset?: number | string;
    };
    url: '/api/Rankings/history';
};

export type PlaybackHistoryResponses = {
    200: {
        history: Array<MobileHistory>;
    };
};

export type PlaybackHistoryResponse = PlaybackHistoryResponses[keyof PlaybackHistoryResponses];

export type PendingData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/Moderation/pending';
};

export type PendingErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type PendingError = PendingErrors[keyof PendingErrors];

export type PendingResponses = {
    200: {
        proposals: Array<MobileProposal>;
    };
};

export type PendingResponse = PendingResponses[keyof PendingResponses];

export type ApproveData = {
    body?: never;
    path: {
        proposalId: string;
    };
    query?: never;
    url: '/api/Moderation/approve/{proposalId}';
};

export type ApproveErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
    409: ProblemDetails;
};

export type ApproveError = ApproveErrors[keyof ApproveErrors];

export type ApproveResponses = {
    200: {
        message?: string;
    };
};

export type ApproveResponse = ApproveResponses[keyof ApproveResponses];

export type DenyData = {
    body?: never;
    path: {
        proposalId: string;
    };
    query?: {
        addToBlacklist?: boolean;
    };
    url: '/api/Moderation/deny/{proposalId}';
};

export type DenyErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type DenyError = DenyErrors[keyof DenyErrors];

export type DenyResponses = {
    200: {
        message?: string;
    };
};

export type DenyResponse = DenyResponses[keyof DenyResponses];

export type BansData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/Moderation/banned';
};

export type BansErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type BansError = BansErrors[keyof BansErrors];

export type BansResponses = {
    200: {
        bannedUsers: Array<MobileBan>;
    };
};

export type BansResponse = BansResponses[keyof BansResponses];

export type BanData = {
    body?: never;
    path: {
        userId: number;
    };
    query?: never;
    url: '/api/Moderation/ban/{userId}';
};

export type BanErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    409: ProblemDetails;
};

export type BanError = BanErrors[keyof BanErrors];

export type BanResponses = {
    200: {
        message?: string;
    };
};

export type BanResponse = BanResponses[keyof BanResponses];

export type LiftBanData = {
    body?: never;
    path: {
        banId: number;
    };
    query?: never;
    url: '/api/Moderation/unaban/{banId}';
};

export type LiftBanErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
};

export type LiftBanError = LiftBanErrors[keyof LiftBanErrors];

export type LiftBanResponses = {
    200: {
        message?: string;
    };
};

export type LiftBanResponse = LiftBanResponses[keyof LiftBanResponses];

export type SongBlacklistData = {
    body?: never;
    path?: never;
    query?: {
        search?: string;
        page?: number | string;
        pageSize?: number | string;
    };
    url: '/api/Moderation/blacklist';
};

export type SongBlacklistErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type SongBlacklistError = SongBlacklistErrors[keyof SongBlacklistErrors];

export type SongBlacklistResponses = {
    200: {
        items: Array<MobileModeratedSong>;
        total: number;
        page: number;
        pageSize: number;
        totalPages: number;
    };
};

export type SongBlacklistResponse = SongBlacklistResponses[keyof SongBlacklistResponses];

export type BlacklistSongData = {
    body: AddSongToBlacklistDto;
    path?: never;
    query?: never;
    url: '/api/Moderation/blacklist';
};

export type BlacklistSongErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
    409: ProblemDetails;
};

export type BlacklistSongError = BlacklistSongErrors[keyof BlacklistSongErrors];

export type BlacklistSongResponses = {
    200: {
        message?: string;
    };
};

export type BlacklistSongResponse = BlacklistSongResponses[keyof BlacklistSongResponses];

export type RemoveBlacklistedSongData = {
    body?: never;
    path: {
        id: number;
    };
    query?: never;
    url: '/api/Moderation/blacklist/{id}';
};

export type RemoveBlacklistedSongErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type RemoveBlacklistedSongError = RemoveBlacklistedSongErrors[keyof RemoveBlacklistedSongErrors];

export type RemoveBlacklistedSongResponses = {
    200: {
        message?: string;
    };
};

export type RemoveBlacklistedSongResponse = RemoveBlacklistedSongResponses[keyof RemoveBlacklistedSongResponses];

export type ArtistBlacklistData = {
    body?: never;
    path?: never;
    query?: {
        search?: string;
        page?: number | string;
        pageSize?: number | string;
    };
    url: '/api/Moderation/blacklist/artists';
};

export type ArtistBlacklistErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type ArtistBlacklistError = ArtistBlacklistErrors[keyof ArtistBlacklistErrors];

export type ArtistBlacklistResponses = {
    200: {
        items: Array<MobileModeratedArtist>;
        total: number;
        page: number;
        pageSize: number;
        totalPages: number;
    };
};

export type ArtistBlacklistResponse = ArtistBlacklistResponses[keyof ArtistBlacklistResponses];

export type RemoveBlacklistedArtistData = {
    body?: never;
    path: {
        artistId: number;
    };
    query?: never;
    url: '/api/Moderation/blacklist/artist/{artistId}';
};

export type RemoveBlacklistedArtistErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type RemoveBlacklistedArtistError = RemoveBlacklistedArtistErrors[keyof RemoveBlacklistedArtistErrors];

export type RemoveBlacklistedArtistResponses = {
    200: {
        message?: string;
    };
};

export type RemoveBlacklistedArtistResponse = RemoveBlacklistedArtistResponses[keyof RemoveBlacklistedArtistResponses];

export type BlacklistArtistData = {
    body?: never;
    path: {
        artistId: number;
    };
    query?: never;
    url: '/api/Moderation/blacklist/artist/{artistId}';
};

export type BlacklistArtistErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
    409: ProblemDetails;
};

export type BlacklistArtistError = BlacklistArtistErrors[keyof BlacklistArtistErrors];

export type BlacklistArtistResponses = {
    200: {
        message?: string;
    };
};

export type BlacklistArtistResponse = BlacklistArtistResponses[keyof BlacklistArtistResponses];

export type GreenlistData = {
    body?: never;
    path?: never;
    query?: {
        search?: string;
        page?: number | string;
        pageSize?: number | string;
    };
    url: '/api/Moderation/greenlist';
};

export type GreenlistErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type GreenlistError = GreenlistErrors[keyof GreenlistErrors];

export type GreenlistResponses = {
    200: {
        items: Array<MobileModeratedSong>;
        total: number;
        page: number;
        pageSize: number;
        totalPages: number;
    };
};

export type GreenlistResponse = GreenlistResponses[keyof GreenlistResponses];

export type GreenlistSongData = {
    body: AddSongToGreenlistDto;
    path?: never;
    query?: never;
    url: '/api/Moderation/greenlist';
};

export type GreenlistSongErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
    409: ProblemDetails;
};

export type GreenlistSongError = GreenlistSongErrors[keyof GreenlistSongErrors];

export type GreenlistSongResponses = {
    200: {
        message?: string;
    };
};

export type GreenlistSongResponse = GreenlistSongResponses[keyof GreenlistSongResponses];

export type RemoveGreenlistedSongData = {
    body?: never;
    path: {
        songId: number;
    };
    query?: never;
    url: '/api/Moderation/greenlist/{songId}';
};

export type RemoveGreenlistedSongErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type RemoveGreenlistedSongError = RemoveGreenlistedSongErrors[keyof RemoveGreenlistedSongErrors];

export type RemoveGreenlistedSongResponses = {
    200: {
        message?: string;
    };
};

export type RemoveGreenlistedSongResponse = RemoveGreenlistedSongResponses[keyof RemoveGreenlistedSongResponses];

export type PlayerStatusData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/player/status';
};

export type PlayerStatusErrors = {
    401: ProblemDetails;
    502: ProblemDetails;
    503: ProblemDetails;
};

export type PlayerStatusError = PlayerStatusErrors[keyof PlayerStatusErrors];

export type PlayerStatusResponses = {
    200: MobilePlayer;
};

export type PlayerStatusResponse = PlayerStatusResponses[keyof PlayerStatusResponses];

export type SetVolumeData = {
    body: SetVolumeDto;
    path?: never;
    query?: never;
    url: '/api/player/volume';
};

export type SetVolumeErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    503: ProblemDetails;
};

export type SetVolumeError = SetVolumeErrors[keyof SetVolumeErrors];

export type SetVolumeResponses = {
    200: MobilePlayer;
};

export type SetVolumeResponse = SetVolumeResponses[keyof SetVolumeResponses];

export type PausePlayerData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/player/pause';
};

export type PausePlayerErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    503: ProblemDetails;
};

export type PausePlayerError = PausePlayerErrors[keyof PausePlayerErrors];

export type PausePlayerResponses = {
    200: {
        message?: string;
    };
};

export type PausePlayerResponse = PausePlayerResponses[keyof PausePlayerResponses];

export type ResumePlayerData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/player/resume';
};

export type ResumePlayerErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    503: ProblemDetails;
};

export type ResumePlayerError = ResumePlayerErrors[keyof ResumePlayerErrors];

export type ResumePlayerResponses = {
    200: {
        message?: string;
    };
};

export type ResumePlayerResponse = ResumePlayerResponses[keyof ResumePlayerResponses];

export type StopPlayerData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/player/stop';
};

export type StopPlayerErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type StopPlayerError = StopPlayerErrors[keyof StopPlayerErrors];

export type StopPlayerResponses = {
    200: {
        message?: string;
    };
};

export type StopPlayerResponse = StopPlayerResponses[keyof StopPlayerResponses];

export type MutePlayerData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/player/mute';
};

export type MutePlayerErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type MutePlayerError = MutePlayerErrors[keyof MutePlayerErrors];

export type MutePlayerResponses = {
    200: MobilePlayer;
};

export type MutePlayerResponse = MutePlayerResponses[keyof MutePlayerResponses];

export type SkipTrackData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/player/skip';
};

export type SkipTrackErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    503: ProblemDetails;
};

export type SkipTrackError = SkipTrackErrors[keyof SkipTrackErrors];

export type SkipTrackResponses = {
    200: {
        success: boolean;
    };
};

export type SkipTrackResponse = SkipTrackResponses[keyof SkipTrackResponses];

export type PlayFileData = {
    body: PlayFileDto;
    path?: never;
    query?: never;
    url: '/api/player/play-file';
};

export type PlayFileErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type PlayFileError = PlayFileErrors[keyof PlayFileErrors];

export type PlayFileResponses = {
    200: {
        message?: string;
    };
};

export type PlayFileResponse = PlayFileResponses[keyof PlayFileResponses];

export type UploadAndPlayData = {
    body: {
        File?: IFormFile;
        Title?: string;
        Artist?: string;
    };
    path?: never;
    query?: never;
    url: '/api/player/upload-and-play';
};

export type UploadAndPlayErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
};

export type UploadAndPlayError = UploadAndPlayErrors[keyof UploadAndPlayErrors];

export type UploadAndPlayResponses = {
    200: {
        message?: string;
    };
};

export type UploadAndPlayResponse = UploadAndPlayResponses[keyof UploadAndPlayResponses];

export type DashboardData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/statistics/dashboard';
};

export type DashboardErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    503: ProblemDetails;
};

export type DashboardError = DashboardErrors[keyof DashboardErrors];

export type DashboardResponses = {
    200: MobileDashboard;
};

export type DashboardResponse = DashboardResponses[keyof DashboardResponses];

export type UsersData = {
    body?: never;
    path?: never;
    query?: {
        page?: number | string;
        pageSize?: number | string;
        search?: string;
    };
    url: '/api/users';
};

export type UsersErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type UsersError = UsersErrors[keyof UsersErrors];

export type UsersResponses = {
    200: {
        users: Array<MobileUser>;
        totalCount: number;
        totalPages: number;
    };
};

export type UsersResponse = UsersResponses[keyof UsersResponses];

export type UpdateRoleData = {
    body: UpdateUserRoleDto;
    path: {
        id: number;
    };
    query?: never;
    url: '/api/users/{id}/role';
};

export type UpdateRoleErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type UpdateRoleError = UpdateRoleErrors[keyof UpdateRoleErrors];

export type UpdateRoleResponses = {
    200: {
        message?: string;
    };
};

export type UpdateRoleResponse = UpdateRoleResponses[keyof UpdateRoleResponses];

export type WeeklyData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/schedule/weekly';
};

export type WeeklyResponses = {
    200: Array<MobileWeeklyDay>;
};

export type WeeklyResponse = WeeklyResponses[keyof WeeklyResponses];

export type UpdateWeekdayData = {
    body: UpdateWeeklyDayDto;
    path: {
        weekday: number;
    };
    query?: never;
    url: '/api/schedule/weekly/{weekday}';
};

export type UpdateWeekdayErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
};

export type UpdateWeekdayError = UpdateWeekdayErrors[keyof UpdateWeekdayErrors];

export type UpdateWeekdayResponses = {
    200: {
        message?: string;
    };
};

export type UpdateWeekdayResponse = UpdateWeekdayResponses[keyof UpdateWeekdayResponses];

export type WeeklyBreaksData = {
    body?: never;
    path: {
        weekday: number;
    };
    query?: never;
    url: '/api/schedule/weekly/{weekday}/breaks';
};

export type WeeklyBreaksErrors = {
    400: ProblemDetails;
};

export type WeeklyBreaksError = WeeklyBreaksErrors[keyof WeeklyBreaksErrors];

export type WeeklyBreaksResponses = {
    200: {
        breaks: Array<MobileWeeklyBreak>;
    };
};

export type WeeklyBreaksResponse = WeeklyBreaksResponses[keyof WeeklyBreaksResponses];

export type UpdateWeeklyBreakData = {
    body: UpdateWeeklyBreakDto;
    path: {
        weekday: number;
        breakNo: number;
    };
    query?: never;
    url: '/api/schedule/weekly/{weekday}/breaks/{breakNo}';
};

export type UpdateWeeklyBreakErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type UpdateWeeklyBreakError = UpdateWeeklyBreakErrors[keyof UpdateWeeklyBreakErrors];

export type UpdateWeeklyBreakResponses = {
    200: {
        message?: string;
    };
};

export type UpdateWeeklyBreakResponse = UpdateWeeklyBreakResponses[keyof UpdateWeeklyBreakResponses];

export type TemplatesData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/breaks/templates';
};

export type TemplatesErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type TemplatesError = TemplatesErrors[keyof TemplatesErrors];

export type TemplatesResponses = {
    200: Array<MobileTemplate>;
};

export type TemplatesResponse = TemplatesResponses[keyof TemplatesResponses];

export type CreateTemplateData = {
    body: CreateBreakTemplateDto;
    path?: never;
    query?: never;
    url: '/api/breaks/templates';
};

export type CreateTemplateErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    409: ProblemDetails;
};

export type CreateTemplateError = CreateTemplateErrors[keyof CreateTemplateErrors];

export type CreateTemplateResponses = {
    201: MobileTemplate;
};

export type CreateTemplateResponse = CreateTemplateResponses[keyof CreateTemplateResponses];

export type DeleteTemplateData = {
    body?: never;
    path: {
        id: number;
    };
    query?: never;
    url: '/api/breaks/templates/{id}';
};

export type DeleteTemplateErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
    409: ProblemDetails;
};

export type DeleteTemplateError = DeleteTemplateErrors[keyof DeleteTemplateErrors];

export type DeleteTemplateResponses = {
    204: void;
};

export type DeleteTemplateResponse = DeleteTemplateResponses[keyof DeleteTemplateResponses];

export type UpdateTemplateData = {
    body: UpdateBreakTemplateDto;
    path: {
        id: number;
    };
    query?: never;
    url: '/api/breaks/templates/{id}';
};

export type UpdateTemplateErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
    409: ProblemDetails;
};

export type UpdateTemplateError = UpdateTemplateErrors[keyof UpdateTemplateErrors];

export type UpdateTemplateResponses = {
    200: {
        message?: string;
    };
};

export type UpdateTemplateResponse = UpdateTemplateResponses[keyof UpdateTemplateResponses];

export type UpdateBaseBreaksData = {
    body: Array<UpdateBreakScheduleItemDto>;
    path?: never;
    query?: never;
    url: '/api/breaks/update-break';
};

export type UpdateBaseBreaksErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
};

export type UpdateBaseBreaksError = UpdateBaseBreaksErrors[keyof UpdateBaseBreaksErrors];

export type UpdateBaseBreaksResponses = {
    200: {
        message?: string;
    };
};

export type UpdateBaseBreaksResponse = UpdateBaseBreaksResponses[keyof UpdateBaseBreaksResponses];

export type ExceptionDaysData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/breaks/exceptions';
};

export type ExceptionDaysErrors = {
    401: ProblemDetails;
};

export type ExceptionDaysError = ExceptionDaysErrors[keyof ExceptionDaysErrors];

export type ExceptionDaysResponses = {
    200: {
        exceptions: Array<MobileExceptionDay>;
    };
};

export type ExceptionDaysResponse = ExceptionDaysResponses[keyof ExceptionDaysResponses];

export type CreateExceptionDayData = {
    body: CreateExceptionDayDto;
    path?: never;
    query?: never;
    url: '/api/breaks/exceptions';
};

export type CreateExceptionDayErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
};

export type CreateExceptionDayError = CreateExceptionDayErrors[keyof CreateExceptionDayErrors];

export type CreateExceptionDayResponses = {
    200: {
        message?: string;
    };
};

export type CreateExceptionDayResponse = CreateExceptionDayResponses[keyof CreateExceptionDayResponses];

export type DeleteExceptionDayData = {
    body?: never;
    path: {
        id: number;
    };
    query?: never;
    url: '/api/breaks/exceptions/{id}';
};

export type DeleteExceptionDayErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type DeleteExceptionDayError = DeleteExceptionDayErrors[keyof DeleteExceptionDayErrors];

export type DeleteExceptionDayResponses = {
    200: {
        message?: string;
    };
};

export type DeleteExceptionDayResponse = DeleteExceptionDayResponses[keyof DeleteExceptionDayResponses];

export type ExceptionBreaksData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/breaks/exception-breaks';
};

export type ExceptionBreaksErrors = {
    401: ProblemDetails;
};

export type ExceptionBreaksError = ExceptionBreaksErrors[keyof ExceptionBreaksErrors];

export type ExceptionBreaksResponses = {
    200: {
        exceptionBreaks: Array<MobileExceptionBreak>;
    };
};

export type ExceptionBreaksResponse = ExceptionBreaksResponses[keyof ExceptionBreaksResponses];

export type CreateExceptionBreakData = {
    body: CreateExceptionBreakDto;
    path?: never;
    query?: never;
    url: '/api/breaks/exception-breaks';
};

export type CreateExceptionBreakErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type CreateExceptionBreakError = CreateExceptionBreakErrors[keyof CreateExceptionBreakErrors];

export type CreateExceptionBreakResponses = {
    200: {
        message?: string;
    };
};

export type CreateExceptionBreakResponse = CreateExceptionBreakResponses[keyof CreateExceptionBreakResponses];

export type DeleteExceptionBreakData = {
    body?: never;
    path: {
        id: number;
    };
    query?: never;
    url: '/api/breaks/exception-breaks/{id}';
};

export type DeleteExceptionBreakErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type DeleteExceptionBreakError = DeleteExceptionBreakErrors[keyof DeleteExceptionBreakErrors];

export type DeleteExceptionBreakResponses = {
    200: {
        message?: string;
    };
};

export type DeleteExceptionBreakResponse = DeleteExceptionBreakResponses[keyof DeleteExceptionBreakResponses];

export type EventsData = {
    body?: never;
    path?: never;
    query?: {
        status?: string;
    };
    url: '/api/admin/special-events';
};

export type EventsErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type EventsError = EventsErrors[keyof EventsErrors];

export type EventsResponses = {
    200: Array<MobileEvent>;
};

export type EventsResponse = EventsResponses[keyof EventsResponses];

export type CreateEventData = {
    body: CreateSpecialEventDto;
    path?: never;
    query?: never;
    url: '/api/admin/special-events';
};

export type CreateEventErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
};

export type CreateEventError = CreateEventErrors[keyof CreateEventErrors];

export type CreateEventResponses = {
    201: MobileEvent;
};

export type CreateEventResponse = CreateEventResponses[keyof CreateEventResponses];

export type DeleteEventData = {
    body?: never;
    path: {
        id: number;
    };
    query?: never;
    url: '/api/admin/special-events/{id}';
};

export type DeleteEventErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type DeleteEventError = DeleteEventErrors[keyof DeleteEventErrors];

export type DeleteEventResponses = {
    200: {
        message?: string;
    };
};

export type DeleteEventResponse = DeleteEventResponses[keyof DeleteEventResponses];

export type UpdateEventData = {
    body: UpdateSpecialEventDto;
    path: {
        id: number;
    };
    query?: never;
    url: '/api/admin/special-events/{id}';
};

export type UpdateEventErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type UpdateEventError = UpdateEventErrors[keyof UpdateEventErrors];

export type UpdateEventResponses = {
    200: MobileEvent;
};

export type UpdateEventResponse = UpdateEventResponses[keyof UpdateEventResponses];

export type FallbackTracksData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/admin/default-songs';
};

export type FallbackTracksErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type FallbackTracksError = FallbackTracksErrors[keyof FallbackTracksErrors];

export type FallbackTracksResponses = {
    200: Array<MobileFallbackTrack>;
};

export type FallbackTracksResponse = FallbackTracksResponses[keyof FallbackTracksResponses];

export type AddFallbackTrackData = {
    body: AddDefaultSongDto;
    path?: never;
    query?: never;
    url: '/api/admin/default-songs';
};

export type AddFallbackTrackErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
    409: ProblemDetails;
};

export type AddFallbackTrackError = AddFallbackTrackErrors[keyof AddFallbackTrackErrors];

export type AddFallbackTrackResponses = {
    201: MobileFallbackTrack;
};

export type AddFallbackTrackResponse = AddFallbackTrackResponses[keyof AddFallbackTrackResponses];

export type RemoveFallbackTrackData = {
    body?: never;
    path: {
        id: number;
    };
    query?: never;
    url: '/api/admin/default-songs/{id}';
};

export type RemoveFallbackTrackErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type RemoveFallbackTrackError = RemoveFallbackTrackErrors[keyof RemoveFallbackTrackErrors];

export type RemoveFallbackTrackResponses = {
    200: {
        message?: string;
    };
};

export type RemoveFallbackTrackResponse = RemoveFallbackTrackResponses[keyof RemoveFallbackTrackResponses];

export type AdminTracksData = {
    body?: never;
    path?: never;
    query?: {
        search?: string;
        genre?: string;
        isActive?: boolean;
        page?: number | string;
        pageSize?: number | string;
        sortBy?: string;
        sortOrder?: string;
    };
    url: '/api/admin/tracks';
};

export type AdminTracksErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type AdminTracksError = AdminTracksErrors[keyof AdminTracksErrors];

export type AdminTracksResponses = {
    200: {
        items: Array<MobileAdminTrack>;
        total: number;
        page: number;
        pageSize: number;
        totalPages: number;
    };
};

export type AdminTracksResponse = AdminTracksResponses[keyof AdminTracksResponses];

export type CreateTrackData = {
    body: CreateTrackDto;
    path?: never;
    query?: never;
    url: '/api/admin/tracks';
};

export type CreateTrackErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    409: ProblemDetails;
};

export type CreateTrackError = CreateTrackErrors[keyof CreateTrackErrors];

export type CreateTrackResponses = {
    201: MobileAdminTrack;
};

export type CreateTrackResponse = CreateTrackResponses[keyof CreateTrackResponses];

export type DeleteTrackData = {
    body?: never;
    path: {
        id: number;
    };
    query?: {
        hardDelete?: boolean;
    };
    url: '/api/admin/tracks/{id}';
};

export type DeleteTrackErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type DeleteTrackError = DeleteTrackErrors[keyof DeleteTrackErrors];

export type DeleteTrackResponses = {
    200: {
        message?: string;
    };
};

export type DeleteTrackResponse = DeleteTrackResponses[keyof DeleteTrackResponses];

export type AdminTrackData = {
    body?: never;
    path: {
        id: number;
    };
    query?: never;
    url: '/api/admin/tracks/{id}';
};

export type AdminTrackErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type AdminTrackError = AdminTrackErrors[keyof AdminTrackErrors];

export type AdminTrackResponses = {
    200: MobileAdminTrack;
};

export type AdminTrackResponse = AdminTrackResponses[keyof AdminTrackResponses];

export type UpdateTrackData = {
    body: UpdateTrackDto;
    path: {
        id: number;
    };
    query?: never;
    url: '/api/admin/tracks/{id}';
};

export type UpdateTrackErrors = {
    400: ProblemDetails;
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
    409: ProblemDetails;
};

export type UpdateTrackError = UpdateTrackErrors[keyof UpdateTrackErrors];

export type UpdateTrackResponses = {
    200: MobileAdminTrack;
};

export type UpdateTrackResponse = UpdateTrackResponses[keyof UpdateTrackResponses];

export type RestoreTrackData = {
    body?: never;
    path: {
        id: number;
    };
    query?: never;
    url: '/api/admin/tracks/{id}/restore';
};

export type RestoreTrackErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    404: ProblemDetails;
};

export type RestoreTrackError = RestoreTrackErrors[keyof RestoreTrackErrors];

export type RestoreTrackResponses = {
    200: {
        message?: string;
    };
};

export type RestoreTrackResponse = RestoreTrackResponses[keyof RestoreTrackResponses];

export type SpotifyStatusData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/spotify-playback/status';
};

export type SpotifyStatusErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
};

export type SpotifyStatusError = SpotifyStatusErrors[keyof SpotifyStatusErrors];

export type SpotifyStatusResponses = {
    200: MobileSpotifyStatus;
};

export type SpotifyStatusResponse = SpotifyStatusResponses[keyof SpotifyStatusResponses];

export type SpotifyConnectData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/spotify-playback/connect';
};

export type SpotifyConnectErrors = {
    401: ProblemDetails;
    403: ProblemDetails;
    503: ProblemDetails;
};

export type SpotifyConnectError = SpotifyConnectErrors[keyof SpotifyConnectErrors];
