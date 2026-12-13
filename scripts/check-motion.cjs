const fs=require('fs'), vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'..');
let code=fs.readFileSync(root+'/dist/assets/app.js','utf8');
code=code.slice(0,code.lastIndexOf('v.createRoot('))+';globalThis.data={collections:oe,projects:y,route:Ye};';
const context={console,setTimeout,clearTimeout,performance,document:{createElement:()=>({relList:{supports:()=>true}})},window:{location:{pathname:'/graphic',hash:''}},navigator:{userAgent:'check'}};
vm.createContext(context);vm.runInContext(fs.readFileSync(root+'/dist/assets/portfolio-routing.js','utf8'),context);vm.runInContext(code,context);
const {collections,projects,route}=context.data;
const items=[...collections.map(c=>({name:c.title,slug:c.slug,image:c.coverImage||c.artworks[0].image,href:'/graphic/collections/'+c.slug})),...projects.map(p=>({...p,href:'/uiux/'+p.slug}))];
for(const item of items){if(!fs.existsSync(root+'/dist'+item.image))throw Error('Missing preview: '+item.name);if(!route(item.href))throw Error('Missing route: '+item.href);}
if(process.argv.includes('--manifest'))console.log(JSON.stringify(items));else console.log('Verified all '+items.length+' motion preview images and destination routes.');
