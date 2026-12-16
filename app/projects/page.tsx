import Image from 'next/image';
import Link from 'next/link';
import { REPO_PREFIX } from '../constants';
import { recentProjects } from './recent';

export const metadata = { title: 'Projects · Manny Singh' };

const earlierProjects = [
    ['lanschool', 'LanSchool', 'Classroom Management Solution', 'lanschool-thumb.jpg'],
    ['airstack', 'Airstack', 'Tech Stack Management', 'airstack-thumb.jpg'],
    ['yikes-guest', 'yikes Guest App', 'Mobile Key Access Solution', 'yikes-guest-app-thumb.png'],
    ['yikes-staff', 'yikes Staff App', 'Management App for yikes', 'yikes-staff-app-thumb.png'],
    ['coursenetworking', 'CourseNetworking iOS', 'LMS + MOOC Social Platform', 'cn-thumb.png'],
    ['snapfix', 'Google Glass SnapFix', 'App for Google Glass', 'snapfix-thumb.png'],
    ['burn-journey', 'Burn Journey', 'Educational App for Kids', 'burn-journey-thumb.png'],
    ['panda-toss', 'PandaToss', 'iOS Game', 'panda-toss-thumb.png'],
    ['indy-food-trucks', 'IndyFoodTrucks', 'iOS App', 'indy-food-truck-thumb.png'],
    ['smartclip', 'SmartClip', 'Chrome Extension', 'smartclip-thumb.jpg'],
    ['autopi', 'AutoPi', 'Home Automation System', 'auto-pi-1.png'],
];

export default function Projects() {
    return (
        <div className="px-4 pb-12">
            <h1 className="mb-6 font-semibold tracking-tight">Recent projects</h1>
            <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2">
                {recentProjects.map(({ slug, name, description }, index) => (
                    <Link key={slug} href={`/projects/${slug}`} className="group text-inherit hover:no-underline">
                        <Image
                            src={`${REPO_PREFIX}/images/projects/${slug}.svg`}
                            width={688}
                            height={320}
                            className="w-full rounded-lg"
                            alt=""
                            priority={index < 2}
                        />
                        <h2 className="mt-3 text-xl font-semibold tracking-tight group-hover:underline">{name}</h2>
                        <p className="mt-1 text-sm leading-5 text-neutral-600 dark:text-neutral-300">{description}</p>
                    </Link>
                ))}
            </div>
            <h2 className="mt-12 mb-6 font-semibold tracking-tight">Earlier projects</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6">
                {earlierProjects.map(([slug, name, description, image]) => (
                    <Link key={slug} href={`/projects/${slug}`} className="group text-inherit hover:no-underline">
                        <Image
                            src={`${REPO_PREFIX}/images/projects/${image}`}
                            width={200}
                            height={200}
                            className={`aspect-square w-full rounded-lg object-contain ${
                                slug === 'autopi' ? 'bg-[#17334d] p-5' : ''
                            }`}
                            alt=""
                        />
                        <h3 className="mt-2 break-words font-medium group-hover:underline">{name}</h3>
                        <p className="text-sm text-neutral-600 dark:text-neutral-300">{description}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
