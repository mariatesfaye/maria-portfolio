export const THEME_STORAGE_KEY = "theme"

export type Theme = "light" | "dark"

/** Default to dark when nothing is stored — matches the site’s black-first look. */
export const themeInitScript = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var s=localStorage.getItem(k);var t=s==="light"||s==="dark"?s:"dark";var r=document.documentElement;r.classList.add("js");r.setAttribute("data-theme",t);r.style.colorScheme=t;}catch(e){document.documentElement.classList.add("js");document.documentElement.setAttribute("data-theme","dark");}})();`

export function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)
    if (value === "light" || value === "dark") return value
    return null
  } catch {
    return null
  }
}

export function systemTheme(): Theme {
  return "dark"
}

export function resolveTheme(): Theme {
  return readStoredTheme() ?? "dark"
}

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme)
  document.documentElement.style.colorScheme = theme
  window.dispatchEvent(new CustomEvent<Theme>("themechange", { detail: theme }))
}

export function persistTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Private browsing can reject storage. The theme still applies for this visit.
  }
  applyTheme(theme)
}

export function toggleTheme(): Theme {
  const next = resolveTheme() === "dark" ? "light" : "dark"
  persistTheme(next)
  return next
}
