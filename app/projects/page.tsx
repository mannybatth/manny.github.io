import Image from 'next/image';
import { REPO_PREFIX } from '../constants';
import { projects } from './projects';

export const metadata = { title: 'Projects · Manny Singh' };

export default function Projects() {
    return (
        <div>
            <h1 className="mb-7">Projects</h1>
            <ul id="project-grid" className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map(({ slug, name, description }, index) => (
                    <li key={slug}>
                        <a
                            href={`${REPO_PREFIX}/projects/${slug}`}
                            className="group block h-full rounded-lg text-inherit outline-offset-4 hover:no-underline"
                        >
                            <Image
                                src={`${REPO_PREFIX}/images/projects/${slug}.svg`}
                                width={688}
                                height={320}
                                className="w-full rounded-xl"
                                alt=""
                                priority={index < 3}
                            />
                            <h2 className="mt-3 text-xl leading-tight group-hover:underline">{name}</h2>
                            <p className="mt-1.5 text-pretty text-[0.9375rem] leading-[1.5] text-[color:var(--muted)]">
                                {description}
                            </p>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
