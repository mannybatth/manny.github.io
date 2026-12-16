import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { REPO_PREFIX } from '../../constants';
import { projects } from '../projects';

export const dynamicParams = false;
export function generateStaticParams() {
    return projects.map(({ slug }) => ({ slug }));
}

type ProjectPageProps = { params: { slug: string } };

function getProject(slug: string) {
    return projects.find((project) => project.slug === slug) ?? notFound();
}

export function generateMetadata({ params }: ProjectPageProps) {
    const project = getProject(params.slug);
    return { title: project.name + ' · Manny Singh', description: project.description };
}

export default function ProjectPage({ params }: ProjectPageProps) {
    const project = getProject(params.slug);
    const byline = [project.role, project.years].filter(Boolean).join(' · ');
    return (
        <article className="px-4 pb-12">
            <header className="space-y-2">
                <h1 className="font-semibold tracking-tight">{project.name}</h1>
                <p className="text-lg">{project.description}</p>
                {byline && <p className="text-sm text-neutral-600 dark:text-neutral-400">{byline}</p>}
            </header>
            <ul aria-label="Project links" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                {project.links.map(([label, href]) => (
                    <li key={href}>
                        {href.startsWith('/') ? (
                            <Link className="dark:text-blue-400" href={href}>
                                {label} <span aria-hidden="true">→</span>
                            </Link>
                        ) : (
                            <a className="dark:text-blue-400" href={href} target="_blank" rel="noreferrer">
                                {label} <span aria-hidden="true">↗</span>
                            </a>
                        )}
                    </li>
                ))}
                {project.gallery && project.gallery.length > 1 && (
                    <li>
                        <a href="#gallery" className="dark:text-blue-400">
                            View gallery <span aria-hidden="true">↓</span>
                        </a>
                    </li>
                )}
            </ul>
            <Image
                src={`${REPO_PREFIX}/images/projects/${project.slug}.svg`}
                alt=""
                width={688}
                height={320}
                className="my-6 w-full rounded-lg"
                priority
            />
            <div className="space-y-4 leading-relaxed">
                {project.story.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}
            </div>
            {project.gallery && (
                <div
                    id="gallery"
                    className={`mt-8 scroll-mt-5 grid items-start gap-5 ${
                        project.columns === 2 ? 'sm:grid-cols-2' : ''
                    }`}
                >
                    {project.gallery.map(([file, width, height], index) => {
                        const src = `${REPO_PREFIX}/images/projects/${file}`;
                        return (
                            <a
                                key={file}
                                href={src}
                                target="_blank"
                                rel="noreferrer"
                                className={`rounded-lg outline-offset-4 ${
                                    project.slug === 'autopi' ? 'bg-[#17334d] p-8' : ''
                                }`}
                            >
                                <Image
                                    src={src}
                                    width={width}
                                    height={height}
                                    alt={`Open ${project.name} image ${index + 1} at full size`}
                                    className="mx-auto h-auto rounded-lg"
                                />
                            </a>
                        );
                    })}
                </div>
            )}
            <div className="mt-7 border-t border-neutral-300 pt-5 dark:border-neutral-700">
                <Link className="dark:text-blue-400" href="/projects">
                    ← All projects
                </Link>
            </div>
        </article>
    );
}
