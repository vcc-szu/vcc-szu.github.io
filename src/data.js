export let catalog,topics,tags,access;
export async function loadData(){
 [catalog,topics,tags,access]=await Promise.all(['paper_catalog','topic','tag','access_type'].map(async name=>{
 const response=await fetch(`${import.meta.env.BASE_URL}data/${name}.json`);
 if(!response.ok)throw new Error(`Unable to load ${name}`);
 return response.json();
 }));
}
