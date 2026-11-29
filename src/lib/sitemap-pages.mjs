import { googleTopic } from './topics.mjs';

// 已公开、可索引的非文章页面。无可靠内容更新时间，sitemap 不填写 lastmod。
export const SITEMAP_STATIC_PATHS = Object.freeze([
  '/topics/ai-office/',
  googleTopic.path,
  '/tools/ppt-check/',
  '/assist/',
]);
