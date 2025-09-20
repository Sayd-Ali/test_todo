export const theme = {
    colors: {
        bg: '#0b0c10',
        surface: '#15171c',
        text: '#e6e6e6',
        muted: '#a0a4ad',
        border: '#272a31',
        primary: '#3b82f6',
        ok: '#16a34a',
        danger: '#ef4444',
        overlay: 'rgba(0,0,0,.5)',
    },
    radius: {
        md: '10px',
        lg: '12px',
        pill: '999px',
    },
    shadow: {
        card: '0 4px 12px rgba(0,0,0,.15)',
    },
    spacing: (n: number) => `${n * 4}px`,
    z: {
        header: 10,
        modal: 1000,
    },
    layout: {
        container: '1100px',
    }
};

export type AppTheme = typeof theme;
