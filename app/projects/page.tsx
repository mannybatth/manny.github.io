import Image from 'next/image';
import Link from 'next/link';
import { REPO_PREFIX } from '../constants';
import { projects } from './projects';

export const metadata = { title: 'Projects · Manny Singh' };

export default function Projects() {
    return (
        <div className="px-5 pb-12">
            <h1 className="mb-7 font-semibold tracking-tight">Projects</h1>
            <ul id="project-grid" className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map(({ slug, name, description }, index) => (
                    <li key={slug}>
                        <Link
                            href={`/projects/${slug}`}
                            className="group block h-full rounded-lg text-inherit outline-offset-4 hover:no-underline"
                        >
                            <Image
                                src={`${REPO_PREFIX}/images/projects/${slug}.svg`}
                                width={688}
                                height={320}
                                className="w-full rounded-lg"
                                alt=""
                                priority={index < 3}
                            />
                            <h2 className="mt-3 text-xl font-semibold tracking-tight group-hover:underline">{name}</h2>
                            <p className="mt-1 text-sm leading-5 text-neutral-600 dark:text-neutral-300">
                                {description}
                            </p>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
