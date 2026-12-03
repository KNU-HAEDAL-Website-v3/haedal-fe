import type {PhotoSlot} from '../data/homeContent';
import {PhotoPlaceholder} from './PhotoPlaceholder';

// A club photo. Until the real image is set (homeContent.ts) it shows the same placeholder as the
// ABOUT HAEDAL photos (PhotoPlaceholder).
export function ClubPhoto({photo, className}: {photo: PhotoSlot; className?: string}) {
    return (
        <span className={className ? `club-photo ${className}` : 'club-photo'}>
            {photo.image ? <img src={photo.image} alt={photo.label} loading="lazy" decoding="async" /> : <PhotoPlaceholder label={photo.label} />}
        </span>
    );
}
