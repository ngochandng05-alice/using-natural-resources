/** Netlify Function for the Oxford-inspired Natural Resources Teacher Dashboard.
 * Requires server-side environment variables:
 * TEACHER_USER, TEACHER_PASSWORD, NETLIFY_ACCESS_TOKEN, NETLIFY_SITE_ID.
 * Never include these credentials in public client code.
 */
exports.handler=async function(event){
  const cfg={user:process.env.TEACHER_USER,password:process.env.TEACHER_PASSWORD,token:process.env.NETLIFY_ACCESS_TOKEN,site:process.env.NETLIFY_SITE_ID};
  const headers={'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
  const response=(statusCode,payload,more={})=>({statusCode,headers:{...headers,...more},body:JSON.stringify(payload)});
  if(event.httpMethod!=='GET')return response(405,{error:'Method not allowed'});
  if(!Object.values(cfg).every(Boolean))return response(503,{error:'Teacher Dashboard is not configured. Add TEACHER_USER, TEACHER_PASSWORD, NETLIFY_ACCESS_TOKEN and NETLIFY_SITE_ID as Netlify environment variables, then deploy.'});
  let auth=event.headers?.authorization||event.headers?.Authorization||'';
  let pair='';
  try{if(auth.startsWith('Basic '))pair=Buffer.from(auth.slice(6),'base64').toString('utf8');}catch(e){}
  const cut=pair.indexOf(':');const user=pair.slice(0,cut),pass=pair.slice(cut+1);
  if(cut<0||user!==cfg.user||pass!==cfg.password)return response(401,{error:'Incorrect teacher username or password'},{'WWW-Authenticate':'Basic realm="Natural Resources Teacher"'});
  const nh={'Authorization':`Bearer ${cfg.token}`,'Accept':'application/json'};
  const get=async url=>{const r=await fetch(url,{headers:nh});if(!r.ok){let txt=await r.text();throw new Error(`Netlify API error ${r.status}: ${txt.slice(0,150)}`)}return await r.json();};
  try{
    const allForms=await get(`https://api.netlify.com/api/v1/sites/${encodeURIComponent(cfg.site)}/forms`);
    const form=allForms.find(f=>f.name==='natural-resources-v1');
    if(!form)return response(200,{formFound:false,submissions:[],notice:'The form natural-resources-v1 has not been detected on this site yet. Deploy index.html, then submit one student test response.'});
    let submissions=[];
    for(let pg=1;pg<=10;pg++){
      const arr=await get(`https://api.netlify.com/api/v1/forms/${encodeURIComponent(form.id)}/submissions?per_page=100&page=${pg}`);
      if(!Array.isArray(arr))throw new Error('Unexpected submissions response');
      submissions.push(...arr);
      if(arr.length<100)break;
    }
    const clean=submissions.map(s=>({id:s.id,created_at:s.created_at,data:s.data||{}}));
    return response(200,{formFound:true,submissions:clean,truncated:submissions.length>=1000,formName:form.name});
  }catch(e){return response(502,{error:e.message});}
};
