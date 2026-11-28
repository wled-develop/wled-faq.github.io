import { NotFound } from '../components/NotFound';

export const meta = () => [{ title: '404 – WLED FAQ' }, { name: 'robots', content: 'noindex' }];

export default function NotFoundPage() {
  return <NotFound />;
}
