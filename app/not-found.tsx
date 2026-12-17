import { REPO_PREFIX } from './constants';

export default function NotFound() {
    return (
        <section className="pt-10 text-center">
            <h1>Page not found</h1>
            <p className="reading mt-4">This page may have moved or the link may be incorrect.</p>
            <a className="mt-4 inline-block py-3 font-medium" href={REPO_PREFIX + '/'}>
                Return home
            </a>
        </section>
    );
}
