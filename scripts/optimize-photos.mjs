import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {chromium} from 'playwright'
const inputs=[
  ['main1.png','exterior/illuminated-entrance',1024],
  ['main2.jpg','exterior/daytime-storefront',1024],
  ['inside1.jpg','interior/dining-room',1600],
  ['inside2.jpg','interior/folk-art-mural',1024],
  ['garden_restaurent.jpg','gallery/garden-tables',1280],
  ['menu1.jpg','menu/starters-and-noodles',2048],
  ['menu2.jpg','menu/punjabi-rice-and-dal',577],
  ['menu3.jpg','menu/paneer-roti-and-rice',1024],
]
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'chrome'})
try{
  const page=await browser.newPage()
  for(const [name,slug,fullWidth] of inputs){
    const bytes=await readFile('photos/'+name)
    const data='data:image/'+(name.endsWith('png')?'png':'jpeg')+';base64,'+bytes.toString('base64')
    await mkdir('public/images/'+slug.split('/')[0],{recursive:true})
    for(const width of new Set([Math.min(fullWidth,640),fullWidth])){
      const image=await page.evaluate(async({data,width,rotate,quality})=>{
        const img=new Image();img.src=data;await img.decode()
        const canvas=document.createElement('canvas');canvas.width=width
        canvas.height=Math.round(width*(rotate?img.width/img.height:img.height/img.width))
        const ctx=canvas.getContext('2d')
        ctx.imageSmoothingQuality='high'
        if(rotate){ctx.translate(0,canvas.height);ctx.rotate(-Math.PI/2);ctx.drawImage(img,0,0,canvas.height,canvas.width)}
        else ctx.drawImage(img,0,0,canvas.width,canvas.height)
        return canvas.toDataURL('image/webp',quality).split(',')[1]
      },{data,width,rotate:name==='menu3.jpg',quality:slug.startsWith('menu/')?.94:.85})
      await writeFile('public/images/'+slug+'-'+width+'.webp',Buffer.from(image,'base64'))
    }
  }
}finally{await browser.close()}
