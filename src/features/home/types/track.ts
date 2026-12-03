export interface Track {
    name: string;
    tagline: string;
    /** Cover photo filling the card; the shared photo placeholder until it is set. */
    image?: string;
    /** CSS object-position for the cover (defaults to center). */
    imagePosition?: string;
    /** Weekdays the track meets, e.g. 'MON, WED'. */
    days: string;
    /** Card tint for the expanding track rail. */
    color: string;
}
