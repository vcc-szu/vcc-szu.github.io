export const awesomeTopics = ['Research Work', 'Toykit'];

export async function loadData() {
 const response = await fetch(`${import.meta.env.BASE_URL}data/awesome.json`, {cache: 'no-cache'});
 if (!response.ok) throw new Error('Unable to load Awesome resources');
 return response.json();
}

export function resourceLabel(link) {
 const type = link.type === 'code' ? 'Code' : 'Dataset';
 return link.label ? `${type} · ${link.label}` : type;
}
