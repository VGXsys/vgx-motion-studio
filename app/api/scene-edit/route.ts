import { NextResponse } from "next/server";
export async function POST(req:Request){
 try{
  const {prompt,scenes,active}=await req.json();
  if(typeof prompt!=="string"||!prompt.trim())return NextResponse.json({error:"Escreva um pedido."},{status:400});
  const key=process.env.OPENAI_API_KEY;
  if(!key)return NextResponse.json({error:"Configure OPENAI_API_KEY no ambiente de hospedagem para habilitar a IA."},{status:503});
  const model=process.env.OPENAI_MODEL||"gpt-4o-mini";
  const response=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Authorization":"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({model,temperature:0.7,response_format:{type:"json_object"},messages:[{role:"system",content:"Você é editor de vídeo. Edite a lista de cenas com base no pedido do usuário. Preserve ids, imagens e duração salvo se o usuário pedir mudança. Responda somente JSON com a chave scenes contendo array de objetos {id,title,subtitle,duration,image?,motion?,transition?}. Durações entre 1 e 30 segundos. Se o pedido for apenas para editar a cena selecionada, faça alteração nessa cena e preserve outras. Se for para criar sequência, crie cenas novas. Texto em português."},{role:"user",content:JSON.stringify({pedido:prompt,cenas:scenes,cenaSelecionada:active})}]})});
  const raw=await response.text();if(!response.ok)return NextResponse.json({error:"Serviço de IA indisponível: "+raw.slice(0,300)},{status:502});
  const parsed=JSON.parse(raw);const output=JSON.parse(parsed.choices?.[0]?.message?.content||"{}");
  if(!Array.isArray(output.scenes))return NextResponse.json({error:"A IA não retornou cenas."},{status:502});
  return NextResponse.json({scenes:output.scenes.map((s:any,i:number)=>({id:s.id??i+1,title:String(s.title||"Cena "+(i+1)),subtitle:String(s.subtitle||""),duration:Math.max(1,Math.min(30,Number(s.duration)||5)),...(s.image?{image:s.image}:{}),motion:String(s.motion||'zoom-in'),transition:String(s.transition||'fade')}))});
 }catch(e){return NextResponse.json({error:"Não foi possível processar o pedido."},{status:500})}
}