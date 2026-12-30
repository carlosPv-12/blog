import { feed } from '../lib/feed';
export const GET = (context) => feed('es', context.site);
