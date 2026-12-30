import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "CoreSites Studio – Digitale Lösungen für lokale Unternehmen in Zeven";
export const size = {width:1200,height:630};
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function Cover() {
  const logo = await readFile(join(process.cwd(),"public","coresites-studio.svg"),"base64");
  return new ImageResponse(
    <div style={{display:"flex",flexDirection:"column",width:"100%",height:"100%",backgroundColor:"#090d18",
      backgroundImage:"linear-gradient(125deg,#090d18 35%,#152a53 82%,#35255a)",color:"#f7faff",padding:"72px 84px"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:29,color:"#cbd9f7"}}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="CoreSites Studio" src={"data:image/svg+xml;base64,"+logo} width={330} height={61} />
        <span>Zeven und Umgebung</span>
      </div>
      <div style={{display:"flex",fontSize:80,marginTop:80,letterSpacing:"-3px",fontWeight:700}}>Digitale Lösungen</div>
      <div style={{display:"flex",fontSize:80,letterSpacing:"-3px",fontWeight:700,color:"#8bcfff"}}>für lokale Unternehmen</div>
      <div style={{display:"flex",fontSize:34,marginTop:65,color:"#d1def5"}}>Webdesign · Digitale Assistenten · Betreuung</div>
    </div>,size);
}
