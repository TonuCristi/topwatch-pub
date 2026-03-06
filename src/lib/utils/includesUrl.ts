export function includesUrl(url: string, routes: string[]) {
  for (const route of routes) {
    const checked = url.startsWith(route);

    if (checked) {
      return checked;
    }
  }

  return false;
}
