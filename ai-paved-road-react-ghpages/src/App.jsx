import React, { useMemo, useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { Save, Copy, Download, Search, FileText } from "lucide-react";
import JSZip from "jszip";
import * as FileSaver from "file-saver";
const FILES = { "README.md": "# AI Paved Road (React)\n\nFull site with starter data pack.\n" };
export default function App(){ const [path,setPath]=useState("README.md"); const md=FILES[path]||"(missing)";
function save(blob,name){ try{ if(FileSaver?.saveAs) return FileSaver.saveAs(blob,name);}catch(_){} const u=URL.createObjectURL(blob); const a=document.createElement("a"); a.href=u;a.download=name; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(u); }
return (<div style={{padding:24,fontFamily:"system-ui"}}><h1>AI Paved Road</h1><div style={{display:"flex",gap:8}}>
<button onClick={()=>navigator.clipboard.writeText(md)}>Copy</button>
<button onClick={()=>save(new Blob([md],{type:"text/plain;charset=utf-8"}),"README.md")}>Download</button>
<button onClick={async()=>{const z=new JSZip(); Object.entries(FILES).forEach(([p,b])=>z.file(p,b)); const blob=await z.generateAsync({type:"blob"}); save(blob,"ai-paved-road-starter-kit-web.zip")}}>Download Kit (.zip)</button>
</div><div style={{marginTop:12}}><ReactMarkdown>{md}</ReactMarkdown></div></div>)}
