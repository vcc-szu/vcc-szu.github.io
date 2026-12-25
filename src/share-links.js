export const asset = path => `${import.meta.env.BASE_URL}${String(path ?? '').replace(/^\.\//, '')}`;

export const split = value => String(value ?? '').split(';').map(item => item.trim()).filter(Boolean);

export function namedLinks(label, value) {
  const urls = split(value);
  if (urls.length <= 1) return urls.map(url => ({label, url}));
  return urls.map((url, index) => ({label: `${label} ${index + 1}`, url}));
}

export function cardLinks(paper) {
  return [
    ...namedLinks('Paper', paper.paper_link),
    ...paper.links.filter(link => link.type === 'code').map(link => ({
      label: link.label ? `Code · ${link.label}` : 'Code',
      url: link.url
    })),
    ...paper.links.filter(link => link.type === 'dataset').map(link => ({
      label: link.label ? `Dataset · ${link.label}` : 'Dataset',
      url: link.url
    })),
    ...namedLinks('Demo', paper.demo_link)
  ];
}

export function codeLinks(paper) {
  return (paper.links ?? []).filter(link => link.type === 'code').map(link => ({
    label: link.label ? `Code · ${link.label}` : 'Code',
    url: link.url
  }));
}

export function mobileTargets(paper) {
  const codes = codeLinks(paper);
  return codes.length ? codes : cardLinks(paper);
}

export function formatAuthors(authors) {
  return split(authors).join(', ');
}
