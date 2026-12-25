export const keywordSearchPrefix = 'keywords:';

export function parseSearchQuery(rawQuery) {
  const input = String(rawQuery ?? '').toLowerCase().trim();
  const keywordOnly = input.startsWith(keywordSearchPrefix);
  const query = (keywordOnly ? input.slice(keywordSearchPrefix.length) : input).trim().replace(/\s+/g, ' ');
  return {
    raw: String(rawQuery ?? '').trim(),
    query,
    words: query ? query.split(' ') : [],
    keywordOnly
  };
}

function searchFields(paper, keywordOnly) {
  if (keywordOnly) return paper.keywords ?? [];
  return [
    paper.title,
    paper.authors,
    paper.abstract,
    paper.description,
    paper.venue,
    paper.venueAbbreviation,
    paper.year,
    paper.domain,
    paper.abbreviation,
    ...(paper.keywords ?? [])
  ];
}

export function searchPapers(papers, rawQuery) {
  const parsed = parseSearchQuery(rawQuery);
  if (!parsed.query) return papers.slice();
  return papers.filter(paper => {
    const text = searchFields(paper, parsed.keywordOnly).join(' ').toLowerCase();
    return parsed.words.every(word => text.includes(word));
  });
}
