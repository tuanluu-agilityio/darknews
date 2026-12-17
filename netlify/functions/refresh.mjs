import {store,sync} from '../../cloud.mjs'
export default async function(){
 const db=store()
 await sync(db,await db.get('latest',{type:'json'}),14000)
 return new Response(null,{status:204})
}
