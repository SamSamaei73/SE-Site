// Retire only the appearance preferences written by earlier versions.
try {
  localStorage.removeItem('se.theme');
  sessionStorage.removeItem('se.theme.override');
} catch { /* Storage can be disabled. The fixed palette is applied in HTML. */ }
