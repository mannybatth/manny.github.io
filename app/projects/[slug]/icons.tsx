const shapes = {
    grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    previous: 'M20 12H4m7-7-7 7 7 7',
    next: 'M4 12h16m-7-7 7 7-7 7',
    external: 'M5 19 19 5M6 5h13v13',
    code: 'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
    archive: 'M3 4h18v4H3zM5 8v12h14V8m-9 4h4',
    phone: 'M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2z M11 18h2',
    globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20',
    article: 'M5 2h10l4 4v16H5z M14 2v5h5 M9 12h6 M9 16h6',
    expand: 'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
    close: 'M5 5l14 14M19 5 5 19',
};

export function Icon({ name, size = 18 }: { name: keyof typeof shapes; size?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d={shapes[name]} />
        </svg>
    );
}

export function ResourceIcon({ href }: { href: string }) {
    if (href.startsWith('/images/')) return <Icon name="article" />;
    if (href.startsWith('/')) return <Icon name="grid" />;
    const host = new URL(href).hostname;
    if (host === 'github.com') return <Icon name="code" />;
    if (host === 'web.archive.org') return <Icon name="archive" />;
    if (['apps.apple.com', 'play.google.com'].includes(host)) return <Icon name="phone" />;
    if (host.startsWith('news.') || host.startsWith('helpdesk.')) return <Icon name="article" />;
    return <Icon name="globe" />;
}
