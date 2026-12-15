import {useEffect, useState} from 'react';
import {readStorage, writeStorage} from '../lib/storage';

export type Theme = 'dark' | 'light';

const THEME_KEY = 'haedal-theme';

export function useSiteTheme() {
    const [theme, setTheme] = useState<Theme>(() => readStorage<Theme>(THEME_KEY, 'dark') === 'light' ? 'light' : 'dark');

    useEffect(() => {
        writeStorage(THEME_KEY, theme);
    }, [theme]);

    const toggleTheme = () => setTheme(current => current === 'light' ? 'dark' : 'light');
    return [theme, toggleTheme] as const;
}
