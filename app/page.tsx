import Image from 'next/image';
import { REPO_PREFIX } from './constants';

export default function AboutMeHome() {
    return (
        <article className="px-5 pb-10 text-pretty [&_a]:text-blue-700 dark:[&_a]:text-blue-400">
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
                    <h1 className="text-[clamp(1.5rem,7.4vw,2.25rem)] font-semibold tracking-tight">
                        Manpreet “Manny” Singh
                    </h1>
                    <p className="mt-1 text-base text-zinc-600 sm:text-xl dark:text-zinc-300">
                        Senior Full-Stack Software Engineer
                    </p>
                </div>
            </header>
            <div className="mt-7 space-y-4 text-[1.0625rem] leading-7 text-zinc-800 dark:text-zinc-200">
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
            <section className="mt-8 border-t border-zinc-300 pt-6 dark:border-zinc-800">
                <h2 className="font-semibold tracking-tight">Skills</h2>
                <ul className="mt-3 space-y-2">
                    <li>
                        <strong>Web and mobile</strong> · Angular, React, Next.js, Node.js, iOS, Android
                    </li>
                    <li>
                        <strong>Languages</strong> · TypeScript, JavaScript, Python, Swift, Objective-C, Java, C#, SQL
                    </li>
                    <li>
                        <strong>Cloud and data</strong> · AWS, Google Cloud, Firebase, PostgreSQL, MongoDB
                    </li>
                    <li>
                        <strong>AI and tools</strong> · Machine learning, Amazon SageMaker, embedding models, LLM
                        integration, OpenAI, Vertex AI, Model Context Protocol (MCP), Cursor, Claude Code, Codex
                    </li>
                </ul>
            </section>
            <section className="mt-8 border-t border-zinc-300 pt-6 dark:border-zinc-800">
                <h2 className="font-semibold tracking-tight">Past Hackathons</h2>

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
