export const asset = path => `${import.meta.env.BASE_URL}${String(path ?? '').replace(/^\.\//, '')}`;

export const split = value => String(value ?? '').split(';').map(item => item.trim()).filter(Boolean);

export function namedLinks(label, value) {
  const urls = split(value);
  if (urls.length <= 1) return urls.map(url => ({label, url}));
  return urls.map((url, index) => ({label: `${label} ${index + 1}`, url}));
}

function resourceLinks(paper) {
  return [
    ...(paper.links ?? []).filter(link => link.type === 'code').map(link => ({
      label: link.label ? `Code · ${link.label}` : 'Code',
      url: link.url
    })),
    ...(paper.links ?? []).filter(link => link.type === 'dataset').map(link => ({
      label: link.label ? `Dataset · ${link.label}` : 'Dataset',
      url: link.url
    })),
    ...namedLinks('Demo', paper.demo_link)
  ];
}

export function cardLinks(paper) {
  return [
    ...namedLinks('Paper', paper.paper_link),
    ...resourceLinks(paper)
  ];
}

export function mobileTargets(paper) {
  const links = resourceLinks(paper);
  return links.length ? links : namedLinks('Paper', paper.paper_link);
}

export function hasDataset(paper) {
  return (paper.links ?? []).some(link => link.type === 'dataset');
}

export function formatAuthors(authors) {
  return split(authors).join(', ');
}
