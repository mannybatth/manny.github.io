'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { REPO_PREFIX } from '../../constants';
import type { Project } from '../projects';
import { Icon } from './icons';
import styles from './project.module.css';

const imageUrl = (file: string) => `${REPO_PREFIX}/images/projects/${file}`;

export default function Gallery({ name, images }: { name: string; images: NonNullable<Project['gallery']> }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const swipe = useRef<{ x: number; y: number } | null>(null);
    const [index, setIndex] = useState(0);
    const [file, width, height, alt, caption] = images[index];
    const coverCaption = images[0][4];
    const count = images.length;
    const move = (delta: number) => setIndex((current) => (current + delta + count) % count);

    function show(i: number) {
        setIndex(i);
        dialog.current?.showModal();
    }

    function preview(i: number) {
        const [filename, w, h, description] = images[i];
        const first = i === 0;
        return (
            <a
                key={filename}
                className={first ? styles.cover : undefined}
                href={imageUrl(filename)}
                aria-label={description ? `View ${description}` : `View ${name} image ${i + 1} of ${count}`}
                aria-haspopup="dialog"
                onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    show(i);
                }}
            >
                <Image
                    src={imageUrl(filename)}
                    width={w}
                    height={h}
                    alt={description ?? `${name} image ${i + 1}`}
                    priority={first}
                    style={!first && w > 3 * h ? { objectPosition: 'left center' } : undefined}
                />
            </a>
        );
    }

    return (
        <div id="gallery" className={styles.gallery}>
            {preview(0)}
            {coverCaption && <p className={styles.caption}>{coverCaption}</p>}
            {count > 1 && <div className={styles.previews}>{images.slice(1, 5).map((_, i) => preview(i + 1))}</div>}
            <button className={styles.open} aria-haspopup="dialog" onClick={() => show(0)}>
                <Icon name="expand" size={16} />
                {count === 1 ? 'View image' : `View gallery (${count})`}
            </button>
            <dialog
                ref={dialog}
                aria-label={`${name} gallery`}
                className={styles.viewer}
                onKeyDown={(event) => {
                    if (event.key === 'ArrowLeft') move(-1);
                    if (event.key === 'ArrowRight') move(1);
                }}
            >
                <div className={styles.toolbar}>
                    <span aria-live="polite">
                        {name} · {index + 1} / {count}
                    </span>
                    <a
                        href={imageUrl(file)}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open full-size image in new tab"
                        title="Open full-size image"
                    >
                        <Icon name="external" />
                    </a>
                    <button onClick={() => dialog.current?.close()} aria-label="Close gallery">
                        <Icon name="close" size={22} />
                    </button>
                </div>
                <div
                    className={styles.stage}
                    onTouchStart={({ touches }) => {
                        const start = touches[0];
                        swipe.current = touches.length === 1 ? { x: start.clientX, y: start.clientY } : null;
                    }}
                    onTouchEnd={({ changedTouches }) => {
                        if (!swipe.current) return;
                        const dx = changedTouches[0].clientX - swipe.current.x;
                        const dy = changedTouches[0].clientY - swipe.current.y;
                        swipe.current = null;
                        if (Math.abs(dx) > Math.max(48, Math.abs(dy))) move(dx < 0 ? 1 : -1);
                    }}
                    onClick={(event) => {
                        if (event.target === event.currentTarget) dialog.current?.close();
                    }}
                >
                    <Image
                        key={file}
                        alt={alt ?? `${name} image ${index + 1}`}
                        width={width}
                        height={height}
                        src={imageUrl(file)}
                    />
                </div>
                {caption && (
                    <p className={styles.caption} aria-live="polite">
                        {caption}
                    </p>
                )}
                {count > 1 && (
                    <div className={styles.controls}>
                        <button onClick={() => move(-1)} aria-label="Previous image">
                            <Icon name="previous" size={22} />
                        </button>
                        <button onClick={() => move(1)} aria-label="Next image">
                            <Icon name="next" size={22} />
                        </button>
                    </div>
                )}
            </dialog>
        </div>
    );
}
