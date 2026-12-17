'use client';

import { REPO_PREFIX } from './constants';
import { usePathname } from 'next/navigation';

const items = [
    { label: 'About Me', path: '/' },
    { label: 'Work', path: '/projects' },
    { label: 'Resume', path: '/files/resume.pdf', newTab: true },
    { label: 'Contact', path: '/contact' },
];

export default function Navigation() {
    const pathname = usePathname();

    return (
        <nav aria-label="Main" className="site-nav pt-5">
            <ul className="flex flex-wrap justify-center gap-x-4 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.09em] min-[360px]:gap-x-7 sm:gap-x-9 sm:text-sm">
                {items.map(({ label, path, newTab }) => {
                    const current =
                        pathname === path ? 'page' : pathname.startsWith(path + '/') ? 'location' : undefined;
                    return (
                        <li key={path}>
                            <a
                                href={REPO_PREFIX + path}
                                aria-current={current}
                                target={newTab ? '_blank' : undefined}
                                rel={newTab ? 'noopener' : undefined}
                            >
                                {label}
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
