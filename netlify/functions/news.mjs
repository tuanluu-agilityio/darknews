import {store,sync} from '../../cloud.mjs'
export default async function(){
 const db=store()
 const previous=await db.get('latest',{type:'json'})
 const snapshot=previous?.items.some(a=>'image' in a)?previous:await sync(db,previous,5500)
 return Response.json(snapshot,{headers:{'Cache-Control':'public,max-age=30','Netlify-CDN-Cache-Control':'public,s-maxage=60'}})
}

