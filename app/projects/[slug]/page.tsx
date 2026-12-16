import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { REPO_PREFIX } from '../../constants';
import { projects } from '../projects';
import { Icon, ResourceIcon } from './icons';
import Gallery from './gallery';
import styles from './project.module.css';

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

function ProjectNavigation({ index }: { index: number }) {
    const count = projects.length;
    const previous = projects[(index + count - 1) % count];
    const next = projects[(index + 1) % count];
    return (
        <nav aria-label="Project navigation" className={styles.navigation}>
            <Link href="/projects" className={styles.all}>
                <Icon name="grid" />
                All projects
            </Link>
            <div className={styles.stepper}>
                <Link
                    href={`/projects/${previous.slug}`}
                    title={previous.name}
                    aria-label={`Previous project, ${previous.name}`}
                >
                    <Icon name="previous" />
                </Link>
                <span aria-label={`Project ${index + 1} of ${count}`}>
                    {String(index + 1).padStart(2, '0')} <span>/</span> {count}
                </span>
                <Link href={`/projects/${next.slug}`} title={next.name} aria-label={`Next project, ${next.name}`}>
                    <Icon name="next" />
                </Link>
            </div>
        </nav>
    );
}

export default function ProjectPage({ params }: ProjectPageProps) {
    const project = getProject(params.slug);
    const byline = [project.role, project.years].filter(Boolean).join(' · ').replaceAll(' · ', '\u00a0·\u00a0');
    return (
        <article id="project-detail" className={styles.project}>
            <ProjectNavigation index={projects.indexOf(project)} />
            <div className={styles.columns}>
                <header className={styles.summary}>
                    <h1>{project.name}</h1>
                    <p className={styles.description}>{project.description}</p>
                    {byline && <p className={styles.byline}>{byline}</p>}
                    <ul aria-label="Project links" className={styles.resources}>
                        {project.links.map(([label, href]) => (
                            <li key={href}>
                                {href.startsWith('/') ? (
                                    <Link href={href}>
                                        <ResourceIcon href={href} />
                                        <span>{label}</span>
                                        <Icon name="next" size={16} />
                                    </Link>
                                ) : (
                                    <a href={href} target="_blank" rel="noreferrer">
                                        <ResourceIcon href={href} />
                                        <span>{label}</span>
                                        <Icon name="external" size={16} />
                                    </a>
                                )}
                            </li>
                        ))}
                    </ul>
                </header>
                <div className={styles.content}>
                    <Image
                        src={`${REPO_PREFIX}/images/projects/${project.slug}.svg`}
                        alt=""
                        width={688}
                        height={320}
                        className={styles.cover}
                        priority
                    />
                    {project.gallery && <Gallery key={project.slug} name={project.name} images={project.gallery} />}
                    <div className={styles.story}>
                        {project.story.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>
                </div>
            </div>
        </article>
    );
}
