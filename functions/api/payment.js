// Cloudflare Pages. Test-only route, no catalog item or amount accepted.
export async function onRequest({request,env}) {
 const headers={'Cache-Control':'no-store','Content-Type':'text/html; charset=utf-8',
 'Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'; form-action 'self' https://test.authorize.net"}
 const reply=(body,status=200)=>new Response(body,{status,headers})
 if(env.SANDBOX_ENABLED!=='yes'||!env.TEST_LOGIN||!env.TEST_KEY)return reply('Unavailable',404)
 if(request.method==='GET')return reply('<h1>Sandbox only</h1><form method="post"><button>Prepare $1 test invoice</button></form>')
 if(request.method!=='POST'||request.headers.get('Origin')!==new URL(request.url).origin)return reply('Forbidden',403)
 try {
  const r=await fetch('https://apitest.authorize.net/xml/v1/request.api',{method:'POST',
   headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(9000),
   body:JSON.stringify({getHostedPaymentPageRequest:{
    merchantAuthentication:{name:env.TEST_LOGIN,transactionKey:env.TEST_KEY},
    transactionRequest:{transactionType:'authCaptureTransaction',amount:'1.00',order:{invoiceNumber:'TEST-'+crypto.randomUUID().slice(0,12)}}
   }})})
  const data=await r.json()
  if(r.ok&&data.messages?.resultCode==='Ok'&&typeof data.token==='string'&&data.token.length){
   const token=data.token.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
   return reply('<h1>Test cards only</h1><form method="post" action="https://test.authorize.net/payment/payment"><input type="hidden" name="token" value="'+token+'"><button>Open hosted test payment</button></form>')
  }
 }catch{}
 return reply('Sandbox payment unavailable',502)
}
