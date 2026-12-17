import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navigation from './navigation';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Manny Singh',
    description: 'Senior Full-Stack Software Engineer',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <Navigation />
                <main className="mx-auto max-w-[45rem] px-5 pb-16 pt-7 max-[370px]:px-4">{children}</main>
            </body>
        </html>
    );
}
