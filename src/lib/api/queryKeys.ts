export const movieKeys = {
    all: ['movies'] as const,
    lists: () => [...movieKeys.all, 'list'] as const,
    list: (filters: Record<string, any>) => [...movieKeys.lists(), { filters }] as const,
    details: () => [...movieKeys.all, 'detail'] as const,
    detail: (id: number | string) => [...movieKeys.details(), id] as const,
};
