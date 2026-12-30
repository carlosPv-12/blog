import { feed } from '../../lib/feed';
export const GET = (context) => feed('en', context.site);
