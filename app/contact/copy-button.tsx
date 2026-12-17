'use client';

import { useEffect, useState } from 'react';

export default function CopyButton({ label, value }: { label: string; value: string }) {
    const [message, setMessage] = useState('');
    useEffect(() => {
        if (!message) return;
        const timer = window.setTimeout(() => setMessage(''), 2200);
        return () => window.clearTimeout(timer);
    }, [message]);

    async function copy() {
        try {
            await navigator.clipboard.writeText(value);
            setMessage('Copied');
        } catch {
            setMessage('Select and copy manually');
        }
    }

    const action = 'Copy ' + label.toLowerCase();
    return (
        <div className="relative shrink-0">
            <button
                type="button"
                onClick={copy}
                aria-label={action}
                title={action}
                className="grid size-11 place-items-center rounded-full text-zinc-500 outline-offset-2 hover:bg-zinc-200 hover:text-black focus-visible:outline-blue-500 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
            >
                <svg
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    {message === 'Copied' ? (
                        <path d="m4 12 5 5L20 6" />
                    ) : (
                        <>
                            <rect x="8" y="8" width="13" height="13" rx="2.5" />
                            <path d="M15.5 5V4.5a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2H5" />
                        </>
                    )}
                </svg>
            </button>
            <span
                role="status"
                className="pointer-events-none absolute bottom-full right-0 whitespace-nowrap rounded bg-zinc-900 px-2 py-1 text-xs text-white empty:sr-only dark:bg-white dark:text-black"
            >
                {message && <span className="sr-only">{label} </span>}
                {message}
            </span>
        </div>
    );
}
