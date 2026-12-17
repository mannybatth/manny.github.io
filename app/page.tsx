import Image from 'next/image';
import { REPO_PREFIX } from './constants';

export default function AboutMeHome() {
    return (
        <div className="flex flex-col px-4 space-y-8 sm:space-x-8 sm:flex-row pb-10">
            <div className="flex-none flex justify-center">
                <div>
                    <Image src={`${REPO_PREFIX}/images/pic.png`} width={145} height={145} alt="Manny" />
                </div>
            </div>
            <div className="flex-1">
                <h1>Manpreet “Manny” Singh</h1>
                <h3>Full Stack Software Engineer</h3>

                <div className="mt-5 space-y-4 leading-6">
                    <p>
                        Self-proclaimed hacker junkie. Hackathon enthusiast. Creative engineer with a focus on design.
                        Colts fan. Lover of folk music. Favorite language is Swift. Apple & Tesla fanboy.
                    </p>

                    <p>
                        I love bringing ideas to life. I have a passion for creating any kind of software, large or
                        small, that helps improve people’s lives. Always hungry to learn about new technology and better
                        ways to do things. In today’s world, technology is the center of success and progress.
                        Technology done right can be powerful for an individual or business.
                    </p>
                </div>
                <br />
                <h2>Skills</h2>
                <ul className="mt-2 space-y-1">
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
                <br />
                <h2>Past Hackathons</h2>

                <ul className="mt-2 space-y-2 list-disc list-inside sm:list-outside">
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
            </div>
        </div>
    );
}
