import Image from 'next/image';
import { REPO_PREFIX } from '../constants';
import CopyButton from './copy-button';

export const metadata = { title: 'Contact · Manny Singh' };

const contacts = [
    {
        label: 'Email',
        value: 'likebeats@gmail.com',
        href: 'mailto:likebeats@gmail.com',
        icon: 'M4 4.5h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2ZM2.5 6l8.4 6a2 2 0 0 0 2.2 0l8.4-6',
    },
    {
        label: 'Phone',
        value: '(317) 224-5337',
        href: 'tel:+13172245337',
        icon: 'M7.6 2.5H5A2.5 2.5 0 0 0 2.5 5.3a18.5 18.5 0 0 0 16.2 16.2 2.5 2.5 0 0 0 2.8-2.5v-2.6a1.6 1.6 0 0 0-1.3-1.6l-3.7-.8a1.7 1.7 0 0 0-1.6.5l-1.6 1.6a15 15 0 0 1-5.4-5.4l1.6-1.6a1.7 1.7 0 0 0 .5-1.6l-.8-3.7a1.6 1.6 0 0 0-1.6-1.3Z',
    },
    {
        label: 'LinkedIn',
        value: 'linkedin.com/in/likebeats',
        href: 'https://www.linkedin.com/in/likebeats',
        icon: 'M5 2.5h14A2.5 2.5 0 0 1 21.5 5v14a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 19V5A2.5 2.5 0 0 1 5 2.5ZM7 10.5V17M7 7v.2M11.5 10.5V17m0-3.5a2.9 2.9 0 1 1 5.8 0V17',
    },
    {
        label: 'GitHub',
        value: 'github.com/mannybatth',
        href: 'https://github.com/mannybatth',
        icon: 'M9 21.5V19c-4.2 1.4-4.2-2.2-6-2.7M15 21.5V18a3.6 3.6 0 0 0-1-2.5c3.5-.4 7-1.7 7-7A5.4 5.4 0 0 0 19.5 5a5 5 0 0 0-.2-3S18 1.6 15.4 3.3a13 13 0 0 0-6.8 0C6 1.6 4.7 2 4.7 2a5 5 0 0 0-.2 3A5.4 5.4 0 0 0 3 8.5c0 5.3 3.5 6.6 7 7A3.6 3.6 0 0 0 9 18v1',
    },
];

export default function Contact() {
    return (
        <article className="mx-auto max-w-[34rem] px-5 pb-8 pt-4 sm:pt-10">
            <header className="text-center">
                <Image
                    src={`${REPO_PREFIX}/images/pic.png`}
                    width={96}
                    height={96}
                    className="mx-auto size-20 sm:size-24"
                    alt=""
                    priority
                />
                <h1 className="mt-4 font-semibold tracking-tight sm:text-4xl">
                    <span className="sr-only">Contact </span>Manny Singh
                </h1>
                <p className="mt-1.5 text-zinc-600 sm:text-lg dark:text-zinc-400">
                    Senior Full-Stack Software Engineer
                </p>
            </header>
            <ul className="mt-8 divide-y divide-zinc-300 border-y border-zinc-300 dark:divide-zinc-800 dark:border-zinc-800">
                {contacts.map(({ label, value, href, icon }) => {
                    const external = href.startsWith('https:');
                    return (
                        <li className="flex items-center" key={label}>
                            <a
                                href={href}
                                target={external ? '_blank' : undefined}
                                rel={external ? 'noopener noreferrer' : undefined}
                                className="group flex min-w-0 flex-1 items-center gap-3 rounded py-4 text-inherit outline-offset-2 hover:no-underline focus-visible:outline-blue-500 sm:gap-5 sm:py-5"
                            >
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    className="size-6 shrink-0"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d={icon} />
                                </svg>
                                <span className="min-w-0 flex-1">
                                    <span className="block font-semibold">{label}</span>
                                    <span className="block text-sm text-zinc-600 [overflow-wrap:anywhere] group-hover:text-blue-700 sm:text-base dark:text-zinc-400 dark:group-hover:text-blue-400">
                                        {value}
                                    </span>
                                </span>
                                {external && (
                                    <span className="grid size-11 shrink-0 place-items-center text-zinc-500 group-hover:text-inherit dark:text-zinc-400">
                                        <svg
                                            aria-hidden="true"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M5 19 19 5M6 5h13v13" />
                                        </svg>
                                    </span>
                                )}
                            </a>
                            {!external && <CopyButton label={label} value={value} />}
                        </li>
                    );
                })}
            </ul>
        </article>
    );
}
