// Norck Theme Switcher
(function() {
    const THEMES = {
        "norck-dark":     { label: "Norck Dark",     vars: { "--norck-navbar-bg": "#0f2137", "--norck-navbar-border": "#1a3a5c", "--norck-navbar-text": "#c9d8e8", "--norck-sidebar-bg": "#0f2137", "--norck-sidebar-border": "#1a3a5c", "--norck-sidebar-text": "#8fa8c3", "--norck-sidebar-hover-bg": "rgba(232,65,122,0.10)", "--norck-sidebar-hover-text": "#c9d8e8", "--norck-sidebar-active-bg": "rgba(232,65,122,0.15)", "--norck-sidebar-active-text": "#e8417a", "--norck-sidebar-active-border": "#e8417a", "--norck-accent": "#e8417a", "--norck-accent-hover": "#c4305f", "--norck-page-title": "#0f2137", "--norck-list-hover": "#f0f5ff", "--norck-card-border": "#e2eaf2" } },
        "norck-light":    { label: "Norck Light",    vars: { "--norck-navbar-bg": "#ffffff", "--norck-navbar-border": "#e2eaf2", "--norck-navbar-text": "#0f2137", "--norck-sidebar-bg": "#f5f7fa", "--norck-sidebar-border": "#e2eaf2", "--norck-sidebar-text": "#4a5568", "--norck-sidebar-hover-bg": "rgba(232,65,122,0.08)", "--norck-sidebar-hover-text": "#0f2137", "--norck-sidebar-active-bg": "rgba(232,65,122,0.12)", "--norck-sidebar-active-text": "#e8417a", "--norck-sidebar-active-border": "#e8417a", "--norck-accent": "#e8417a", "--norck-accent-hover": "#c4305f", "--norck-page-title": "#0f2137", "--norck-list-hover": "#fff0f5", "--norck-card-border": "#e2eaf2" } },
        "ocean-blue":     { label: "Ocean Blue",     vars: { "--norck-navbar-bg": "#0a2540", "--norck-navbar-border": "#163d60", "--norck-navbar-text": "#b8d4f0", "--norck-sidebar-bg": "#0d3055", "--norck-sidebar-border": "#163d60", "--norck-sidebar-text": "#7aadce", "--norck-sidebar-hover-bg": "rgba(56,178,255,0.10)", "--norck-sidebar-hover-text": "#c8e6ff", "--norck-sidebar-active-bg": "rgba(56,178,255,0.18)", "--norck-sidebar-active-text": "#38b2ff", "--norck-sidebar-active-border": "#38b2ff", "--norck-accent": "#38b2ff", "--norck-accent-hover": "#1a99e8", "--norck-page-title": "#0a2540", "--norck-list-hover": "#e8f4ff", "--norck-card-border": "#d0e8f8" } },
        "charcoal":       { label: "Charcoal",       vars: { "--norck-navbar-bg": "#1e1e2e", "--norck-navbar-border": "#2d2d3f", "--norck-navbar-text": "#cdd6f4", "--norck-sidebar-bg": "#181825", "--norck-sidebar-border": "#2d2d3f", "--norck-sidebar-text": "#7f849c", "--norck-sidebar-hover-bg": "rgba(232,65,122,0.10)", "--norck-sidebar-hover-text": "#cdd6f4", "--norck-sidebar-active-bg": "rgba(232,65,122,0.15)", "--norck-sidebar-active-text": "#e8417a", "--norck-sidebar-active-border": "#e8417a", "--norck-accent": "#e8417a", "--norck-accent-hover": "#c4305f", "--norck-page-title": "#1e1e2e", "--norck-list-hover": "#fff0f5", "--norck-card-border": "#e2e2e2" } },
        "forest-green":   { label: "Forest Green",   vars: { "--norck-navbar-bg": "#1a2f1a", "--norck-navbar-border": "#2d4a2d", "--norck-navbar-text": "#b8d4b8", "--norck-sidebar-bg": "#1a2f1a", "--norck-sidebar-border": "#2d4a2d", "--norck-sidebar-text": "#7aad7a", "--norck-sidebar-hover-bg": "rgba(74,180,74,0.10)", "--norck-sidebar-hover-text": "#c8e6c8", "--norck-sidebar-active-bg": "rgba(74,180,74,0.18)", "--norck-sidebar-active-text": "#4ab44a", "--norck-sidebar-active-border": "#4ab44a", "--norck-accent": "#4ab44a", "--norck-accent-hover": "#38963a", "--norck-page-title": "#1a2f1a", "--norck-list-hover": "#f0fff0", "--norck-card-border": "#d0e8d0" } },
        "corporate-red":  { label: "Corporate Red",  vars: { "--norck-navbar-bg": "#ffffff", "--norck-navbar-border": "#f0d0d0", "--norck-navbar-text": "#2d1515", "--norck-sidebar-bg": "#fafafa", "--norck-sidebar-border": "#f0d0d0", "--norck-sidebar-text": "#7a4a4a", "--norck-sidebar-hover-bg": "rgba(210,38,48,0.08)", "--norck-sidebar-hover-text": "#2d1515", "--norck-sidebar-active-bg": "rgba(210,38,48,0.12)", "--norck-sidebar-active-text": "#d22630", "--norck-sidebar-active-border": "#d22630", "--norck-accent": "#d22630", "--norck-accent-hover": "#a81d25", "--norck-page-title": "#2d1515", "--norck-list-hover": "#fff5f5", "--norck-card-border": "#f0d0d0" } }
    };

    const STORAGE_KEY = 'norck_selected_theme';
    const DEFAULT = 'norck-dark';

    function applyTheme(key) {
        const theme = THEMES[key];
        if (!theme) return;
        const root = document.documentElement;
        Object.entries(theme.vars).forEach(([prop, val]) => {
            root.style.setProperty(prop, val);
        });
        localStorage.setItem(STORAGE_KEY, key);
        const sel = document.getElementById('norck-theme-select');
        if (sel) sel.value = key;
    }

    function buildSwitcher() {
        if (document.getElementById('norck-theme-switcher')) return;
        const wrap = document.createElement('div');
        wrap.id = 'norck-theme-switcher';

        const icon = document.createElement('span');
        icon.textContent = '🎨';

        const sel = document.createElement('select');
        sel.id = 'norck-theme-select';
        Object.entries(THEMES).forEach(([key, t]) => {
            const opt = document.createElement('option');
            opt.value = key;
            opt.textContent = t.label;
            sel.appendChild(opt);
        });
        sel.value = localStorage.getItem(STORAGE_KEY) || DEFAULT;
        sel.addEventListener('change', e => applyTheme(e.target.value));

        wrap.appendChild(icon);
        wrap.appendChild(sel);
        document.body.appendChild(wrap);
    }

    // Apply immediately on load
    const saved = localStorage.getItem(STORAGE_KEY) || DEFAULT;
    applyTheme(saved);

    // Build switcher after desk loads
    if (typeof frappe !== 'undefined') {
        frappe.after_ajax(() => setTimeout(buildSwitcher, 800));
    } else {
        document.addEventListener('DOMContentLoaded', () => setTimeout(buildSwitcher, 800));
    }
})();
