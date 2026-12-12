import {readFile, stat} from 'node:fs/promises';
import {awesomeTopics, resourceLabel} from '../src/data.js';
import {readResearchDb} from './research-db.mjs';

const publicRoot = new URL('../public/', import.meta.url);
const assetsRoot = new URL('assets/', publicRoot);

export async function readAwesome() {
 const entries = (await readResearchDb()).filter(entry => entry.links.length);
 const {pinnedTags, ordinaryTags, previewTagCount} = JSON.parse(await readFile(new URL('../data/awesome_filters.json', import.meta.url), 'utf8'));
 if (!Array.isArray(pinnedTags) || !Array.isArray(ordinaryTags) || !Number.isSafeInteger(previewTagCount) || previewTagCount < 0) {
  throw new Error('Expected pinnedTags, ordinaryTags, and a nonnegative previewTagCount in awesome_filters.json');
 }
 const configuredTags = [...pinnedTags, ...ordinaryTags];
 if (!configuredTags.every(nonempty) || new Set(configuredTags.map(tag => tag.toLowerCase())).size !== configuredTags.length) {
  throw new Error('Expected unique, nonempty tag names in awesome_filters.json');
 }
 const allowedTags = new Set(configuredTags);

 for (const entry of entries) {
  const {title, topic, image, tags, links} = entry;
  if (!awesomeTopics.includes(topic)) throw new Error(`Expected one Awesome topic for ${title}`);
  const preview = nonempty(image) && image.startsWith('assets/') ? new URL(image, publicRoot) : null;
  if (!preview?.href.startsWith(assetsRoot.href) || !(await stat(preview).catch(() => null))?.isFile()) {
   throw new Error(`Missing or invalid preview image for ${title}`);
  }
  if (!Array.isArray(tags) || !tags.every(tag => allowedTags.has(tag)) || new Set(tags).size !== tags.length) {
   throw new Error(`Invalid or duplicate tags for ${title}`);
  }
  const urls = new Set();
  const labels = new Set();
  for (const link of links) {
   if (!['code', 'dataset'].includes(link.type) || !nonempty(link.url) || !/^https?:\/\//i.test(link.url)
     || !URL.canParse(link.url) || (link.label !== undefined && !nonempty(link.label))) {
    throw new Error(`Invalid Code or Dataset link for ${title}`);
   }
   const url = new URL(link.url).href;
   const label = resourceLabel(link).toLowerCase();
   if (urls.has(url) || labels.has(label)) throw new Error(`Duplicate URL or resource label for ${title}`);
   urls.add(url);
   labels.add(label);
  }
 }
 return entries;
}

function nonempty(value) {
 return typeof value === 'string' && value.trim().length > 0;
}
