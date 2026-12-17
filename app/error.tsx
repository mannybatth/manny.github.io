'use client';

import { useEffect } from 'react';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <section className="pt-10 text-center">
            <h1>Something went wrong</h1>
            <p className="reading mt-4">The page couldn’t load.</p>
            <button
                type="button"
                className="mt-4 py-3 font-medium text-[color:var(--link)] underline-offset-4 hover:underline"
                onClick={reset}
            >
                Try again
            </button>
        </section>
    );
}
