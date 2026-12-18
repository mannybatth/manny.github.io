import Image from 'next/image';
import { REPO_PREFIX } from './constants';

const skills = [
    ['Languages', 'TypeScript, JavaScript, Python, Go, Rust, SQL, Swift, Kotlin, Dart'],
    ['Web and mobile', 'React, Angular, Next.js, Tailwind CSS, Node.js, Express, WebSockets, Flutter, iOS, Android'],
    ['Machine learning', 'PyTorch, Hugging Face Transformers and Datasets, Amazon SageMaker, NLP'],
    ['Applied AI', 'Embeddings, model fine-tuning, LLM integration, RAG, LangChain, Jev (System One)'],
    ['AI tools', 'MCP server development, Claude Code, Cursor, Codex'],
    ['Databases', 'PostgreSQL, MongoDB, Redis, SQLite, Firebase, vector databases'],
    ['Cloud / DevOps', 'AWS, Google Cloud, Vercel, Docker, Podman, OrbStack, CI/CD, Datadog'],
];

export default function AboutMeHome() {
    return (
        <article className="text-pretty">
            <header className="flex flex-col items-center gap-4 text-center sm:flex-row sm:gap-6 sm:text-left">
                <Image
                    src={`${REPO_PREFIX}/images/pic.png`}
                    width={120}
                    height={120}
                    className="size-24 sm:size-[120px]"
                    alt="Manny Singh"
                    priority
                />
                <div>
                    <h1>Manpreet “Manny” Singh</h1>
                    <p className="profile-role">Senior Full-Stack Software Engineer</p>
                </div>
            </header>
            <div className="reading mt-7">
                <p>
                    I’m a creative, product-minded engineer who enjoys shaping an idea as much as building it. I like to
                    understand how people work, where they get stuck, and what a better experience would look like for
                    them.
                </p>
                <p>
                    When I lead a team, I stay involved in the design and the code. I especially enjoy working through
                    technical decisions with other engineers and mentoring teammates as they take on new
                    responsibilities.
                </p>
                <p>
                    Outside of work, I follow the Colts, listen to folk music, and play pickup volleyball. Our weekly
                    games inspired <a href={`${REPO_PREFIX}/projects/joinvb`}>JoinVB</a>.
                </p>
            </div>
            <section className="mt-8 border-t border-[var(--line)] pt-6">
                <h2>Skills</h2>
                <dl className="mt-4 space-y-4">
                    {skills.map(([category, items]) => (
                        <div key={category} className="grid gap-y-1 sm:grid-cols-[9rem_1fr] sm:gap-x-5">
                            <dt className="font-semibold">{category}</dt>
                            <dd className="text-[var(--body)]">{items}</dd>
                        </div>
                    ))}
                </dl>
            </section>
            <section className="mt-8 border-t border-[var(--line)] pt-6">
                <h2>Past Hackathons</h2>

                <ul className="mt-3 list-disc space-y-3 pl-5 marker:text-zinc-500">
                    <li>
                        Grand prize at the{' '}
                        <a
                            href="https://news.cision.com/smartfile/r/smartfile-announces-winners-of-2013-smartfile-platform-bake-off%2Cc9408228"
                            target="_blank"
                        >
                            2013 SmartFile Platform Bake-Off
                        </a>{' '}
                        for creating <a href={`${REPO_PREFIX}/projects/smartclip`}>SmartClip</a>, a Chrome extension for
                        saving excerpts, images, and links from articles.
                    </li>
                    <li>
                        First place at{' '}
                        <a
                            href="https://www.marketscreener.com/quote/stock/ANGI-HOMESERVICES-INC-9431478/news/Angie-List-Team-GlassWorks-Cracks-the-Best-Code-at-Angie-s-List-Inaugural-Hack-Day-18549337/"
                            target="_blank"
                        >
                            Angie’s List Hack Day
                        </a>{' '}
                        for the first <a href={`${REPO_PREFIX}/projects/snapfix`}>Google Glass app for SnapFix</a>.
                    </li>
                    <li>
                        Second place at{' '}
                        <a
                            href="https://web.archive.org/web/20140826211010/https://www.topcoder.com/blog/feedthehack-hackathon/"
                            target="_blank"
                        >
                            Appirio’s FeedTheHack
                        </a>{' '}
                        for <a href={`${REPO_PREFIX}/projects/indy-food-trucks`}>IndyFoodTrucks</a>, an iOS app that
                        helped diners find nearby food trucks in Indianapolis.
                    </li>
                </ul>
            </section>
        </article>
    );
}
