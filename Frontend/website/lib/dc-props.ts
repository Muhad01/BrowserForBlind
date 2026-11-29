import { cookies } from 'next/headers';

export type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/**
 * Query-string overrides for the design's preview states, e.g.
 * `/dashboard?voiceState=speaking`, `/confirm?action=purchase`, `/?theme=dark`.
 */
export async function designProps(searchParams: SearchParams) {
  const params = await searchParams;
  const props: Record<string, string | boolean> = {};
  // Theme mirrored into a cookie by the client, so the server renders the right theme on a full reload.
  const saved = (await cookies()).get('cight-theme')?.value;
  if (saved === 'dark' || saved === 'light') props.serverTheme = saved;
  for (const [key, raw] of Object.entries(params)) {
    const value = Array.isArray(raw) ? raw[0] : raw;
    if (value === undefined) continue;
    props[key] = value === 'true' ? true : value === 'false' ? false : value;
  }
  return props;
}
