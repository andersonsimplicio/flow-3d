globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'brand-navy': '#0B2D6B',
        'brand-gold': '#F59E0B',
        'brand-crimson': '#DC2626',
        'brand-emerald': '#16A34A',
        'brand-cobalt': '#1D4ED8',
        'dark-primary': '#63DCFF',
        'dark-on-primary': '#07111F',
        'dark-primary-container': '#173556',
        'dark-on-primary-container': '#EDF7FF',
        'dark-secondary': '#FF8A1C',
        'dark-on-secondary': '#07111F',
        'dark-secondary-container': '#FF8A1C',
        'dark-on-secondary-container': '#07111F',
        'dark-tertiary': '#73F1BD',
        'dark-on-tertiary': '#07111F',
        'dark-tertiary-container': '#0F2239',
        'dark-on-tertiary-container': '#73F1BD',
        'dark-error': '#FF9E98',
        'dark-on-error': '#07111F',
        'dark-error-container': '#5A1818',
        'dark-on-error-container': '#FFDAD6',
        'dark-background': '#07111F',
        'dark-on-background': '#EDF7FF',
        'dark-surface': '#07111F',
        'dark-surface-dim': '#050C17',
        'dark-surface-bright': '#173556',
        'dark-surface-container-lowest': '#050C17',
        'dark-surface-container-low': '#0C1D34',
        'dark-surface-container': '#0F2239',
        'dark-surface-container-high': '#173556',
        'dark-surface-container-highest': '#1E426B',
        'dark-on-surface': '#EDF7FF',
        'dark-surface-variant': '#173556',
        'dark-on-surface-variant': '#A9BFD4',
        'dark-outline': '#63DCFF',
        'dark-outline-variant': '#325D84'
      },
      borderRadius: {
        'sm': '4px', 'DEFAULT': '8px', 'md': '12px', 'lg': '16px', 'xl': '24px', 'full': '9999px'
      },
      spacing: {
        'gutter-xs': '4px', 'gutter-sm': '8px', 'gutter-md': '16px',
        'gutter-lg': '24px', 'gutter-xl': '32px', 'section': '48px', 'page-margin': '32px'
      },
      fontFamily: {
        'display': ['"Red Hat Display"', 'system-ui', '-apple-system', 'sans-serif'],
        'headline': ['"Red Hat Display"', 'system-ui', '-apple-system', 'sans-serif'],
        'title': ['"Red Hat Display"', 'system-ui', '-apple-system', 'sans-serif'],
        'body': ['"Commissioner"', 'system-ui', '-apple-system', 'sans-serif'],
        'label': ['"Commissioner"', 'system-ui', '-apple-system', 'sans-serif']
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.5px', fontWeight: '800' }],
        'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-md': ['24px', { lineHeight: '32px', letterSpacing: '0px', fontWeight: '700' }],
        'title-lg': ['20px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '700' }],
        'body-lg': ['18px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['14px', { lineHeight: '20px', letterSpacing: '0.25px', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.5px', fontWeight: '500' }]
      },
      transitionDuration: {
        'state-change': '150ms', 'camera-zoom': '650ms', 'surface-enter': '300ms'
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'camera-zoom': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)'
      }
    }
  }
};