import {readFile, stat} from 'node:fs/promises';
import {awesomeTopics, resourceLabel} from '../src/data.js';

const publicRoot = new URL('../public/', import.meta.url);
const assetsRoot = new URL('assets/', publicRoot);

export async function readAwesome() {
 const entries = JSON.parse(await readFile(new URL('../data/awesome.json', import.meta.url), 'utf8'));
 if (!Array.isArray(entries)) throw new Error('Awesome data must be an array of resources');
 const {pinnedTags, ordinaryTags, previewTagCount} = JSON.parse(await readFile(new URL('../data/awesome_filters.json', import.meta.url), 'utf8'));
 if (!Array.isArray(pinnedTags) || !Array.isArray(ordinaryTags) || !Number.isSafeInteger(previewTagCount) || previewTagCount < 0) {
  throw new Error('Expected pinnedTags, ordinaryTags, and a nonnegative previewTagCount in awesome_filters.json');
 }
 const configuredTags = [...pinnedTags, ...ordinaryTags];
 if (!configuredTags.every(nonempty) || new Set(configuredTags.map(tag => tag.toLowerCase())).size !== configuredTags.length) {
  throw new Error('Expected unique, nonempty tag names in awesome_filters.json');
 }
 const allowedTags = new Set(configuredTags);

 const ids = new Set();
 for (const entry of entries) {
  const {id, title, description, topic, time, image, tags, links} = entry;
  if (!nonempty(id) || ids.has(id)) throw new Error(`Missing or duplicate Awesome ID: ${id}`);
  ids.add(id);

  if (!nonempty(title) || !nonempty(description)) throw new Error(`Missing title or description for ${id}`);
  if (!awesomeTopics.includes(topic)) throw new Error(`Expected one Awesome topic for ${title}`);
  if (!validTime(time)) throw new Error(`Expected a year or ISO date for ${title}`);
  const preview = nonempty(image) && image.startsWith('assets/') ? new URL(image, publicRoot) : null;
  if (!preview?.href.startsWith(assetsRoot.href) || !(await stat(preview).catch(() => null))?.isFile()) {
   throw new Error(`Missing or invalid preview image for ${title}`);
  }
  if (!Array.isArray(tags) || !tags.every(tag => allowedTags.has(tag)) || new Set(tags).size !== tags.length) {
   throw new Error(`Invalid or duplicate tags for ${title}`);
  }
  if (!Array.isArray(links) || !links.length) throw new Error(`No Code or Dataset links for ${title}`);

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

function validTime(time) {
 if (typeof time !== 'string' || !/^\d{4}(?:-\d{2}-\d{2})?$/.test(time)) return false;
 const date = new Date(time);
 return Number.isFinite(date.getTime()) && date.toISOString().startsWith(time);
}
