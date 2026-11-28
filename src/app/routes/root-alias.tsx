import { data, redirect, type LoaderFunctionArgs } from 'react-router';
import { overviewUrl, ROOT_ALIASES } from '../../core/constants';

/** Legacy entry pages /en.html, /ru.html, /ua.html → overview of that language (hard rule 1). */
export function loader({ params }: LoaderFunctionArgs) {
  const lang = ROOT_ALIASES.find((a) => params.alias === `${a}.html`);
  if (!lang) throw data(null, { status: 404 });
  throw redirect(overviewUrl(lang), 301);
}

export default function RootAlias() {
  return null;
}
