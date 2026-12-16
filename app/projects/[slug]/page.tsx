import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { REPO_PREFIX } from '../../constants';
import { recentProjects } from '../recent';

export const dynamicParams = false;
export function generateStaticParams() {
    return recentProjects.map(({ slug }) => ({ slug }));
}

type ProjectPageProps = { params: { slug: string } };

function getProject(slug: string) {
    return recentProjects.find((project) => project.slug === slug) ?? notFound();
}

export function generateMetadata({ params }: ProjectPageProps) {
    const project = getProject(params.slug);
    return { title: project.name + ' · Manny Singh', description: project.description };
}

export default function ProjectPage({ params }: ProjectPageProps) {
    const project = getProject(params.slug);
    return (
        <article className="px-4 pb-12">
            <header className="space-y-2">
                <h1 className="font-semibold tracking-tight">{project.name}</h1>
                <p className="text-lg">{project.description}</p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {project.role} · {project.years}
                </p>
            </header>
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
            <div className="mt-7 flex justify-between border-t border-neutral-300 pt-5 dark:border-neutral-700">
                <Link className="dark:text-blue-400" href="/projects">
                    ← All projects
                </Link>
                {project.website && (
                    <a className="dark:text-blue-400" href={project.website}>
                        Visit {project.name} ↗
                    </a>
                )}
            </div>
        </article>
    );
}
