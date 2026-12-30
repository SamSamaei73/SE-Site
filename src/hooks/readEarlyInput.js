// Prerendered fields can be filled in before React hydrates them. React keeps the
// text on screen but never sees a change event, so its state stays empty. Call this
// once on mount to pick those values up. Fields use the id `${id}-${name}`.
export function readEarlyInput(id, names) {
  const early = {};
  for (const name of names) {
    const field = document.getElementById(`${id}-${name}`);
    const value = field?.type === 'checkbox' ? field.checked : field?.value;
    if (value) early[name] = value;
  }
  return early;
}
