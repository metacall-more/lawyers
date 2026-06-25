import React, { useState, useRef } from "react";
import {
  LayoutDashboard, Gavel, Users, FileText, Calendar, CheckSquare, Wallet,
  BarChart3, ShieldCheck, Search, Bell, Settings, Moon, Sun, Plus, ChevronRight,
  ArrowLeft, Clock, Paperclip, Filter, Download, Lock, Menu, X, Inbox,
  MessageSquare, Tag, Building2, User, Phone, Mail, Hash, AlertTriangle,
  ArrowUpRight, RefreshCw, FileType2, ChevronDown, Check,
  Mic, Sparkles, Send, Square, Loader2
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area, CartesianGrid, Cell
} from "recharts";

/* --------- real Feka Partners emblem (cropped from supplied SVG) --------- */
const LOGO_SVG = `<svg viewBox="425 -10 600 725" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
<path d="M1001.5,341.5c-15.6,18.1-41.9,19.9-59.5,3.8-11.1-10.1-16.7-24.3-16.8-39.5h20.2c.2,8.2,2.9,15.2,8.4,20.8,8.4,8.5,21.6,9.3,30.8,1.1,11.8-10.4,12.8-28.6,2.9-40.6-4.8-5.5-10.5-8.7-18.1-8.7h-135.3s0,118.7,0,118.7h73.6c0,0,0,22.8,0,22.8h-73.8s0,60,0,60c-7.9,3.9-14.2,8.2-20.3,13.9v-215.2s-27.2,0-27.2,0v300.4h70c7.2,0,13.1-2.1,18.3-6.9,10.1-10.9,11.1-27.5,1.9-39.3-8.1-10.4-22-12.2-32.3-3.9-6.7,5.5-10,13.6-10.3,22.5h-20.1c0-13.8,4.3-25.5,12.6-35.3,15.9-18.8,43.3-20.8,61.1-3.2,19.8,19.5,20.8,51.7,3.2,73.2-8.3,9.2-18.8,15.4-31.5,15.5h-93.2s0-345.9,0-345.9h207.1c11.7,0,20.8,7.4,28.5,14.8,16.8,20.8,16.9,50.8-.5,71Z"/>
<path d="M1012.3,216.9c-2.2,4.1-7,10.1-13.5,10.1h-260.1v374.4l-20,.2V227.1s-257.1,0-257.1,0c-11.6-3-17.3-14.1-15.4-25.5,1.6-9.6,9.1-17.8,19.3-17.4,10.5.3,17.9,9.2,18.5,20.2h492.7c1.1-5.8,2.8-11.3,7-15.2,7.4-7.1,18.8-6.7,25.7,1,6.5,7.3,7.9,17.9,3,26.8Z"/>
<path d="M643.8,437.1v164.6s-20.2,0-20.2,0v-141.8s-25.1,0-25.1,0l-74.6,119.9c-6.9,11.1-20.5,16.4-31.8,17-13.3.7-25.4-5.2-34.2-16-16.6-20.4-15.9-50,.7-69.6,14.8-17.4,39.3-20.4,57.6-6.2l-11.7,19c-8.9-7.2-20.8-6.8-29.1.9-11.3,10.5-12.4,27.9-3,40,4.6,5.9,11.5,9.2,18.5,9.1,7.2-.2,14-3.8,18.6-10.3l78.1-126.6h56.1Z"/>
<path d="M473.2,282.6c-10,11.6-9.4,29.2,1.4,40,8.3,8.3,20.5,9.2,30,1.7l11.5,18.8c-17.3,13.8-41.3,11.8-56.5-4.8-18.3-20-18.5-52.2-.4-72.6,8.9-10,21.2-15.3,34.6-14.1,11.2,1,24.2,7,31,18l73.3,118.6,25.3.2v-132.7s20.2,0,20.2,0v155.4s-56.1,0-56.1,0l-78.6-127.4c-4.9-5.6-10.6-9-17.3-9.4-6.9-.4-13.7,2.6-18.5,8.3Z"/>
<path d="M738.4,98.8c10.8-3.4,19.9-9.2,26.2-18.9,13.2-20.3,11.8-47.4-4.2-65.6-17.3-19.7-46.7-18.8-63.2,1.5-14.1,17.4-15.6,42.2-4.4,61.7,6.4,11.1,16,17.7,27.9,21.3l-49.5.3.2,22.6h115.1v-22.6s-48.2-.2-48.2-.2ZM714.4,71.8c-12-10.7-13-29.4-2.6-41.6,8.8-10.4,23.6-11.4,33.5-2,12.1,11.6,12.1,31.5-.5,43.3-8.9,8.4-21.7,8.1-30.5.3Z"/>
<rect x="670.9" y="255.6" width="20.7" height="346.2"/>
<polygon points="832.8 149 832.8 172 624.6 171.9 624.7 148.9 832.8 149"/>
<polygon points="832.9 627.6 832.9 650.6 624.6 650.6 624.6 627.5 832.9 627.6"/>
<polygon points="783.9 701.8 673.6 701.9 673.6 678.9 783.9 678.8 783.9 701.8"/>
</svg>`;

/* ----------------------------- data ----------------------------- */
/* ---- duotone "Fill Duo" icon set (currentColor, two-layer) ---- */
const Dico=({size=18,children,style,...rest})=>(<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{display:"block",...style}} {...rest}>{children}</svg>);
const DUO={
  dashboard:p=>(<Dico {...p}><rect x="3" y="3" width="8" height="8" rx="2.2" opacity=".28"/><rect x="13" y="3" width="8" height="8" rx="2.2" opacity=".28"/><rect x="3" y="13" width="8" height="8" rx="2.2" opacity=".28"/><rect x="13" y="13" width="8" height="8" rx="2.2"/></Dico>),
  cases:p=>(<Dico {...p}><rect x="3" y="7" width="18" height="13" rx="3" opacity=".28"/><rect x="9" y="3.5" width="6" height="4.6" rx="1.6"/><rect x="3" y="11" width="18" height="2.3"/></Dico>),
  clients:p=>(<Dico {...p}><circle cx="9" cy="9" r="4" opacity=".28"/><rect x="2.5" y="14" width="13" height="7" rx="3.5" opacity=".28"/><circle cx="16" cy="9" r="3.2"/><rect x="12.5" y="14.5" width="9" height="6.5" rx="3.25"/></Dico>),
  documents:p=>(<Dico {...p}><path d="M6 3h7l5 5v11a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19V4.5A1.5 1.5 0 0 1 7.5 3z" opacity=".28"/><path d="M13 3l5 5h-5z"/><rect x="8.5" y="12" width="7" height="1.9" rx=".95"/><rect x="8.5" y="15.5" width="5" height="1.9" rx=".95"/></Dico>),
  calendar:p=>(<Dico {...p}><rect x="3" y="5.5" width="18" height="15.5" rx="3" opacity=".28"/><path d="M3 8.5A3 3 0 0 1 6 5.5h12a3 3 0 0 1 3 3v1H3z"/><rect x="7" y="3" width="2.4" height="4.2" rx="1.2"/><rect x="14.6" y="3" width="2.4" height="4.2" rx="1.2"/><circle cx="12" cy="15.5" r="2.2"/></Dico>),
  tasks:p=>(<Dico {...p}><rect x="4" y="3.5" width="16" height="17.5" rx="3" opacity=".28"/><rect x="9" y="2" width="6" height="3.6" rx="1.6"/><path d="M8.2 13l2.3 2.3 4.3-4.6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></Dico>),
  finance:p=>(<Dico {...p}><rect x="3" y="6" width="18" height="13" rx="3" opacity=".28"/><path d="M3 9.5A3.5 3.5 0 0 1 6.5 6H18a3 3 0 0 1 3 3v.5H3z"/><rect x="14.5" y="11" width="7.5" height="4.2" rx="2.1"/></Dico>),
  reports:p=>(<Dico {...p}><rect x="3" y="3" width="18" height="18" rx="4.2" opacity=".24"/><rect x="6.6" y="12" width="2.7" height="5.4" rx="1.35"/><rect x="10.6" y="9" width="2.7" height="8.4" rx="1.35"/><rect x="14.6" y="6" width="2.7" height="11.4" rx="1.35"/></Dico>),
  audit:p=>(<Dico {...p}><path d="M12 2.5l7.5 2.8v5.7c0 4.7-3.2 7.9-7.5 9.8-4.3-1.9-7.5-5.1-7.5-9.8V5.3z" opacity=".28"/><path d="M8.4 12l2.6 2.6 5-5.2" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></Dico>),
  settings:p=>(<Dico {...p}><rect x="3" y="6" width="18" height="2.6" rx="1.3" opacity=".28"/><rect x="3" y="15.4" width="18" height="2.6" rx="1.3" opacity=".28"/><circle cx="9" cy="7.3" r="3.1"/><circle cx="15" cy="16.7" r="3.1"/></Dico>),
  update:p=>(<Dico {...p}><g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 9a8 8 0 0 1 13-2.5" opacity=".35"/><path d="M19 15a8 8 0 0 1-13 2.5"/><path d="M18 3.5v3h-3" /><path d="M6 20.5v-3h3" opacity=".35"/></g></Dico>),
  alert:p=>(<Dico {...p}><path d="M12 3.4 22 20.2H2z" opacity=".28"/><rect x="11" y="9.5" width="2" height="5.4" rx="1"/><circle cx="12" cy="17.3" r="1.2"/></Dico>),
  income:p=>(<Dico {...p}><rect x="3" y="3" width="18" height="18" rx="4.2" opacity=".24"/><path d="M7 14.5l3.3-3.5 2.5 2.2L17 8.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M13.6 8.5H17V12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></Dico>),
  building:p=>(<Dico {...p}><rect x="4" y="3" width="12" height="18" rx="2" opacity=".28"/><rect x="16" y="10" width="5" height="11" rx="1.5"/><rect x="7" y="6.4" width="2.2" height="2.2" rx=".6"/><rect x="11" y="6.4" width="2.2" height="2.2" rx=".6"/><rect x="7" y="10.4" width="2.2" height="2.2" rx=".6"/><rect x="11" y="10.4" width="2.2" height="2.2" rx=".6"/><rect x="8.5" y="15.5" width="3" height="5.5" rx="1"/></Dico>),
  court:p=>(<Dico {...p}><path d="M12 3 21 7.5H3z" opacity=".28"/><rect x="4.5" y="9" width="2.3" height="8"/><rect x="9" y="9" width="2.3" height="8"/><rect x="13.5" y="9" width="2.3" height="8"/><rect x="3" y="18.4" width="18" height="2.4" rx="1"/></Dico>),
  sparkles:p=>(<Dico {...p}><path d="M12 2.5l1.9 4.9 4.9 1.9-4.9 1.9L12 16l-1.9-4.8L5.2 9.3l4.9-1.9z"/><path d="M18.5 14l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8z" opacity=".4"/></Dico>),
  bell:p=>(<Dico {...p}><path d="M5 16.6a1 1 0 0 1-.8-1.6L6 13V10.5a6 6 0 0 1 12 0V13l1.8 2A1 1 0 0 1 19 16.6z" opacity=".28"/><path d="M9.5 18a2.5 2.5 0 0 0 5 0z"/><circle cx="12" cy="4" r="1.7"/></Dico>),
  chat:p=>(<Dico {...p}><rect x="3" y="4" width="18" height="12.5" rx="3.5" opacity=".28"/><path d="M7 16.5h4l-2 4z" opacity=".28"/><circle cx="8.5" cy="10.2" r="1.3"/><circle cx="12" cy="10.2" r="1.3"/><circle cx="15.5" cy="10.2" r="1.3"/></Dico>),
};

const TEAM = [
  { id:"kf", name:"Kastriot Feka", handle:"@kastriot", role:"Partner Drejtues", init:"KF" },
  { id:"el", name:"Eliza", handle:"@eliza", role:"Asistente", init:"E" },
  { id:"rg", name:"Rina Gashi", handle:"@rina", role:"Avokate", init:"RG", ph:true },
  { id:"db", name:"Drin Berisha", handle:"@drin", role:"Avokat", init:"DB", ph:true },
];
const CATS = {
  civile:{label:"E drejta civile",hue:212}, penale:{label:"E drejta penale",hue:354},
  familjare:{label:"E drejta familjare",hue:285}, pune:{label:"E drejta e punës",hue:152},
  pronesore:{label:"E drejta pronësore",hue:32}, tregtare:{label:"E drejta tregtare",hue:188},
  administrative:{label:"E drejta administrative",hue:258},
};
const STATUS = {
  draft:{label:"Draft",hue:220,sat:8}, active:{label:"Aktive",hue:152,sat:52},
  pending:{label:"Në pritje",hue:38,sat:70}, review:{label:"Në shqyrtim",hue:212,sat:58},
  waiting:{label:"Në pritje të gjykatës",hue:265,sat:48}, appeal:{label:"Ankesë",hue:24,sat:72},
  closed:{label:"E mbyllur",hue:220,sat:6},
};
const PRIO = { high:{label:"I lartë",hue:354}, medium:{label:"I mesëm",hue:38}, low:{label:"I ulët",hue:152} };

const CASES0 = [
  {id:"C-2024-0188",court:"PR-AD-218/24",title:"Krasniqi kundër Komuna e Prishtinës",cat:"administrative",status:"active",prio:"high",lawyer:"Kastriot Feka",client:"cl1",updated:"10 Qer 2026"},
  {id:"C-2024-0203",court:"PR-C-540/24",title:"Mosmarrëveshje kontraktuale — NTP Bujari",cat:"tregtare",status:"review",prio:"medium",lawyer:"Rina Gashi",client:"cl2",updated:"09 Qer 2026"},
  {id:"C-2024-0211",court:"PE-P-77/24",title:"Shteti kundër B. Maloku",cat:"penale",status:"waiting",prio:"high",lawyer:"Kastriot Feka",client:"cl3",updated:"08 Qer 2026"},
  {id:"C-2024-0156",court:"PR-F-122/24",title:"Çështje kujdestarie — Gashi",cat:"familjare",status:"pending",prio:"medium",lawyer:"Drin Berisha",client:"cl4",updated:"06 Qer 2026"},
  {id:"C-2023-0492",court:"PR-C-880/23",title:"Kontest pronësor — Parcela 114",cat:"pronesore",status:"appeal",prio:"high",lawyer:"Kastriot Feka",client:"cl5",updated:"02 Qer 2026"},
  {id:"C-2023-0301",court:"—",title:"Kontratë pune — Tel40 Sh.p.k.",cat:"pune",status:"closed",prio:"low",lawyer:"Drin Berisha",client:"cl6",updated:"18 Maj 2026"},
];
const CLIENTS = {
  cl1:{name:"Arben Krasniqi",type:"Individ",muni:"Prishtinë",phone:"+383 44 218 904",email:"a.krasniqi@mail.com",id2:"1199384012"},
  cl2:{name:"NTP Bujari Sh.p.k.",type:"Biznes",muni:"Prishtinë",phone:"+383 38 240 110",email:"info@bujari-ks.com",fiscal:"601238944",reg:"70912381"},
  cl3:{name:"Bekim Maloku",type:"Individ",muni:"Pejë",phone:"+383 49 712 330",email:"b.maloku@mail.com",id2:"1204910228"},
  cl4:{name:"Lindita Gashi",type:"Individ",muni:"Prishtinë",phone:"+383 45 901 552",email:"l.gashi@mail.com",id2:"1188223410"},
  cl5:{name:"Familja Ramadani",type:"Individ",muni:"Mitrovicë",phone:"+383 44 660 781",email:"ramadani@mail.com",id2:"1177540983"},
  cl6:{name:"Tel40 Sh.p.k.",type:"Biznes",muni:"Prishtinë",phone:"+383 38 555 200",email:"hr@tel40.com",fiscal:"600921337",reg:"70881204"},
};
const HEARINGS0 = [
  {id:"h1",case:"C-2024-0211",court:"Gjykata Themelore në Pejë",date:"12 Qer",time:"11:00",hall:"Salla 2",day:12,soon:true,kind:"Seancë"},
  {id:"h2",case:"C-2024-0188",court:"Gjykata Themelore në Prishtinë",date:"14 Qer",time:"09:30",hall:"Salla 4",day:14,kind:"Seancë"},
  {id:"h3",case:"C-2024-0203",court:"Gjykata Themelore në Prishtinë",date:"19 Qer",time:"10:00",hall:"Salla 1",day:19,kind:"Seancë"},
  {id:"h4",case:"C-2023-0492",court:"Gjykata e Apelit",date:"25 Qer",time:"13:00",hall:"Salla 7",day:25,kind:"Seancë"},
];
const TASKS0 = [
  {id:"t1",t:"Përgatit parashtresën për seancën",desc:"Të hartohet parashtresa kryesore me argumentet ligjore dhe provat mbështetëse përpara seancës së 14 qershorit.",who:"Kastriot Feka",due:"12 Qer",prio:"high",case:"C-2024-0188",st:"progress",log:[{txt:"Lënda u kalua në “Në vazhdim”",who:"Kastriot Feka",when:"08 Qer"}]},
  {id:"t2",t:"Kontakto dëshmitarin kryesor",desc:"Të kontaktohet dëshmitari dhe të konfirmohet prania në seancë.",who:"Kastriot Feka",due:"16 Qer",prio:"high",case:"C-2024-0211",st:"open",log:[]},
  {id:"t3",t:"Mblidh provat dokumentare",desc:"Grumbullimi i të gjitha provave fotografike dhe dokumentare.",who:"Eliza",due:"13 Qer",prio:"medium",case:"C-2024-0211",st:"open",log:[]},
  {id:"t4",t:"Rishiko kontratën e re",desc:"Rishikim i klauzolave dhe rreziqeve kontraktuale.",who:"Rina Gashi",due:"15 Qer",prio:"medium",case:"C-2024-0203",st:"open",log:[]},
  {id:"t5",t:"Dërgo faturën te klienti",desc:"Përgatitja dhe dërgimi i faturës mujore.",who:"Financa",due:"11 Qer",prio:"low",case:"C-2024-0203",st:"waiting",log:[]},
  {id:"t6",t:"Arkivo dosjen e mbyllur",desc:"Arkivimi digjital i dosjes së mbyllur.",who:"Eliza",due:"—",prio:"low",case:"C-2023-0301",st:"done",log:[]},
];
const TASK_COLS = [{key:"open",label:"Hapur"},{key:"progress",label:"Në vazhdim"},{key:"waiting",label:"Në pritje"},{key:"done",label:"Përfunduar"}];
const ST_META = {open:{label:"Hapur",hue:212},progress:{label:"Në vazhdim",hue:38},waiting:{label:"Në pritje",hue:265},done:{label:"Përfunduar",hue:152}};
const ASSIGNEES = ["Kastriot Feka","Rina Gashi","Drin Berisha","Eliza","Arta Morina","Vesa Krasniqi","Financa"];
const MONTHS_AL = ["Jan","Shk","Mar","Pri","Maj","Qer","Kor","Gus","Sht","Tet","Nën","Dhj"];
const fmtDate = iso => { if(!iso) return "—"; const d=new Date(iso); return isNaN(d)?iso:`${d.getDate()} ${MONTHS_AL[d.getMonth()]}`; };
const EVENT_KINDS = ["Seancë","Takim me klient","Afat ligjor","Takim i brendshëm"];
const DOCS = [
  {name:"Parashtresë_v2.pdf",kind:"PDF",v:2,cat:"Parashtresa",size:"240 KB",case:"C-2024-0188",date:"09 Qer 2026"},
  {name:"Kontrata_NTP_Bujari.docx",kind:"DOCX",v:3,cat:"Kontrata",size:"88 KB",case:"C-2024-0203",date:"09 Qer 2026"},
  {name:"Provat_foto.zip",kind:"ZIP",v:1,cat:"Prova",size:"12 MB",case:"C-2024-0211",date:"08 Qer 2026"},
  {name:"Aktgjykim_2023.pdf",kind:"PDF",v:1,cat:"Vendime",size:"310 KB",case:"C-2023-0301",date:"18 Maj 2026"},
  {name:"Buxheti_lëndës.xlsx",kind:"XLSX",v:2,cat:"Financa",size:"44 KB",case:"C-2024-0203",date:"07 Qer 2026"},
];
const TIMELINE = [
  {type:"status",txt:"Statusi u ndryshua në “Aktive”",who:"Kastriot Feka",when:"10 Qer 2026 · 14:22"},
  {type:"document",txt:"Dokument i ngarkuar: Parashtresë_v2.pdf",who:"Eliza",when:"09 Qer 2026 · 16:08"},
  {type:"note",txt:"Klienti konfirmoi kronologjinë e ngjarjeve dhe dorëzoi dy prova shtesë.",who:"Kastriot Feka",when:"07 Qer 2026 · 10:41",
    detail:"Gjatë takimit, klienti konfirmoi datat kryesore të mosmarrëveshjes me komunën dhe dorëzoi: (1) vendimin administrativ origjinal, (2) korrespondencën me zyrën komunale. U ra dakord që parashtresa të fokusohet te tejkalimi i afatit ligjor nga komuna. Hapi tjetër: përgatitja e parashtresës para seancës së 14 qershorit."},
  {type:"hearing",txt:"Seancë e caktuar — 14 Qer, Gjykata Themelore në Prishtinë",who:"Eliza",when:"05 Qer 2026 · 09:15",
    steps:["28 Maj — Padia u protokollua në gjykatë","02 Qer — Lënda iu nda gjyqtares raportuese","05 Qer — Caktohet seanca e parë: 14 Qer, ora 09:30, Salla 4","Në pritje — Paraqitja e provave dhe dëgjimi i palëve"]},
  {type:"assign",txt:"Avokat i caktuar: Kastriot Feka",who:"Partner Drejtues",when:"02 Qer 2026 · 12:30"},
  {type:"created",txt:"Lënda u krijua",who:"Partner Drejtues",when:"28 Maj 2026 · 11:02"},
];
const TL_ICON = {status:RefreshCw,document:Paperclip,note:MessageSquare,hearing:Calendar,assign:User,created:Plus};
const TL_HUE  = {status:152,document:212,note:38,hearing:265,assign:188,created:32};
const AUDIT = [
  {user:"Kastriot Feka",act:"Ndryshoi statusin e lëndës C-2024-0188",ts:"10 Qer 2026 · 14:22",ip:"188.246.41.9",dev:"Chrome · Windows"},
  {user:"Financa",act:"Regjistroi pagesë €1,200 — F-2024-0451",ts:"10 Qer 2026 · 11:05",ip:"188.246.41.2",dev:"Safari · macOS"},
  {user:"Rina Gashi",act:"Ngarkoi dokument Kontrata_v3",ts:"09 Qer 2026 · 16:08",ip:"37.110.9.140",dev:"Chrome · macOS"},
  {user:"Kastriot Feka",act:"Shikoi raportin financiar mujor",ts:"09 Qer 2026 · 09:12",ip:"188.246.41.9",dev:"Chrome · Windows"},
  {user:"Eliza",act:"Hyrje në sistem (2FA)",ts:"09 Qer 2026 · 08:30",ip:"37.110.9.155",dev:"Edge · Windows"},
  {user:"Eliza",act:"Caktoi seancë për C-2024-0211",ts:"08 Qer 2026 · 15:30",ip:"188.246.41.7",dev:"Chrome · Windows"},
];
const INVOICES = [
  {id:"F-2024-0451",client:"NTP Bujari Sh.p.k.",amount:1500,st:"paid"},
  {id:"F-2024-0452",client:"Arben Krasniqi",amount:800,st:"pending"},
  {id:"F-2024-0448",client:"Tel40 Sh.p.k.",amount:2200,st:"paid"},
  {id:"F-2024-0455",client:"Familja Ramadani",amount:1100,st:"overdue"},
];
const INV_META = {paid:{label:"Paguar",hue:152,sat:52},pending:{label:"Në pritje",hue:38,sat:70},overdue:{label:"Vonuar",hue:354,sat:70}};

/* ---- Kosovo payroll + recurring expenses ---- */
const PENSION_EMP=0.05, PENSION_ER=0.05;
// Monthly PIT brackets (Ligji 05/L-028): 0 / 4 / 8 / 10% — EDITABLE; verifiko me ATK para përdorimit real.
const PIT_BRACKETS=[{upTo:80,rate:0},{upTo:250,rate:0.04},{upTo:450,rate:0.08},{upTo:Infinity,rate:0.10}];
function payroll(gross){
  gross=+gross||0;
  const empPension=gross*PENSION_EMP;
  const taxable=gross-empPension;            // pensioni i detyrueshëm zbritet nga baza tatimore
  let pit=0,prev=0;
  for(const b of PIT_BRACKETS){ if(taxable>prev){ pit+=(Math.min(taxable,b.upTo)-prev)*b.rate; prev=b.upTo; } else break; }
  const erPension=gross*PENSION_ER;
  return {gross,empPension,pit,taxable,net:gross-empPension-pit,erPension,erCost:gross+erPension};
}
const eur=n=>"€"+Math.round(n).toLocaleString();
const EMP_TYPES=["Kohë e plotë","Kohë e pjesshme","Kontratë"];
const EMPLOYEES0=[
  {id:"em1",name:"Kastriot Feka",position:"Partner Drejtues / Avokat",type:"Kohë e plotë",gross:2800},
  {id:"em2",name:"Rina Gashi",position:"Avokate",type:"Kohë e plotë",gross:1600},
  {id:"em3",name:"Drin Berisha",position:"Avokat",type:"Kohë e plotë",gross:1500},
  {id:"em4",name:"Eliza",position:"Asistente ligjore",type:"Kohë e plotë",gross:850},
  {id:"em5",name:"Arta Morina",position:"Sekretare",type:"Kohë e plotë",gross:620},
  {id:"em6",name:"Vesa Krasniqi",position:"Financiere / Kontabiliste",type:"Kohë e plotë",gross:900},
  {id:"em7",name:"Lendi Hoxha",position:"Praktikant",type:"Kohë e pjesshme",gross:300},
  {id:"em8",name:"Fatmir Berisha",position:"Mirëmbajtje (i jashtëm)",type:"Kontratë",gross:350},
];
const EXPENSES0=[
  {id:"e1",label:"Qira e zyrës",cat:"Ambienti",amount:750,freq:"Mujore",hue:32,Icon:DUO.building},
  {id:"e2",label:"Energji & ujë",cat:"Shërbime",amount:180,freq:"Mujore",hue:188,Icon:DUO.finance},
  {id:"e3",label:"Internet & telefoni",cat:"Shërbime",amount:65,freq:"Mujore",hue:200,Icon:DUO.chat},
  {id:"e4",label:"Softuer & licenca (LPMS, Office)",cat:"Softuer",amount:140,freq:"Mujore",hue:258,Icon:DUO.documents},
  {id:"e5",label:"Taksa gjyqësore",cat:"Gjyqësore",amount:320,freq:"E ndryshueshme",hue:354,Icon:DUO.court},
  {id:"e6",label:"Kontabilitet i jashtëm",cat:"Shërbime",amount:150,freq:"Mujore",hue:152,Icon:DUO.reports},
  {id:"e7",label:"Mirëmbajtje & pastrim",cat:"Ambienti",amount:120,freq:"Mujore",hue:38,Icon:DUO.building},
];
const EXP_CATS=["Ambienti","Shërbime","Softuer","Gjyqësore","Tjetër"];
const MONTHLY_INCOME=15200;
const REPORTS=[
  {id:1,name:"Ngarkesa e lëndëve",cat:"Lëndë",desc:"Numri i lëndëve sipas kategorisë dhe statusit"},
  {id:2,name:"Lëndët aktive",cat:"Lëndë",desc:"Të gjitha lëndët aktualisht në proces"},
  {id:3,name:"Lëndët e mbyllura",cat:"Lëndë",desc:"Lëndët e përfunduara sipas periudhës"},
  {id:4,name:"Performanca e avokatëve",cat:"Performancë",desc:"Lëndë të trajtuara dhe rezultate për avokat"},
  {id:5,name:"Statistikat e seancave",cat:"Performancë",desc:"Seanca të mbajtura, të shtyra dhe të ardhshme"},
  {id:6,name:"Statistikat e klientëve",cat:"Klientë",desc:"Klientë të rinj dhe aktivë sipas periudhës"},
  {id:7,name:"Raport financiar (P&L)",cat:"Financa",desc:"Të hyrat, shpenzimet dhe fitimi"},
  {id:8,name:"Lista e pagave",cat:"Financa",desc:"Pagat bruto/neto dhe kostot për punëdhënësin"},
  {id:9,name:"Faturat e papaguara",cat:"Financa",desc:"Faturat e hapura dhe të vonuara"},
];
const REVENUE = [{m:"Jan",th:8200,sh:3100},{m:"Shk",th:9100,sh:3400},{m:"Mar",th:7600,sh:2900},{m:"Pri",th:10200,sh:3800},{m:"Maj",th:11500,sh:4200},{m:"Qer",th:9800,sh:3600}];
const VOL = [12,18,9,22,15,28,19,24,31,16,20,26,14,23,30,21,17,25,33,19,27,22,29,18,24,32,20,26,23,28].map((v,i)=>({i,v,hot:i===18}));
const CL_BASE = {civile:7,penale:4,familjare:3,tregtare:5,pronesore:2,pune:3,administrative:1};
const MESSAGES = [
  {id:"kf",name:"Kastriot Feka",handle:"@kastriot",txt:"A e keni gati parashtresën për seancën e 14-të?",t:"tani",unread:true},
  {id:"el",name:"Eliza",handle:"@eliza",txt:"Provat dokumentare u ngarkuan te C-2024-0211.",t:"tani",unread:true},
  {id:"rg",name:"Rina Gashi",handle:"@rina",txt:"Klienti konfirmoi takimin për të premten.",t:"5 min"},
  {id:"db",name:"Drin Berisha",handle:"@drin",txt:"Kontrata e re është gati për rishikim.",t:"1 orë"},
  {id:"fn",name:"Financa",handle:"@financa",txt:"Fatura F-2024-0455 është vonuar mbi 30 ditë.",t:"2 orë"},
];
const CHAT0={
  kf:[{from:"them",text:"A e keni gati parashtresën për seancën e 14-të?",t:"09:12"}],
  el:[{from:"them",text:"Provat dokumentare u ngarkuan te C-2024-0211.",t:"08:40"},{from:"me",text:"Faleminderit, Eliza. I shikoj sot.",t:"08:42"}],
  rg:[{from:"them",text:"Klienti konfirmoi takimin për të premten.",t:"Dje"}],
  db:[{from:"them",text:"Kontrata e re është gati për rishikim.",t:"Dje"}],
  fn:[{from:"them",text:"Fatura F-2024-0455 është vonuar mbi 30 ditë.",t:"E hënë"}],
};
const CHAT_REPLIES=["Në rregull, faleminderit!","E mora, po e shikoj tani.","Dakord, ta dërgoj sot.","E qartë. Po merrem menjëherë.","Po, e konfirmoj."];
const NOTIFS = [
  {Icon:DUO.update,hue:152,title:"Lënda u përditësua",sub:"Kastriot Feka ndryshoi statusin e C-2024-0188",t:"2 min",unread:true,go:"C-2024-0188"},
  {Icon:DUO.calendar,hue:265,title:"Seancë nesër",sub:"Shteti kundër B. Maloku · 11:00, Gjykata Pejë",t:"1 orë",unread:true,go:"C-2024-0211",action:true},
  {Icon:DUO.alert,hue:24,title:"Faturë e vonuar",sub:"Familja Ramadani · €1,100",t:"3 orë"},
  {Icon:DUO.documents,hue:212,title:"Dokument i ri",sub:"Kontrata_v3 te C-2024-0203",t:"5 orë",go:"C-2024-0203"},
  {Icon:DUO.tasks,hue:38,title:"Detyrë e re",sub:"Ju është caktuar: Kontakto dëshmitarin",t:"1 ditë",go:"C-2024-0211"},
];
const ROLES = {
  partner:{label:"Partner Drejtues",who:"Kastriot Feka",init:"KF",nav:["panel","cases","clients","documents","calendar","tasks","finance","reports","audit","settings"],money:true},
  avokat:{label:"Avokate",who:"Rina Gashi",init:"RG",nav:["panel","cases","clients","documents","calendar","tasks"],money:false},
  finance:{label:"Financë",who:"Financa",init:"F",nav:["panel","clients","documents","finance","reports"],money:true},
  sekretar:{label:"Sekretar/e",who:"Sekretaria",init:"S",nav:["panel","cases","clients","documents","calendar"],money:false},
  asistent:{label:"Asistente",who:"Eliza",init:"E",nav:["panel","cases","documents","tasks"],money:false},
};
const NAV = [
  {key:"panel",label:"Paneli",Icon:DUO.dashboard},{key:"cases",label:"Lëndët",Icon:DUO.cases},
  {key:"clients",label:"Klientët",Icon:DUO.clients},{key:"documents",label:"Dokumentet",Icon:DUO.documents},
  {key:"calendar",label:"Kalendari",Icon:DUO.calendar},{key:"tasks",label:"Detyrat",Icon:DUO.tasks},
  {key:"finance",label:"Financat",Icon:DUO.finance},{key:"reports",label:"Raportet",Icon:DUO.reports},
  {key:"audit",label:"Gjurmët",Icon:DUO.audit},
];
const TITLES = {panel:"Paneli",cases:"Lëndët",clients:"Klientët",documents:"Dokumentet",calendar:"Kalendari",tasks:"Detyrat",finance:"Financat",reports:"Raportet",audit:"Gjurmët",settings:"Cilësimet"};

/* ----------------------------- theme ----------------------------- */
const LIGHT = {
  "--bg":"#f3f4f6","--surface":"#ffffff","--surface-2":"#f6f7f9","--inset":"#eef0f2",
  "--border":"#e7e9ec","--border-soft":"#f0f1f3","--border-strong":"#d8dbe0",
  "--ink":"#15171b","--ink-2":"#646973","--ink-3":"#9aa0a9","--primary":"#17181c","--on-primary":"#ffffff",
  "--accent":"#3a9d66","--accent-2":"#2f8456","--accent-soft":"#e9f5ee","--accent-ink":"#2c7d52",
  "--down":"hsl(354 55% 42%)","--down-soft":"hsl(354 70% 96%)",
};
const DARK = {
  "--bg":"#0d0f12","--surface":"#15171c","--surface-2":"#1b1e24","--inset":"#22262e",
  "--border":"#272b33","--border-soft":"#1f232a","--border-strong":"#333842",
  "--ink":"#eef0f3","--ink-2":"#9aa0a9","--ink-3":"#646a73","--primary":"#eef0f3","--on-primary":"#15171b",
  "--accent":"#4eb87c","--accent-2":"#3a9d66","--accent-soft":"#15271c","--accent-ink":"#6fd29a",
  "--down":"hsl(354 60% 72%)","--down-soft":"hsl(354 30% 16%)",
};

/* ----------------------------- css ----------------------------- */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&display=swap');
*{box-sizing:border-box}
.app{--sans:"Google Sans",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Inter,sans-serif;
  display:flex;min-height:640px;height:100%;font-family:var(--sans);color:var(--ink);
  background:var(--bg);position:relative;border-radius:16px;overflow:hidden;-webkit-font-smoothing:antialiased}
.app *{font-family:inherit}
.scroll::-webkit-scrollbar{width:8px;height:8px}
.scroll::-webkit-scrollbar-thumb{background:var(--border-strong);border-radius:8px}
.scroll::-webkit-scrollbar-track{background:transparent}
button:focus-visible,.input:focus-visible,input:focus-visible{outline:2px solid var(--accent);outline-offset:2px}

.sb{width:244px;flex:0 0 244px;background:var(--surface);border-right:1px solid var(--border);display:flex;flex-direction:column;padding:16px 14px;z-index:40;transition:transform .25s ease}
.brand{display:flex;align-items:center;gap:11px;padding:6px 8px 18px;cursor:pointer;background:none;border:none;width:100%;text-align:left}
.flogo{height:32px;width:32px;color:var(--ink);display:grid;place-items:center;flex:none}
.flogo svg{height:100%;width:100%}
.wordmark{font-size:15px;font-weight:700;letter-spacing:.04em;line-height:1;text-transform:uppercase}
.subbrand{font-size:10px;color:var(--ink-3);letter-spacing:.16em;text-transform:uppercase;margin-top:4px}
.navhead{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-3);padding:12px 10px 7px}
.navlist{display:flex;flex-direction:column;gap:3px}
.nav{display:flex;align-items:center;gap:11px;padding:9px 11px;border-radius:11px;cursor:pointer;color:var(--ink-2);font-size:13.5px;font-weight:500;border:none;background:none;text-align:left;width:100%;transition:.14s}
.nav:hover{background:var(--surface-2);color:var(--ink)}
.nav.on{background:var(--accent-soft);color:var(--accent-ink);font-weight:600}
.nav.on svg{color:var(--accent)}
.nav svg{width:18px;height:18px;flex:none}
.sb-foot{margin-top:auto;padding-top:10px;border-top:1px solid var(--border-soft)}
.me{display:flex;align-items:center;gap:10px;padding:10px 8px 4px}

.av{border-radius:50%;display:grid;place-items:center;font-weight:600;color:#fff;flex:none;background:linear-gradient(145deg,#2f3640,#586273)}
.av.grn{background:linear-gradient(145deg,var(--accent),var(--accent-2))}

.main{flex:1;min-width:0;display:flex;flex-direction:column;height:100%}
.topbar{height:62px;flex:none;display:flex;align-items:center;gap:10px;padding:0 18px;background:var(--surface);border-bottom:1px solid var(--border)}
.crumb{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--ink-3)}
.crumb b{color:var(--ink);font-weight:600}
.searchwrap{position:relative;flex:1;max-width:330px}
.search{display:flex;align-items:center;gap:9px;background:var(--surface-2);border:1px solid var(--border);border-radius:11px;padding:9px 13px}
.search input{border:none;background:none;outline:none;color:var(--ink);font-size:13px;width:100%}
.search input::placeholder{color:var(--ink-3)}
.searchpop{position:absolute;top:46px;left:0;right:0;background:var(--surface);border:1px solid var(--border-strong);border-radius:12px;z-index:65;overflow:hidden;max-height:330px;overflow-y:auto}
.sres{display:flex;gap:10px;align-items:center;padding:10px 12px;cursor:pointer;border-bottom:1px solid var(--border-soft)}
.sres:hover{background:var(--surface-2)}
.sgroup{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3);padding:9px 12px 4px;font-weight:600}
.stack{display:flex;align-items:center;cursor:pointer}
.stack .av{width:30px;height:30px;font-size:11px;border:2px solid var(--surface);margin-left:-9px}
.stack .av:first-child{margin-left:0}
.iconbtn{width:38px;height:38px;border-radius:12px;border:1px solid var(--border);background:var(--surface);display:grid;place-items:center;cursor:pointer;color:var(--ink-2);position:relative;transition:.14s}
.iconbtn:hover{color:var(--ink);background:var(--surface-2)}
.dot{position:absolute;top:8px;right:9px;width:7px;height:7px;border-radius:50%;background:var(--accent);border:2px solid var(--surface)}
.roleswap{display:flex;align-items:center;gap:7px;background:var(--surface-2);border:1px solid var(--border);border-radius:11px;padding:8px 11px;font-size:12.5px;color:var(--ink);cursor:pointer;position:relative}
.roleswap select{position:absolute;inset:0;opacity:0;cursor:pointer}
.btn{display:inline-flex;align-items:center;gap:7px;border-radius:12px;padding:9px 15px;font-size:13px;font-weight:600;cursor:pointer;border:1px solid transparent;transition:.14s;white-space:nowrap}
.btn-primary{background:var(--primary);color:var(--on-primary)}
.btn-primary:hover{opacity:.9}
.btn-ghost{background:var(--surface);border-color:var(--border);color:var(--ink)}
.btn-ghost:hover{background:var(--surface-2);border-color:var(--border-strong)}
.btn-sm{padding:7px 12px;font-size:12px;border-radius:9px}
.menubtn{display:none}

.content{flex:1;overflow-y:auto;padding:28px 32px 46px}
.fade{animation:fade .28s ease}
@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.welcome{font-size:24px;font-weight:700;letter-spacing:-.3px}
.h1{font-size:22px;font-weight:700;letter-spacing:-.2px}
.sub{color:var(--ink-2);font-size:13px;margin-top:4px}
.pagehead{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:20px;flex-wrap:wrap}

.seg{display:inline-flex;background:var(--surface-2);border:1px solid var(--border);border-radius:11px;padding:3px;gap:2px}
.seg button{border:none;background:none;color:var(--ink-2);font-size:12.5px;font-weight:600;padding:6px 13px;border-radius:8px;cursor:pointer;transition:.14s}
.seg button.on{background:var(--surface);color:var(--ink);border:1px solid var(--border)}
.chip{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:600;padding:5px 11px;border-radius:999px;border:1px solid var(--border);color:var(--ink-2);background:var(--surface)}
.chip.click{cursor:pointer;transition:.14s}
.chip.click:hover{border-color:var(--border-strong);color:var(--ink)}
.chip.act{background:var(--accent-soft);border-color:var(--accent);color:var(--accent-ink)}
.daterange{display:inline-flex;align-items:center;gap:7px;font-size:12px;color:var(--ink-2);border:1px solid var(--border);border-radius:11px;padding:8px 12px;background:var(--surface);cursor:pointer}

.card{background:var(--surface);border:1px solid var(--border);border-radius:20px}
.cardpad{padding:22px}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(195px,1fr));gap:16px;margin-bottom:18px}
.metric{cursor:pointer;transition:.14s}
.metric:hover{border-color:var(--border-strong);background:var(--surface-2);transform:translateY(-1px)}
.mlabel{font-size:12px;color:var(--ink-2);display:flex;align-items:center;gap:8px}
.mval{font-size:30px;font-weight:700;letter-spacing:-.8px;margin-top:11px;line-height:1}
.glyph{width:32px;height:32px;border-radius:10px;display:grid;place-items:center;flex:none}
.delta{display:inline-flex;align-items:center;gap:3px;font-size:11.5px;font-weight:700;padding:3px 8px;border-radius:999px}
.delta.up{background:var(--accent-soft);color:var(--accent-ink)}
.delta.neutral{background:var(--inset);color:var(--ink-2)}
.cols{display:grid;grid-template-columns:1.7fr 1fr;gap:18px;align-items:start}
.sectitle{font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:space-between}
.link{color:var(--accent-ink);font-size:12px;font-weight:600;cursor:pointer;background:none;border:none;display:inline-flex;align-items:center;gap:3px}

.badge{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:600;padding:3px 9px;border-radius:999px;white-space:nowrap}
.bdot{width:6px;height:6px;border-radius:50%;flex:none}
.prio{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600}

.brow{display:flex;align-items:center;gap:12px;padding:12px;border-radius:12px;cursor:pointer;transition:.12s}
.brow:hover{background:var(--surface-2)}

.table{width:100%;border-collapse:collapse;font-size:13px}
.table th{text-align:left;font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:var(--ink-3);font-weight:600;padding:0 14px 11px}
.table td{padding:11px 14px;border-top:1px solid var(--border-soft);vertical-align:middle}
.row{cursor:pointer;transition:background .12s}
.row:hover{background:var(--surface-2)}
.spine{width:4px;align-self:stretch;border-radius:4px;flex:none}
.mono{font-variant-numeric:tabular-nums;letter-spacing:.2px}

/* editable badge */
.eb-wrap{position:relative;display:inline-flex}
.eb-trigger{display:inline-flex;align-items:center;gap:5px;border:1px solid transparent;border-radius:999px;background:none;cursor:pointer;padding:2px 4px 2px 2px;transition:.14s}
.eb-trigger:hover{border-color:var(--border-strong)}
.eb-caret{color:var(--ink-3)}
.eb-back{position:fixed;inset:0;z-index:74}
.eb-menu{position:absolute;top:30px;left:0;min-width:190px;background:var(--surface);border:1px solid var(--border-strong);border-radius:12px;z-index:75;padding:5px}
.eb-item{display:flex;align-items:center;gap:9px;width:100%;padding:8px 10px;border:none;background:none;border-radius:8px;cursor:pointer;font-size:13px;color:var(--ink);text-align:left;transition:.12s}
.eb-item:hover{background:var(--surface-2)}

.tl{position:relative}
.tl-item{display:flex;gap:14px;padding-bottom:20px;position:relative}
.tl-item:last-child{padding-bottom:0}
.tl-rail{position:relative;display:flex;flex-direction:column;align-items:center;flex:none}
.tl-node{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;z-index:1;border:2px solid var(--surface)}
.tl-line{position:absolute;top:32px;bottom:-20px;width:2px;background:var(--border)}
.tl-item:last-child .tl-line{display:none}
.tl-txt{font-size:13.5px;line-height:1.45;padding-top:4px}
.tl-meta{font-size:11.5px;color:var(--ink-3);margin-top:4px}
.composer{display:flex;gap:9px;margin:14px 0 4px}
.tl-card{border:1px solid transparent;border-radius:11px;padding:4px 2px;transition:.14s}
.tl-card.click{cursor:pointer;border-color:var(--border-soft);padding:11px 12px;background:var(--surface-2)}
.tl-card.click:hover{border-color:var(--border-strong)}

.tabs{display:flex;gap:4px;border-bottom:1px solid var(--border);margin-bottom:18px;overflow-x:auto}
.tab{padding:11px 14px;font-size:13px;font-weight:600;color:var(--ink-2);cursor:pointer;background:none;border:none;border-bottom:2px solid transparent;white-space:nowrap;transition:.14s}
.tab:hover{color:var(--ink)}
.tab.on{color:var(--accent-ink);border-bottom-color:var(--accent)}

.board{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.col{background:var(--surface-2);border:1px solid var(--border-soft);border-radius:16px;padding:12px;min-height:120px}
.colhead{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:700;color:var(--ink-2);padding:2px 4px 11px}
.count{background:var(--surface);border:1px solid var(--border);border-radius:999px;padding:1px 8px;font-size:11px}
.tcard{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:12px;margin-bottom:9px;transition:.14s;cursor:grab}
.tcard:active{cursor:grabbing}
.tcard.dragging{opacity:.45;border-style:dashed}
.col.drop{border-color:var(--accent);background:var(--accent-soft)}
.tcard:hover{border-color:var(--border-strong)}

.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:7px}
.cal-h{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--ink-3);text-align:center;font-weight:600;padding-bottom:4px}
.cal-c{min-height:90px;border:1px solid var(--border-soft);border-radius:11px;padding:7px;font-size:12px;background:var(--surface)}
.cal-c.dim{color:var(--ink-3);background:var(--surface-2)}
.cal-ev{font-size:10px;font-weight:600;padding:3px 6px;border-radius:6px;margin-top:4px;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

.minibars{display:flex;align-items:flex-end;gap:3px;height:42px}
.minibars span{flex:1;border-radius:3px 3px 0 0;background:var(--inset)}

.scrim{position:absolute;inset:0;background:rgba(8,10,15,.32);z-index:50}
.panel{position:absolute;top:0;right:0;bottom:0;width:368px;max-width:90%;background:var(--surface);border-left:1px solid var(--border-strong);z-index:60;display:flex;flex-direction:column;animation:slide .26s ease}
@keyframes slide{from{transform:translateX(22px);opacity:.4}to{transform:none;opacity:1}}
.phead{display:flex;align-items:center;justify-content:space-between;padding:17px 18px;border-bottom:1px solid var(--border)}
.ntf{display:flex;gap:12px;padding:15px 18px;border-bottom:1px solid var(--border-soft);cursor:pointer}
.ntf:hover{background:var(--surface-2)}
.msg{display:flex;gap:11px;padding:14px 18px;border-bottom:1px solid var(--border-soft);cursor:pointer}
.msg:hover{background:var(--surface-2)}

.modal{position:absolute;inset:0;display:flex;justify-content:flex-end;z-index:70}
.sheet{width:440px;max-width:92%;height:100%;background:var(--surface);border-left:1px solid var(--border-strong);border-radius:0;position:relative;z-index:80;animation:slide .26s ease;display:flex;flex-direction:column;overflow-y:auto}
@keyframes pop{from{transform:scale(.97);opacity:.6}to{transform:none;opacity:1}}
.field{display:block;font-size:12px;font-weight:600;color:var(--ink-2);margin:14px 0 6px}
.input{width:100%;background:var(--surface-2);border:1px solid var(--border);border-radius:12px;padding:11px 13px;font-size:13.5px;color:var(--ink);outline:none}
.input:focus{border-color:var(--accent)}

.toast{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);background:var(--primary);color:var(--on-primary);font-size:13px;font-weight:600;padding:11px 18px;border-radius:12px;z-index:90;display:flex;align-items:center;gap:9px;animation:up .26s ease}
@keyframes up{from{transform:translate(-50%,12px);opacity:0}to{transform:translate(-50%,0);opacity:1}}
.empty{display:grid;place-items:center;text-align:center;color:var(--ink-2);padding:50px 20px;gap:8px}
.fab{position:absolute;right:22px;bottom:22px;width:56px;height:56px;border-radius:50%;border:none;cursor:pointer;z-index:55;display:grid;place-items:center;color:#fff;background:linear-gradient(145deg,var(--accent),var(--accent-2));transition:transform .15s}
.fab:hover{transform:scale(1.06)}
.spin{animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

@media(max-width:1080px){.cols{grid-template-columns:1fr}.board{grid-template-columns:repeat(2,1fr)}}
@media(max-width:860px){.menubtn{display:grid}.sb{position:absolute;top:0;bottom:0;left:0;transform:translateX(-100%)}.sb.open{transform:none}.crumb,.stack{display:none}.content{padding:18px 14px 36px}}
@media(max-width:560px){.board{grid-template-columns:1fr}.searchwrap{max-width:none}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

/* ----------------------------- helpers ----------------------------- */
const hsl=(h,s,l)=>`hsl(${h} ${s}% ${l}%)`;
const tip=t=>({background:t["--surface"],border:`1px solid ${t["--border-strong"]}`,borderRadius:10,color:t["--ink"],fontSize:12});
function Badge({meta,dark}){
  const {hue,sat=58}=meta;
  const bg=dark?hsl(hue,Math.min(sat,38),15):hsl(hue,sat,96);
  const fg=dark?hsl(hue,Math.min(sat+22,82),72):hsl(hue,sat+6,34);
  return <span className="badge" style={{background:bg,color:fg}}><span className="bdot" style={{background:fg}}/>{meta.label}</span>;
}
function Glyph({Icon,hue,dark}){
  const bg=dark?hsl(hue,32,16):hsl(hue,68,95),fg=dark?hsl(hue,58,68):hsl(hue,58,42);
  return <span className="glyph" style={{background:bg,color:fg}}><Icon size={16}/></span>;
}
function Avatar({init,size=34,grn}){return <span className={"av"+(grn?" grn":"")} style={{width:size,height:size,fontSize:size*0.4}}>{init}</span>;}
function AvatarGroup({names,size=26}){return <span className="stack">{names.slice(0,3).map((n,i)=><span key={i} className="av" style={{width:size,height:size,fontSize:size*0.4,marginLeft:i?-9:0,border:"2px solid var(--surface)"}}>{n.slice(0,1)}</span>)}</span>;}
function Ring({pct,hue,dark,size=42,children}){
  const r=(size-6)/2, c=2*Math.PI*r, off=c*(1-Math.max(0,Math.min(100,pct))/100);
  const track=dark?hsl(hue,28,20):hsl(hue,45,93), fg=dark?hsl(hue,55,62):hsl(hue,55,44);
  return (<span style={{position:"relative",width:size,height:size,display:"inline-grid",placeItems:"center",flex:"none"}}>
    <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={track} strokeWidth={3}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={fg} strokeWidth={3} strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round"/>
    </svg>
    <span style={{position:"absolute",display:"grid",placeItems:"center",color:fg}}>{children}</span>
  </span>);
}

function EditBadge({type,value,onChange,dark}){
  const [open,setOpen]=useState(false);
  const opts=type==="status"?STATUS:PRIO, m=opts[value];
  const swatch=k=>type==="status"
    ? (dark?hsl(opts[k].hue,Math.min((opts[k].sat||58)+22,82),72):hsl(opts[k].hue,(opts[k].sat||58)+6,34))
    : hsl(opts[k].hue,65,50);
  return (
    <span className="eb-wrap">
      <button className="eb-trigger" onClick={e=>{e.stopPropagation();setOpen(o=>!o);}}>
        {type==="status"?<Badge meta={m} dark={dark}/>:<span className="prio"><span className="bdot" style={{background:hsl(m.hue,65,50)}}/>{m.label}</span>}
        <ChevronDown size={12} className="eb-caret"/>
      </button>
      {open&&<>
        <span className="eb-back" onClick={e=>{e.stopPropagation();setOpen(false);}}/>
        <div className="eb-menu" onClick={e=>e.stopPropagation()}>
          {Object.entries(opts).map(([k,o])=>(
            <button key={k} className="eb-item" onClick={e=>{e.stopPropagation();onChange(k);setOpen(false);}}>
              <span className="bdot" style={{background:swatch(k)}}/>
              <span style={{flex:1}}>{o.label}</span>
              {k===value&&<Check size={14} style={{color:"var(--accent)"}}/>}
            </button>
          ))}
        </div>
      </>}
    </span>
  );
}

/* ----------------------------- AI agent ----------------------------- */
const AI_SYS = `You are the admin assistant for "Feka Partners", a Kosovo law-firm management app (LPMS). The user writes or speaks in Albanian. Convert their request into ONE action and reply with STRICT JSON only — no markdown, no backticks, no prose outside the JSON.

Shape: {"action":"...","params":{...},"say":"<short Albanian confirmation or answer>"}

Allowed actions:
- "create_task": {"title":string,"assignee":<one assignee name or null>,"priority":"high"|"medium"|"low","due":"YYYY-MM-DD"|null,"caseId":<case id or null>,"status":"open"|"progress"|"waiting"|"done"}
- "update_case": {"caseId":<case id>,"status":"draft"|"active"|"pending"|"review"|"waiting"|"appeal"|"closed"|null,"priority":"high"|"medium"|"low"|null}
- "update_task": {"match":<words from the task title>,"status":"open"|"progress"|"waiting"|"done"}
- "add_event": {"caseId":<case id>,"kind":"Seancë"|"Takim me klient"|"Afat ligjor"|"Takim i brendshëm","date":"YYYY-MM-DD","time":"HH:MM","court":string}
- "create_case": {"title":string,"category":"civile"|"penale"|"familjare"|"pune"|"pronesore"|"tregtare"|"administrative","lawyer":<assignee name or null>,"court":string}
- "navigate": {"view":"panel"|"cases"|"clients"|"documents"|"calendar"|"tasks"|"finance"|"reports"|"audit"}
- "answer": {}  // for questions; put the answer in "say"

Map a spoken case reference (e.g. a client surname like "Krasniqi") to the correct case id using the DATA provided. Map Albanian words to keys: Aktive=active, Në pritje=pending, Në shqyrtim=review, Ankesë=appeal, E mbyllur=closed, Draft=draft; tasks: Hapur=open, Në vazhdim=progress, Në pritje=waiting, Përfunduar=done. Keep "say" short, natural, Albanian. If a question, use "answer".`;

function AiAgent({open,onClose,execute,context,t,dark}){
  const [messages,setMessages]=useState([]);
  const [input,setInput]=useState("");
  const [listening,setListening]=useState(false);
  const [loading,setLoading]=useState(false);
  const [voiceErr,setVoiceErr]=useState(null);
  const recRef=useRef(null);

  const stopVoice=()=>{try{recRef.current&&recRef.current.stop();}catch(e){}setListening(false);};
  const startVoice=()=>{
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){setVoiceErr("Shfletuesi nuk e mbështet zërin — shkruaj komandën.");return;}
    const rec=new SR();rec.lang="sq-AL";rec.interimResults=true;rec.maxAlternatives=1;rec.continuous=false;
    rec.onresult=e=>{let txt="";for(let i=0;i<e.results.length;i++)txt+=e.results[i][0].transcript;setInput(txt);};
    rec.onerror=ev=>{setListening(false);if(ev.error==="not-allowed"||ev.error==="service-not-allowed")setVoiceErr("Mikrofoni s'është i lejuar këtu — shkruaj komandën.");else setVoiceErr("Zëri nuk u kap — provo sërish ose shkruaj.");};
    rec.onend=()=>setListening(false);
    recRef.current=rec;
    try{rec.start();setListening(true);setVoiceErr(null);}catch(e){setVoiceErr("Mikrofoni s'është i disponueshëm — shkruaj komandën.");}
  };

  const submit=async(text)=>{
    const qx=(text!=null?text:input).trim(); if(!qx||loading)return;
    stopVoice();
    setMessages(m=>[...m,{role:"user",text:qx}]);setInput("");setLoading(true);
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:1000,system:AI_SYS,messages:[{role:"user",content:context()+"\n\nKomanda e përdoruesit: "+qx}]})});
      const data=await res.json();
      const raw=((data&&data.content)||[]).filter(b=>b.type==="text").map(b=>b.text).join("").trim();
      let obj=null;try{obj=JSON.parse(raw.replace(/```json|```/g,"").trim());}catch(e){}
      if(obj&&obj.action){const say=execute(obj);setMessages(m=>[...m,{role:"ai",text:say||obj.say||"U krye.",ok:true}]);}
      else setMessages(m=>[...m,{role:"ai",text:raw||"Më fal, nuk e kuptova komandën."}]);
    }catch(e){setMessages(m=>[...m,{role:"ai",text:"Lidhja me AI dështoi. Provo përsëri."}]);}
    setLoading(false);
  };

  if(!open)return null;
  const suggestions=["Krijo një detyrë: kontakto klientin për lëndën Krasniqi","Ndrysho statusin e lëndës Maloku në Aktive","Shto seancë për lëndën Krasniqi më 20 qershor 10:00","Sa lëndë aktive kemi?"];
  return (<>
    <div className="scrim" onClick={onClose}/>
    <div className="panel" style={{width:400}}>
      <div className="phead"><div style={{display:"flex",alignItems:"center",gap:9}}><span className="glyph" style={{background:dark?"hsl(152 35% 16%)":"hsl(152 68% 95%)",color:dark?"hsl(152 58% 68%)":"hsl(152 58% 40%)"}}><DUO.sparkles size={16}/></span><div><b style={{fontSize:15}}>Asistenti AI</b><div style={{fontSize:11,color:t["--ink-3"]}}>Komando me zë ose tekst</div></div></div><button className="iconbtn" style={{width:30,height:30}} onClick={onClose}><X size={16}/></button></div>
      <div className="scroll" style={{overflowY:"auto",flex:1,padding:"16px 16px 8px"}}>
        {messages.length===0&&(
          <div>
            <div style={{fontSize:13,color:t["--ink-2"],lineHeight:1.5,marginBottom:14}}>Mund të krijoj detyra, të ndryshoj statusin e lëndëve, të shtoj seanca në kalendar, të lëviz nëpër faqe ose t'u përgjigjem pyetjeve. Provoni:</div>
            <div style={{display:"grid",gap:8}}>
              {suggestions.map((s,i)=>(<button key={i} className="chip click" style={{textAlign:"left",padding:"10px 12px",borderRadius:11,lineHeight:1.4}} onClick={()=>submit(s)}>{s}</button>))}
            </div>
          </div>
        )}
        <div style={{display:"grid",gap:12}}>
          {messages.map((m,i)=>(
            m.role==="user"
              ? <div key={i} style={{justifySelf:"end",maxWidth:"85%",background:t["--primary"],color:t["--on-primary"],padding:"9px 13px",borderRadius:"14px 14px 4px 14px",fontSize:13.5,lineHeight:1.45}}>{m.text}</div>
              : <div key={i} style={{justifySelf:"start",maxWidth:"88%",background:t["--surface-2"],border:`1px solid ${t["--border-soft"]}`,padding:"10px 13px",borderRadius:"14px 14px 14px 4px",fontSize:13.5,lineHeight:1.5,display:"flex",gap:9}}>{m.ok&&<Check size={15} style={{color:t["--accent"],flex:"none",marginTop:2}}/>}<span>{m.text}</span></div>
          ))}
          {loading&&<div style={{justifySelf:"start",display:"flex",alignItems:"center",gap:8,color:t["--ink-3"],fontSize:13,padding:"4px 2px"}}><Loader2 size={15} className="spin"/>Po mendoj…</div>}
        </div>
      </div>
      {voiceErr&&<div style={{fontSize:11.5,color:t["--ink-3"],padding:"0 16px 8px"}}>{voiceErr}</div>}
      <div style={{padding:14,borderTop:`1px solid ${t["--border"]}`,display:"flex",gap:9,alignItems:"center"}}>
        <button className="iconbtn" onClick={()=>listening?stopVoice():startVoice()} style={listening?{background:"hsl(354 70% 96%)",borderColor:"hsl(354 60% 70%)",color:"hsl(354 60% 45%)"}:{}} title="Fol">
          {listening?<Square size={16}/>:<Mic size={18}/>}
        </button>
        <input className="input" style={{flex:1}} placeholder={listening?"Po dëgjoj…":"Shkruaj ose fol komandën…"} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()}/>
        <button className="iconbtn" onClick={()=>submit()} style={{background:t["--primary"],color:t["--on-primary"],borderColor:"transparent"}} disabled={loading}><Send size={16}/></button>
      </div>
    </div>
  </>);
}

/* ----------------------------- app ----------------------------- */
export default function App(){
  const [dark,setDark]=useState(false);
  const [view,setView]=useState("panel");
  const [role,setRole]=useState("partner");
  const [caseId,setCaseId]=useState(null);
  const [clientId,setClientId]=useState(null);
  const [caseTab,setCaseTab]=useState("overview");
  const [navOpen,setNavOpen]=useState(false);
  const [panel,setPanel]=useState(null);
  const [modal,setModal]=useState(false);
  const [query,setQuery]=useState("");
  const [searchFocus,setSearchFocus]=useState(false);
  const [range,setRange]=useState("30d");
  const [calMode,setCalMode]=useState("Mujor");
  const [showFilter,setShowFilter]=useState(false);
  const [fStatus,setFStatus]=useState(null);
  const [fCat,setFCat]=useState("");
  const [toast,setToast]=useState(null);
  const [noteDraft,setNoteDraft]=useState("");
  const [extraNotes,setExtraNotes]=useState({});
  const [cases,setCases]=useState(CASES0);
  const [tasks,setTasks]=useState(TASKS0);
  const [nc,setNc]=useState({title:"",cat:"civile",lawyer:"Kastriot Feka",court:""});
  const [financeTab,setFinanceTab]=useState("overview");
  const [employees,setEmployees]=useState(EMPLOYEES0);
  const [expenses,setExpenses]=useState(EXPENSES0);
  const [payslip,setPayslip]=useState(null);
  const [empModal,setEmpModal]=useState(false);
  const [expModal,setExpModal]=useState(false);
  const [newEmp,setNewEmp]=useState({name:"",position:"",type:"Kohë e plotë",gross:""});
  const [newExp,setNewExp]=useState({label:"",cat:"Shërbime",amount:"",freq:"Mujore"});
  const [hearings,setHearings]=useState(HEARINGS0);
  const [taskOpen,setTaskOpen]=useState(null);
  const [tComment,setTComment]=useState("");
  const [tlOpen,setTlOpen]=useState({});
  const [evtModal,setEvtModal]=useState(false);
  const [newEvt,setNewEvt]=useState({kind:"Seancë",date:"",time:"10:00",court:""});
  const [repCat,setRepCat]=useState("Të gjitha");
  const [repPer,setRepPer]=useState("Mujore");
  const [repFmt,setRepFmt]=useState("PDF");
  const [repSel,setRepSel]=useState([]);
  const [aiOpen,setAiOpen]=useState(false);
  const dataRef=useRef({cases:CASES0,tasks:TASKS0});
  const [chatOpen,setChatOpen]=useState(null);
  const [chatThreads,setChatThreads]=useState(CHAT0);
  const [chatDraft,setChatDraft]=useState("");
  const [dragId,setDragId]=useState(null);
  const [dragCol,setDragCol]=useState(null);
  const [aiPanel,setAiPanel]=useState(null);
  const [draftModal,setDraftModal]=useState(false);
  const [newDraft,setNewDraft]=useState({type:"Letër zyrtare",instr:""});
  const fileRef=useRef(null);

  const t=dark?DARK:LIGHT, r=ROLES[role];
  const allowed=k=>r.nav.includes(k);
  const canManage=role==="partner";   // Admin / Menaxher — mund të ricaktojë dhe ndryshojë afatet
  const cat=k=>CATS[k];
  const fade=k=>({className:"content scroll fade",key:k});

  const showToast=(msg,Icon)=>{setToast({msg,Icon});setTimeout(()=>setToast(t0=>t0&&t0.msg===msg?null:t0),2200);};
  const go=v=>{setView(v);setCaseId(null);setClientId(null);setNavOpen(false);};
  const openCase=id=>{setCaseId(id);setClientId(null);setCaseTab("overview");setPanel(null);};
  const switchRole=e=>{const nr=e.target.value;setRole(nr);setCaseId(null);setClientId(null);if(!ROLES[nr].nav.includes(view))setView("panel");};
  const updateCase=(id,patch)=>{setCases(cs=>cs.map(c=>c.id===id?{...c,...patch,updated:"sot"}:c));showToast("Lënda u përditësua",Check);};
  const toggleTask=id=>setTasks(ts=>ts.map(x=>x.id===id?{...x,st:x.st==="done"?"open":"done"}:x));
  const createCase=()=>{
    const id="C-2026-"+String(190+cases.length).padStart(4,"0");
    setCases(cs=>[{id,court:nc.court||"—",title:nc.title||"Lëndë e re",cat:nc.cat,status:"draft",prio:"medium",lawyer:nc.lawyer,client:"cl1",updated:"sot"},...cs]);
    setModal(false);setNc({title:"",cat:"civile",lawyer:"Kastriot Feka",court:""});setView("cases");setCaseId(null);showToast("Lënda u krijua",Check);
  };
  const addNote=cid=>{if(!noteDraft.trim())return;setExtraNotes(p=>({...p,[cid]:[{txt:"Shënim: "+noteDraft.trim(),who:r.who,when:"tani"},...(p[cid]||[])]}));setNoteDraft("");showToast("Shënimi u shtua",Check);};
  const addEmployee=()=>{if(!newEmp.name||!newEmp.gross){showToast("Plotësoni emrin dhe pagën");return;}setEmployees(es=>[...es,{id:"em"+Date.now(),name:newEmp.name,position:newEmp.position||"—",type:newEmp.type,gross:+newEmp.gross}]);setEmpModal(false);setNewEmp({name:"",position:"",type:"Kohë e plotë",gross:""});showToast("Punonjësi u shtua",Check);};
  const addExpense=()=>{if(!newExp.label||!newExp.amount){showToast("Plotësoni shpenzimin dhe shumën");return;}setExpenses(xs=>[...xs,{id:"e"+Date.now(),label:newExp.label,cat:newExp.cat||"Tjetër",amount:+newExp.amount,freq:newExp.freq,hue:188,Icon:DUO.finance}]);setExpModal(false);setNewExp({label:"",cat:"Shërbime",amount:"",freq:"Mujore"});showToast("Shpenzimi u shtua",Check);};
  const updateTask=(id,patch,logTxt)=>setTasks(ts=>ts.map(x=>x.id===id?{...x,...patch,log:logTxt?[{txt:logTxt,who:r.who,when:"tani"},...(x.log||[])]:x.log}:x));
  const addTaskComment=id=>{if(!tComment.trim())return;updateTask(id,{},"Koment: "+tComment.trim());setTComment("");};
  const addEvent=cid=>{
    if(!newEvt.date){showToast("Zgjidhni datën");return;}
    const d=new Date(newEvt.date);
    setHearings(hs=>[...hs,{id:"h"+Date.now(),case:cid,court:newEvt.court||"—",date:fmtDate(newEvt.date),time:newEvt.time,hall:"",day:isNaN(d)?0:d.getDate(),kind:newEvt.kind}]);
    setEvtModal(false);setNewEvt({kind:"Seancë",date:"",time:"10:00",court:""});showToast("Ngjarja u shtua në kalendar",Calendar);
  };
  dataRef.current={cases,tasks};
  const runAi=async(title,system,content)=>{
    setAiPanel({title,loading:true,content:""});
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:1000,system,messages:[{role:"user",content}]})});
      const data=await res.json();
      const txt=((data&&data.content)||[]).filter(b=>b.type==="text").map(b=>b.text).join("").trim();
      setAiPanel({title,loading:false,content:txt||"S'u kthye përgjigje."});
    }catch(e){setAiPanel({title,loading:false,content:"Lidhja me AI dështoi. Provo përsëri."});}
  };
  const caseSummary=c=>{
    const docs=DOCS.filter(d=>d.case===c.id).map(d=>d.name).join(", ")||"asnjë";
    const ev=hearings.filter(h=>h.case===c.id).map(h=>`${h.kind} ${h.date} ${h.time} ${h.court}`).join("; ")||"asnjë";
    const tl=[...(extraNotes[c.id]||[]).map(n=>n.txt),...TIMELINE.map(e=>e.txt)].join(" | ");
    const ctx=`Lënda ${c.id}: "${c.title}". Klient: ${CLIENTS[c.client].name}. Kategori: ${CATS[c.cat].label}. Status: ${STATUS[c.status].label}. Avokat: ${c.lawyer}.\nKronologjia: ${tl}\nDokumentet: ${docs}\nSeancat: ${ev}`;
    runAi("Përmbledhje — "+c.title,"Ti je asistent ligjor për Feka Partners. Përmblidh lëndën shkurt e qartë në shqip: gjendja aktuale, çfarë është bërë deri tani, dhe hapat e ardhshëm. Maksimum ~150 fjalë, tekst i thjeshtë pa markdown.",ctx);
  };
  const analyzeDocRow=d=>{const c=cases.find(x=>x.id===d.case);
    runAi("Analizë — "+d.name,"Ti je asistent ligjor. Bazuar në emrin dhe kontekstin e dokumentit, gjenero një analizë tipike në shqip me seksionet: PËRMBLEDHJE, DATAT KYÇE, PALËT, HAPAT E VEPRIMIT. Në fund shëno se është e bazuar në kontekst (jo në përmbajtjen e plotë të skedarit). Tekst i thjeshtë.",`Dokumenti: ${d.name} (kategoria ${d.cat}, versioni v${d.v}). Lënda: ${c?c.title:d.case}, klient ${c?CLIENTS[c.client].name:"—"}.`);
  };
  const analyzeFile=async file=>{
    setAiPanel({title:"Analizë — "+file.name,loading:true,content:""});
    try{
      const b64=await new Promise((res,rej)=>{const rd=new FileReader();rd.onload=()=>res(String(rd.result).split(",")[1]);rd.onerror=rej;rd.readAsDataURL(file);});
      const isPdf=file.type==="application/pdf";
      const media=isPdf?{type:"document",source:{type:"base64",media_type:"application/pdf",data:b64}}:{type:"image",source:{type:"base64",media_type:file.type||"image/png",data:b64}};
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:1000,system:"Ti je asistent ligjor. Analizo dokumentin dhe kthe në shqip seksionet: PËRMBLEDHJE, DATAT KYÇE, PALËT E PËRFSHIRA, HAPAT E VEPRIMIT. Tekst i thjeshtë, pa markdown.",messages:[{role:"user",content:[media,{type:"text",text:"Analizo këtë dokument ligjor."}]}]})});
      const data=await res.json();const txt=((data&&data.content)||[]).filter(b=>b.type==="text").map(b=>b.text).join("").trim();
      setAiPanel({title:"Analizë — "+file.name,loading:false,content:txt||"S'u kthye përgjigje."});
    }catch(e){setAiPanel({title:"Analizë — "+file.name,loading:false,content:"Analiza dështoi. Sigurohu që skedari është PDF ose imazh."});}
  };
  const genDraft=()=>{
    const c=caseId?cases.find(x=>x.id===caseId):null;
    const ctx=`Lloji i dokumentit: ${newDraft.type}. Udhëzime: ${newDraft.instr||"(pa udhëzime shtesë)"}.`+(c?` Lidhur me lëndën: "${c.title}", klient ${CLIENTS[c.client].name}, kategori ${CATS[c.cat].label}.`:"");
    setDraftModal(false);
    runAi(newDraft.type,"Ti je asistent ligjor për Feka Partners në Kosovë. Harto dokumentin e kërkuar në shqip, profesional dhe gati për rishikim nga avokati. Përdor [...] për fushat që duhen plotësuar. Tekst i thjeshtë pa markdown.",ctx);
    setNewDraft({type:"Letër zyrtare",instr:""});
  };
  const riskItems=()=>{
    const it=[];
    hearings.filter(h=>h.soon||h.day===12).forEach(h=>it.push({sev:"high",txt:`Seancë së shpejti — ${cases.find(c=>c.id===h.case)?.title||h.case}, ${h.date} ${h.time}`}));
    INVOICES.filter(i=>i.st==="overdue").forEach(i=>it.push({sev:"high",txt:`Faturë e vonuar — ${i.client} (€${i.amount.toLocaleString()})`}));
    cases.filter(c=>c.prio==="high"&&c.status!=="closed").slice(0,2).forEach(c=>it.push({sev:"med",txt:`Lëndë me prioritet të lartë — ${c.title}`}));
    tasks.filter(x=>x.st!=="done"&&x.prio==="high").slice(0,2).forEach(x=>it.push({sev:"med",txt:`Detyrë urgjente — ${x.t}`}));
    return it.slice(0,5);
  };
  const riskPlan=()=>runAi("Plani i veprimit","Ti je menaxher praktike ligjore për Feka Partners. Bazuar në të dhënat, rendit 3–5 rreziqet/prioritetet kryesore sipas urgjencës dhe jep një hap veprimi konkret për secilin, në shqip. Tekst i thjeshtë me pika të shkurtra.",aiContext());
  const sendChat=()=>{
    if(!chatDraft.trim()||!chatOpen)return;
    const id=chatOpen, txt=chatDraft.trim();
    setChatThreads(c=>({...c,[id]:[...(c[id]||[]),{from:"me",text:txt,t:"tani"}]}));
    setChatDraft("");
    setTimeout(()=>setChatThreads(c=>({...c,[id]:[...(c[id]||[]),{from:"them",text:CHAT_REPLIES[Math.floor(Math.random()*CHAT_REPLIES.length)],t:"tani"}]})),1100);
  };
  const aiContext=()=>`DATA:\nLËNDËT: ${cases.map(c=>`${c.id} "${c.title}" (klient ${CLIENTS[c.client].name}; status ${STATUS[c.status].label}; prioritet ${PRIO[c.prio].label})`).join(" | ")}\nDETYRAT: ${tasks.map(x=>`"${x.t}" [${ST_META[x.st].label}]`).join(" | ")}\nANËTARËT: ${ASSIGNEES.join(", ")}\nNUMRA: lëndë aktive ${cases.filter(c=>!["closed","draft"].includes(c.status)).length}, detyra të hapura ${tasks.filter(x=>x.st!=="done").length}.`;
  const aiExecute=({action,params={}})=>{
    const D=dataRef.current;
    const resolveCase=id=>{ if(!id)return null; let c=D.cases.find(x=>x.id===id); if(c)return c; const qq=(""+id).toLowerCase(); return D.cases.find(x=>x.title.toLowerCase().includes(qq)||CLIENTS[x.client].name.toLowerCase().includes(qq))||null; };
    try{
      if(action==="create_task"){
        const c=resolveCase(params.caseId);
        const tk={id:"t"+Date.now(),t:params.title||"Detyrë e re",desc:"",who:ASSIGNEES.includes(params.assignee)?params.assignee:r.who,due:params.due?fmtDate(params.due):"—",prio:["high","medium","low"].includes(params.priority)?params.priority:"medium",case:c?c.id:(D.cases[0]&&D.cases[0].id),st:["open","progress","waiting","done"].includes(params.status)?params.status:"open",log:[{txt:"Krijuar nga Asistenti AI",who:"Asistenti AI",when:"tani"}]};
        setTasks(ts=>[tk,...ts]);go("tasks");return params.say||"Detyra u krijua.";
      }
      if(action==="update_case"){
        const c=resolveCase(params.caseId);if(!c)return "Nuk e gjeta lëndën.";
        const patch={};if(STATUS[params.status])patch.status=params.status;if(PRIO[params.priority])patch.prio=params.priority;
        if(!Object.keys(patch).length)return "Nuk u specifikua ndryshim.";
        setCases(cs=>cs.map(x=>x.id===c.id?{...x,...patch,updated:"sot"}:x));setView("cases");setCaseId(c.id);
        return params.say||`Lënda ${c.id} u përditësua.`;
      }
      if(action==="update_task"){
        const m=(params.match||"").toLowerCase();let hit=null;
        setTasks(ts=>ts.map(x=>{ if(!hit&&m&&x.t.toLowerCase().includes(m)){hit=x;return {...x,st:ST_META[params.status]?params.status:x.st,log:[{txt:"Statusi → "+(ST_META[params.status]?.label||params.status)+" (AI)",who:"Asistenti AI",when:"tani"},...(x.log||[])]};} return x;}));
        go("tasks");return params.say||"Detyra u përditësua.";
      }
      if(action==="add_event"){
        const c=resolveCase(params.caseId);if(!c)return "Nuk e gjeta lëndën.";
        const d=params.date?new Date(params.date):null;
        setHearings(hs=>[...hs,{id:"h"+Date.now(),case:c.id,court:params.court||"—",date:fmtDate(params.date),time:params.time||"10:00",hall:"",day:d&&!isNaN(d)?d.getDate():0,kind:params.kind||"Seancë"}]);
        return params.say||"Ngjarja u shtua në kalendar.";
      }
      if(action==="create_case"){
        const id="C-2026-"+String(190+D.cases.length).padStart(4,"0");
        setCases(cs=>[{id,court:params.court||"—",title:params.title||"Lëndë e re",cat:CATS[params.category]?params.category:"civile",status:"draft",prio:"medium",lawyer:ASSIGNEES.includes(params.lawyer)?params.lawyer:"Kastriot Feka",client:"cl1",updated:"sot"},...cs]);
        go("cases");return params.say||"Lënda u krijua.";
      }
      if(action==="navigate"){if(params.view)go(params.view);return params.say||"U hap.";}
      return params.say||"";
    }catch(e){return "Ndodhi një gabim gjatë ekzekutimit.";}
  };

  const q=query.trim().toLowerCase();
  const matchCase=c=>c.title.toLowerCase().includes(q)||c.id.toLowerCase().includes(q)||CLIENTS[c.client].name.toLowerCase().includes(q)||cat(c.cat).label.toLowerCase().includes(q);
  const filtered=cases.filter(c=>(!q||matchCase(c))&&(!fStatus||c.status===fStatus)&&(!fCat||c.cat===fCat));
  const searchCases=q?cases.filter(matchCase).slice(0,4):[];
  const searchClients=q?Object.entries(CLIENTS).filter(([id,c])=>c.name.toLowerCase().includes(q)).slice(0,3):[];
  const caseload=Object.entries(CATS).map(([k,v])=>({name:v.label.replace("E drejta ",""),hue:v.hue,value:cases.filter(c=>c.cat===k).length+(CL_BASE[k]||0)}));

  const Delta=({v,kind})=>(<span className={"delta "+(kind||"up")}>{kind==="up"&&<ArrowUpRight size={12}/>}{v}</span>);

  /* ---------- dashboard ---------- */
  const dashboard=()=>(
    <>
      <div className="pagehead">
        <div><div className="welcome">Mirëdita, {r.who.split(" ")[0]}</div><div className="sub">E enjte, 11 qershor 2026 · përmbledhja e veprimtarisë</div></div>
        <div style={{display:"flex",gap:9,alignItems:"center"}}>
          <span className="daterange" onClick={()=>showToast("Zgjedhja e periudhës (demo)")}><Calendar size={14}/>1 Jan – 11 Qer 2026<ChevronDown size={13}/></span>
          {allowed("cases")&&<button className="btn btn-primary" onClick={()=>setModal(true)}><Plus size={15}/>Lëndë e re</button>}
        </div>
      </div>
      <div className="metrics">
        {[
          {l:"Lëndë aktive",v:cases.filter(c=>!["closed","draft"].includes(c.status)).length,d:"+3",k:"up",Icon:DUO.cases,hue:152,to:"cases",pct:78},
          {l:"Seanca këtë javë",v:4,d:"+1",k:"up",Icon:DUO.calendar,hue:265,to:"calendar",pct:57},
          {l:"Detyra për sot",v:tasks.filter(x=>x.st!=="done").length,d:"2 urgjente",k:"neutral",Icon:DUO.tasks,hue:38,to:allowed("tasks")?"tasks":"panel",pct:Math.round(tasks.filter(x=>x.st==="done").length/tasks.length*100)},
          {l:"Klientë gjithsej",v:64,d:"+5",k:"up",Icon:DUO.clients,hue:188,to:allowed("clients")?"clients":"panel",pct:82},
        ].map((m,i)=>(
          <div key={i} className="card cardpad metric" onClick={()=>go(m.to)}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}><Ring pct={m.pct} hue={m.hue} dark={dark}><m.Icon size={15}/></Ring><Delta v={m.d} kind={m.k}/></div>
            <div className="mval">{m.v}</div><div className="mlabel" style={{marginTop:8}}>{m.l}</div>
          </div>
        ))}
      </div>
      <div className="cols">
        <div style={{display:"grid",gap:16}}>
          <div className="card cardpad">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
              <div><div className="sectitle">Aktiviteti i lëndëve</div><div style={{fontSize:11.5,color:t["--ink-3"]}}>1 Jan – 11 Qer 2026</div></div>
              <div className="seg">{[["7d","7 ditë"],["30d","30 ditë"],["yr","Viti"]].map(([k,l])=><button key={k} className={range===k?"on":""} onClick={()=>setRange(k)}>{l}</button>)}</div>
            </div>
            <div style={{display:"flex",alignItems:"baseline",gap:11,marginTop:6}}><div style={{fontSize:30,fontWeight:700,letterSpacing:"-.8px"}}>248</div><span style={{fontSize:12.5,color:t["--ink-2"]}}>veprime</span><Delta v="+12%" kind="up"/></div>
            <div style={{height:150,marginTop:12}}>
              <ResponsiveContainer><BarChart data={VOL} margin={{left:-30,right:4,top:8}} barCategoryGap={2}>
                <Tooltip cursor={{fill:t["--surface-2"]}} contentStyle={tip(t)} labelFormatter={()=>""} formatter={v=>[v+" veprime",""]}/>
                <XAxis dataKey="i" hide/><YAxis hide/>
                <Bar dataKey="v" radius={[3,3,0,0]}>{VOL.map((d,i)=><Cell key={i} fill={d.hot?t["--accent"]:t["--inset"]}/>)}</Bar>
              </BarChart></ResponsiveContainer>
            </div>
          </div>
          <div className="card cardpad">
            <div className="sectitle">Lëndët e fundit <button className="link" onClick={()=>go("cases")}>Shiko të gjitha<ChevronRight size={13}/></button></div>
            <div style={{marginTop:10}}>
              {cases.slice(0,4).map(c=>(
                <div key={c.id} className="brow" onClick={()=>openCase(c.id)}>
                  <span className="spine" style={{height:34,background:hsl(cat(c.cat).hue,52,52)}}/>
                  <div style={{flex:1,minWidth:0}}><div style={{fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.title}</div><div className="mono" style={{fontSize:11.5,color:t["--ink-3"],marginTop:2}}>{c.id} · {CLIENTS[c.client].name}</div></div>
                  <Badge meta={STATUS[c.status]} dark={dark}/><span className="mono" style={{fontSize:12,color:t["--ink-2"],minWidth:64,textAlign:"right"}}>{c.updated}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{display:"grid",gap:16}}>
          <div className="card cardpad">
            <div className="sectitle">Seancat e ardhshme <button className="link" onClick={()=>go("calendar")}>Kalendari</button></div>
            <div style={{display:"grid",gap:9,marginTop:12}}>
              {hearings.slice(0,3).map((h,i)=>(
                <div key={i} className="brow" style={{border:`1px solid ${t["--border-soft"]}`,padding:10}} onClick={()=>openCase(h.case)}>
                  <div style={{textAlign:"center",width:40,flex:"none"}}><div style={{fontSize:17,fontWeight:700,color:h.soon?"hsl(354 60% 50%)":t["--ink"]}}>{h.day}</div><div style={{fontSize:9.5,color:t["--ink-3"],textTransform:"uppercase"}}>Qer</div></div>
                  <div style={{minWidth:0}}><div style={{fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{cases.find(c=>c.id===h.case)?.title}</div><div style={{fontSize:11,color:t["--ink-3"],marginTop:3}}><Clock size={10} style={{verticalAlign:-1}}/> {h.time} · {h.hall}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div className="card cardpad">
            <div className="sectitle">Veprimtaria këtë muaj</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginTop:14}}>
              {[{l:"Seanca",n:12,a:true},{l:"Detyra",n:18,a:false}].map((s,i)=>(
                <div key={i}><div style={{fontSize:12,color:t["--ink-2"]}}>{s.l}</div><div style={{fontSize:22,fontWeight:700,margin:"4px 0 8px"}}>{s.n}</div>
                  <div className="minibars">{[40,65,50,80,55,70,45].map((h,j)=><span key={j} style={{height:`${h}%`,background:s.a?(j%2?t["--accent"]:t["--accent-soft"]):t["--inset"]}}/>)}</div></div>
              ))}
            </div>
          </div>
          <div className="card cardpad">
            <div className="sectitle"><span style={{display:"inline-flex",alignItems:"center",gap:7}}><DUO.sparkles size={14} style={{color:t["--accent"]}}/>Radari i rrezikut</span><button className="link" onClick={riskPlan}>Plani me AI</button></div>
            <div style={{display:"grid",gap:9,marginTop:12}}>
              {riskItems().map((it,i)=>(
                <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",fontSize:12.5}}>
                  <span className="bdot" style={{background:it.sev==="high"?"hsl(354 65% 52%)":"hsl(38 75% 50%)",marginTop:5,flex:"none"}}/>
                  <span style={{color:t["--ink-2"],lineHeight:1.4}}>{it.txt}</span>
                </div>
              ))}
            </div>
            <button className="btn btn-ghost btn-sm" style={{width:"100%",justifyContent:"center",marginTop:12}} onClick={riskPlan}><DUO.sparkles size={13}/>Sugjero plan veprimi</button>
          </div>
          {r.money&&(
            <div className="card cardpad">
              <div className="sectitle">Të hyrat <button className="link" onClick={()=>go("finance")}>Financat</button></div>
              <div style={{fontSize:24,fontWeight:700,marginTop:8}}>€9,800</div>
              <div style={{height:90,marginTop:6}}>
                <ResponsiveContainer><AreaChart data={REVENUE} margin={{left:-40,right:0,top:4}}>
                  <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={t["--accent"]} stopOpacity={.35}/><stop offset="100%" stopColor={t["--accent"]} stopOpacity={0}/></linearGradient></defs>
                  <XAxis dataKey="m" hide/><YAxis hide/><Area type="monotone" dataKey="th" stroke={t["--accent"]} strokeWidth={2} fill="url(#g1)"/>
                </AreaChart></ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );

  /* ---------- cases ---------- */
  const casesList=()=>(
    <>
      <div className="pagehead">
        <div><div className="h1">Lëndët</div><div className="sub">{filtered.length} lëndë{(fStatus||fCat||q)?" · të filtruara":""}</div></div>
        <div style={{display:"flex",gap:8}}>
          <button className={"btn btn-ghost"+(showFilter?" ":"")} onClick={()=>setShowFilter(s=>!s)}><Filter size={15}/>Filtro</button>
          <button className="btn btn-primary" onClick={()=>setModal(true)}><Plus size={15}/>Lëndë e re</button>
        </div>
      </div>
      {showFilter&&(
        <div className="card cardpad" style={{marginBottom:14,display:"flex",gap:18,alignItems:"center",flexWrap:"wrap"}}>
          <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
            <span style={{fontSize:12,fontWeight:600,color:t["--ink-2"]}}>Statusi</span>
            <span className={"chip click"+(!fStatus?" act":"")} onClick={()=>setFStatus(null)}>Të gjitha</span>
            {Object.entries(STATUS).map(([k,s])=><span key={k} className={"chip click"+(fStatus===k?" act":"")} onClick={()=>setFStatus(k)}>{s.label}</span>)}
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <span style={{fontSize:12,fontWeight:600,color:t["--ink-2"]}}>Kategoria</span>
            <select className="input" style={{width:"auto",padding:"7px 11px"}} value={fCat} onChange={e=>setFCat(e.target.value)}>
              <option value="">Të gjitha</option>{Object.entries(CATS).map(([k,c])=><option key={k} value={k}>{c.label}</option>)}
            </select>
          </div>
          {(fStatus||fCat)&&<button className="link" onClick={()=>{setFStatus(null);setFCat("");}}>Pastro filtrat</button>}
        </div>
      )}
      {filtered.length===0?(
        <div className="card"><div className="empty"><Inbox size={28} style={{color:t["--ink-3"]}}/><div style={{fontWeight:600}}>Asnjë lëndë nuk përputhet</div><div style={{fontSize:13}}>Provoni të pastroni filtrat ose kërkimin.</div></div></div>
      ):(
        <div className="card" style={{padding:"16px 6px 6px"}}>
          <table className="table">
            <thead><tr><th>Lënda</th><th>Kategoria</th><th>Statusi</th><th>Prioriteti</th><th>Avokati</th><th>Përditësuar</th></tr></thead>
            <tbody>
              {filtered.map(c=>(
                <tr key={c.id} className="row" onClick={()=>openCase(c.id)}>
                  <td><div style={{display:"flex",gap:11,alignItems:"center"}}><span className="spine" style={{background:hsl(cat(c.cat).hue,52,52)}}/><div><div style={{fontWeight:600}}>{c.title}</div><div className="mono" style={{fontSize:11.5,color:t["--ink-3"],marginTop:2}}>{c.id} · {c.court}</div></div></div></td>
                  <td><span className="chip"><Tag size={12}/>{cat(c.cat).label}</span></td>
                  <td><EditBadge type="status" value={c.status} dark={dark} onChange={v=>updateCase(c.id,{status:v})}/></td>
                  <td><EditBadge type="prio" value={c.prio} dark={dark} onChange={v=>updateCase(c.id,{prio:v})}/></td>
                  <td><span style={{display:"inline-flex",alignItems:"center",gap:8,fontSize:12.5}}><Avatar init={c.lawyer.slice(0,1)} size={26} grn={c.lawyer==="Kastriot Feka"}/>{c.lawyer}</span></td>
                  <td className="mono" style={{fontSize:12.5,color:t["--ink-2"]}}>{c.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );

  const caseDetail=()=>{
    const c=cases.find(x=>x.id===caseId); if(!c)return null;
    const cl=CLIENTS[c.client], docs=DOCS.filter(d=>d.case===c.id), ctasks=tasks.filter(x=>x.case===c.id), hearing=hearings.find(h=>h.case===c.id);
    const notes=extraNotes[c.id]||[];
    const tabs=[{k:"overview",l:"Përmbledhje"},{k:"timeline",l:"Kronologjia"},{k:"documents",l:`Dokumentet (${docs.length})`},{k:"tasks",l:`Detyrat (${ctasks.length})`}];
    return(
      <>
        <button className="link" style={{marginBottom:14}} onClick={()=>setCaseId(null)}><ArrowLeft size={14}/>Të gjitha lëndët</button>
        <div className="pagehead">
          <div style={{display:"flex",gap:14,alignItems:"flex-start"}}>
            <span className="spine" style={{height:50,background:hsl(cat(c.cat).hue,52,52)}}/>
            <div>
              <div className="mono" style={{fontSize:12,color:t["--ink-3"],marginBottom:5}}>{c.id} · Nr. gjykate {c.court}</div>
              <div className="h1">{c.title}</div>
              <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"}}>
                <EditBadge type="status" value={c.status} dark={dark} onChange={v=>updateCase(c.id,{status:v})}/>
                <span className="chip"><Tag size={12}/>{cat(c.cat).label}</span>
                <EditBadge type="prio" value={c.prio} dark={dark} onChange={v=>updateCase(c.id,{prio:v})}/>
                <span style={{display:"inline-flex",alignItems:"center",gap:8,marginLeft:4}}><AvatarGroup names={[c.lawyer,"Eliza","Rina Gashi"]}/><span style={{fontSize:12,color:t["--ink-2"]}}>Ekipi i lëndës</span></span>
              </div>
            </div>
          </div>
        </div>
        <div className="tabs">{tabs.map(tb=><button key={tb.k} className={"tab"+(caseTab===tb.k?" on":"")} onClick={()=>setCaseTab(tb.k)}>{tb.l}</button>)}</div>
        {caseTab==="overview"&&(
          <div className="cols">
            <div className="card cardpad">
              <div className="sectitle">Detajet e lëndës</div>
              <div style={{display:"grid",gap:13,marginTop:16}}>
                {[["Avokati i caktuar",c.lawyer],["Klienti",cl.name],["Kategoria",cat(c.cat).label],["Seanca e radhës",hearing?`${hearing.date} · ${hearing.time} · ${hearing.court}`:"—"],["Përditësuar",c.updated]].map(([k,v])=>(
                  <div key={k} style={{display:"flex",justifyContent:"space-between",gap:16,fontSize:13.5,borderBottom:`1px solid ${t["--border-soft"]}`,paddingBottom:12}}><span style={{color:t["--ink-2"]}}>{k}</span><span style={{fontWeight:600,textAlign:"right"}}>{v}</span></div>
                ))}
              </div>
              <div style={{marginTop:16,display:"flex",gap:8,flexWrap:"wrap"}}>
                <button className="btn btn-primary btn-sm" onClick={()=>caseSummary(c)}><DUO.sparkles size={14}/>Përmbledhje me AI</button>
                <button className="btn btn-ghost btn-sm" onClick={()=>setDraftModal(true)}><DUO.sparkles size={14}/>Harto me AI</button>
                <button className="btn btn-ghost btn-sm" onClick={()=>setCaseTab("timeline")}><MessageSquare size={14}/>Shto shënim</button>
              </div>
            </div>
            <div className="card cardpad" style={{cursor:"pointer"}} onClick={()=>setClientId(c.client)}>
              <div className="sectitle">Klienti <ChevronRight size={15}/></div>
              <div style={{display:"flex",gap:12,alignItems:"center",marginTop:16}}><Avatar init={cl.type==="Biznes"?<Building2 size={18}/>:cl.name.slice(0,1)} size={44}/><div><div style={{fontWeight:600}}>{cl.name}</div><div style={{fontSize:12,color:t["--ink-3"]}}>{cl.type} · {cl.muni}</div></div></div>
              <div style={{marginTop:14,display:"grid",gap:9,fontSize:12.5,color:t["--ink-2"]}}><span><Phone size={12} style={{verticalAlign:-1}}/> {cl.phone}</span><span><Mail size={12} style={{verticalAlign:-1}}/> {cl.email}</span></div>
            </div>
          </div>
        )}
        {caseTab==="timeline"&&(()=>{
          const cevents=hearings.filter(h=>h.case===c.id);
          return (
          <div className="cols">
            <div className="card cardpad">
              <div className="sectitle">Kronologjia e lëndës</div>
              <div className="composer">
                <input className="input" placeholder="Shto një koment ose shënim…" value={noteDraft} onChange={e=>setNoteDraft(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addNote(c.id)}/>
                <button className="btn btn-primary btn-sm" onClick={()=>addNote(c.id)}>Shto</button>
              </div>
              <div className="tl" style={{marginTop:10}}>
                {[...notes.map(n=>({type:"note",...n})),...TIMELINE].map((e,i,arr)=>{
                  const I=TL_ICON[e.type],hue=TL_HUE[e.type],key=c.id+"-"+i,open=tlOpen[key];
                  const expandable=e.detail||e.steps;
                  return(
                  <div className="tl-item" key={i}>
                    <div className="tl-rail"><span className="tl-node" style={{background:dark?hsl(hue,32,16):hsl(hue,68,95),color:dark?hsl(hue,58,68):hsl(hue,58,42)}}><I size={14}/></span>{i<arr.length-1&&<span className="tl-line"/>}</div>
                    <div style={{flex:1,minWidth:0}}>
                      <div className={"tl-card"+(expandable?" click":"")} onClick={()=>expandable&&setTlOpen(o=>({...o,[key]:!o[key]}))}>
                        <div style={{display:"flex",justifyContent:"space-between",gap:10,alignItems:"flex-start"}}>
                          <div className="tl-txt" style={{fontWeight:e.type==="note"?600:500}}>{e.type==="note"?"“"+e.txt+"”":e.txt}</div>
                          {expandable&&<ChevronDown size={15} style={{color:t["--ink-3"],transform:open?"rotate(180deg)":"none",transition:".15s",flex:"none",marginTop:2}}/>}
                        </div>
                        <div className="tl-meta">{e.who} · {e.when}</div>
                        {open&&e.detail&&<div style={{marginTop:10,fontSize:13,lineHeight:1.55,color:t["--ink-2"],borderTop:`1px solid ${t["--border-soft"]}`,paddingTop:10}}>{e.detail}</div>}
                        {open&&e.steps&&<div style={{marginTop:10,borderTop:`1px solid ${t["--border-soft"]}`,paddingTop:10,display:"grid",gap:8}}>
                          {e.steps.map((s,j)=><div key={j} style={{display:"flex",gap:9,fontSize:12.5,color:t["--ink-2"]}}><span className="bdot" style={{background:hsl(265,48,55),marginTop:6}}/><span>{s}</span></div>)}
                        </div>}
                      </div>
                    </div>
                  </div>);})}
              </div>
            </div>
            <div style={{display:"grid",gap:16}}>
              <div className="card cardpad">
                <div className="sectitle">Seancat & afatet <button className="link" onClick={()=>setEvtModal(true)}><Plus size={13}/>Shto ngjarje</button></div>
                <div style={{display:"grid",gap:9,marginTop:12}}>
                  {cevents.length===0?<div style={{fontSize:12.5,color:t["--ink-3"]}}>Asnjë ngjarje e planifikuar.</div>:cevents.sort((a,b)=>a.day-b.day).map((h,i)=>(
                    <div key={i} className="brow" style={{border:`1px solid ${t["--border-soft"]}`,padding:10}} onClick={()=>{go("calendar");}}>
                      <div style={{textAlign:"center",width:40,flex:"none"}}><div style={{fontSize:17,fontWeight:700,color:h.soon?"hsl(354 60% 50%)":t["--ink"]}}>{h.day||"—"}</div><div style={{fontSize:9.5,color:t["--ink-3"],textTransform:"uppercase"}}>Qer</div></div>
                      <div style={{minWidth:0,flex:1}}><div style={{fontSize:13,fontWeight:600}}>{h.kind||"Seancë"}</div><div style={{fontSize:11,color:t["--ink-3"],marginTop:3}}><Clock size={10} style={{verticalAlign:-1}}/> {h.time}{h.court&&h.court!=="—"?" · "+h.court:""}</div></div>
                    </div>
                  ))}
                </div>
                <button className="btn btn-ghost btn-sm" style={{width:"100%",justifyContent:"center",marginTop:12}} onClick={()=>go("calendar")}><Calendar size={13}/>Hap kalendarin</button>
              </div>
            </div>
          </div>);
        })()}
        {caseTab==="documents"&&docTable(docs)}
        {caseTab==="tasks"&&taskList(ctasks)}
      </>
    );
  };

  const docTable=rows=>(
    <div className="card" style={{padding:"16px 6px 6px"}}>
      <table className="table">
        <thead><tr><th>Dokumenti</th><th>Kategoria</th><th>Versioni</th><th>Madhësia</th><th>Data</th><th></th></tr></thead>
        <tbody>
          {rows.map((d,i)=>(
            <tr key={i} className="row" onClick={()=>showToast("Historiku i versioneve: v1…v"+d.v)}>
              <td><div style={{display:"flex",gap:11,alignItems:"center"}}><Glyph Icon={DUO.documents} hue={{PDF:354,DOCX:212,XLSX:152,ZIP:38}[d.kind]} dark={dark}/><div><div style={{fontWeight:600}}>{d.name}</div><div style={{fontSize:11,color:t["--ink-3"]}}>{d.case}</div></div></div></td>
              <td><span className="chip">{d.cat}</span></td>
              <td><span className="chip" style={{color:t["--accent-ink"],borderColor:t["--accent"]}}>v{d.v}</span></td>
              <td className="mono" style={{fontSize:12.5}}>{d.size}</td>
              <td className="mono" style={{fontSize:12.5,color:t["--ink-2"]}}>{d.date}</td>
              <td style={{textAlign:"right",whiteSpace:"nowrap"}}><button className="iconbtn" style={{width:32,height:32,marginRight:4}} title="Analizo me AI" onClick={e=>{e.stopPropagation();analyzeDocRow(d);}}><DUO.sparkles size={14}/></button><button className="iconbtn" style={{width:32,height:32}} onClick={e=>{e.stopPropagation();showToast("Po shkarkohet "+d.name,Download);}}><Download size={14}/></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const taskList=rows=>(
    <div style={{display:"grid",gap:10}}>
      {rows.map(x=>(
        <div key={x.id} className="card cardpad" style={{display:"flex",alignItems:"center",gap:14}}>
          <button onClick={()=>toggleTask(x.id)} style={{width:20,height:20,borderRadius:6,border:`2px solid ${x.st==="done"?t["--accent"]:t["--border-strong"]}`,background:x.st==="done"?t["--accent"]:"transparent",flex:"none",cursor:"pointer",display:"grid",placeItems:"center",padding:0}}>{x.st==="done"&&<Check size={12} color="#fff"/>}</button>
          <div style={{flex:1,minWidth:0,cursor:"pointer"}} onClick={()=>setTaskOpen(x.id)}><div style={{fontWeight:600,textDecoration:x.st==="done"?"line-through":"none",color:x.st==="done"?t["--ink-3"]:t["--ink"]}}>{x.t}</div><div style={{fontSize:12,color:t["--ink-3"],marginTop:3}}>{x.who} · {x.case}</div></div>
          <Badge meta={ST_META[x.st]} dark={dark}/><span className="chip"><Clock size={12}/>{x.due}</span><span className="bdot" style={{background:hsl(PRIO[x.prio].hue,65,50)}}/>
        </div>
      ))}
    </div>
  );

  const clientsList=()=>(
    <>
      <div className="pagehead"><div><div className="h1">Klientët</div><div className="sub">{Object.keys(CLIENTS).length} klientë të regjistruar</div></div>{(role==="partner"||role==="sekretar")&&<button className="btn btn-primary" onClick={()=>showToast("Forma e klientit të ri (demo)")}><Plus size={15}/>Klient i ri</button>}</div>
      <div className="metrics">
        {Object.entries(CLIENTS).map(([id,cl])=>{const n=cases.filter(c=>c.client===id).length;return(
          <div key={id} className="card cardpad metric" onClick={()=>setClientId(id)}>
            <div style={{display:"flex",gap:12,alignItems:"center"}}><Avatar init={cl.type==="Biznes"?<Building2 size={16}/>:cl.name.slice(0,1)}/><div><div style={{fontWeight:600,fontSize:14}}>{cl.name}</div><div style={{fontSize:11.5,color:t["--ink-3"]}}>{cl.type} · {cl.muni}</div></div></div>
            <div style={{fontSize:11.5,color:t["--ink-3"],marginTop:14}}>{n} lëndë aktive</div>
          </div>);})}
      </div>
    </>
  );

  const clientDetail=()=>{
    const cl=CLIENTS[clientId], ccases=cases.filter(c=>c.client===clientId), inv=INVOICES.filter(i=>i.client===cl.name);
    return(
      <>
        <button className="link" style={{marginBottom:14}} onClick={()=>setClientId(null)}><ArrowLeft size={14}/>{caseId?"Lënda":"Klientët"}</button>
        <div className="pagehead"><div style={{display:"flex",gap:14,alignItems:"center"}}><Avatar init={cl.type==="Biznes"?<Building2 size={22}/>:cl.name.slice(0,1)} size={52}/><div><div className="h1">{cl.name}</div><div className="sub">{cl.type} · {cl.muni}</div></div></div></div>
        <div className="cols">
          <div className="card" style={{padding:"16px 6px 6px"}}>
            <div className="sectitle" style={{padding:"0 14px 6px"}}>Lëndët e klientit</div>
            <table className="table"><tbody>
              {ccases.map(c=>(<tr key={c.id} className="row" onClick={()=>{openCase(c.id);}}><td><div style={{display:"flex",gap:11,alignItems:"center"}}><span className="spine" style={{background:hsl(cat(c.cat).hue,52,52)}}/><div><div style={{fontWeight:600}}>{c.title}</div><div className="mono" style={{fontSize:11.5,color:t["--ink-3"]}}>{c.id}</div></div></div></td><td style={{textAlign:"right"}}><Badge meta={STATUS[c.status]} dark={dark}/></td></tr>))}
            </tbody></table>
          </div>
          <div style={{display:"grid",gap:16}}>
            <div className="card cardpad"><div className="sectitle">Të dhënat</div><div style={{display:"grid",gap:11,marginTop:14,fontSize:13}}><span><Phone size={13} style={{verticalAlign:-2,color:t["--ink-3"]}}/> {cl.phone}</span><span><Mail size={13} style={{verticalAlign:-2,color:t["--ink-3"]}}/> {cl.email}</span><span><Hash size={13} style={{verticalAlign:-2,color:t["--ink-3"]}}/> {cl.fiscal?`Nr. fiskal ${cl.fiscal}`:`Nr. personal ${cl.id2}`}</span></div></div>
            {r.money&&inv.length>0&&(<div className="card cardpad"><div className="sectitle">Faturat</div><div style={{display:"grid",gap:10,marginTop:12}}>{inv.map(i=>(<div key={i.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:13}}><span className="mono" style={{color:t["--ink-2"]}}>{i.id}</span><span style={{display:"flex",gap:9,alignItems:"center"}}><b className="mono">€{i.amount.toLocaleString()}</b><Badge meta={INV_META[i.st]} dark={dark}/></span></div>))}</div></div>)}
          </div>
        </div>
      </>
    );
  };

  const documentsView=()=>(<><div className="pagehead"><div><div className="h1">Dokumentet</div><div className="sub">Arkivi digjital · versionim automatik</div></div><div style={{display:"flex",gap:8}}><button className="btn btn-ghost" onClick={()=>fileRef.current&&fileRef.current.click()}><DUO.sparkles size={15}/>Analizo dokument (AI)</button><button className="btn btn-primary" onClick={()=>showToast("Ngarkimi i dokumentit (demo)",Paperclip)}><Plus size={15}/>Ngarko</button></div></div>{docTable(DOCS)}</>);

  const calendarView=()=>{
    const month=Array.from({length:35},(_,i)=>i+1);
    const week=[8,9,10,11,12,13,14];
    const dayEvents=hearings.filter(h=>h.day===12);
    return(
      <>
        <div className="pagehead"><div><div className="h1">Kalendari</div><div className="sub">Qershor 2026 · seanca, takime dhe afate</div></div><div className="seg">{["Ditor","Javor","Mujor"].map(m=><button key={m} className={calMode===m?"on":""} onClick={()=>setCalMode(m)}>{m}</button>)}</div></div>
        {calMode==="Mujor"&&(
          <div className="card cardpad"><div className="cal">
            {["Hën","Mar","Mër","Enj","Pre","Sht","Die"].map(d=><div key={d} className="cal-h">{d}</div>)}
            {month.map((d,i)=>{const valid=d<=30,evs=hearings.filter(h=>h.day===d);return(<div key={i} className={"cal-c"+(valid?"":" dim")}><span style={{fontWeight:600}}>{valid?d:""}</span>{evs.map((e,j)=><div key={j} className="cal-ev" onClick={()=>openCase(e.case)} style={{background:e.soon?"hsl(354 70% 96%)":t["--accent-soft"],color:e.soon?"hsl(354 60% 42%)":t["--accent-ink"]}}>{e.time} {cases.find(c=>c.id===e.case)?.title.split(" ")[0]}</div>)}</div>);})}
          </div></div>
        )}
        {calMode==="Javor"&&(
          <div className="card cardpad"><div className="cal">
            {week.map(d=><div key={d} className="cal-h">{["Hën","Mar","Mër","Enj","Pre","Sht","Die"][week.indexOf(d)]} {d}</div>)}
            {week.map(d=>{const evs=hearings.filter(h=>h.day===d);return(<div key={d} className="cal-c" style={{minHeight:160}}>{evs.length===0?<span style={{fontSize:11,color:t["--ink-3"]}}>—</span>:evs.map((e,j)=><div key={j} className="cal-ev" onClick={()=>openCase(e.case)} style={{background:e.soon?"hsl(354 70% 96%)":t["--accent-soft"],color:e.soon?"hsl(354 60% 42%)":t["--accent-ink"]}}>{e.time} {cases.find(c=>c.id===e.case)?.title.split(" ")[0]}</div>)}</div>);})}
          </div></div>
        )}
        {calMode==="Ditor"&&(
          <div className="card cardpad"><div style={{fontWeight:700,marginBottom:12}}>E enjte, 12 qershor 2026</div>
            {dayEvents.length===0?<div className="empty"><Calendar size={26} style={{color:t["--ink-3"]}}/><div>Asnjë ngjarje këtë ditë</div></div>:dayEvents.map((e,i)=>(
              <div key={i} className="brow" style={{border:`1px solid ${t["--border-soft"]}`,marginBottom:8}} onClick={()=>openCase(e.case)}>
                <div className="mono" style={{fontWeight:700,width:54}}>{e.time}</div>
                <div style={{flex:1}}><div style={{fontWeight:600}}>{cases.find(c=>c.id===e.case)?.title}</div><div style={{fontSize:12,color:t["--ink-3"],marginTop:2}}>{e.court} · {e.hall}</div></div>
                <Badge meta={{label:"Seancë",hue:265,sat:48}} dark={dark}/>
              </div>
            ))}
          </div>
        )}
      </>
    );
  };

  const tasksBoard=()=>(
    <>
      <div className="pagehead"><div><div className="h1">Detyrat</div><div className="sub">{tasks.length} detyra · tërhiq një kartë për të ndryshuar statusin, ose kliko për detaje</div></div><button className="btn btn-primary" onClick={()=>showToast("Forma e detyrës (demo)",CheckSquare)}><Plus size={15}/>Detyrë e re</button></div>
      <div className="board">
        {TASK_COLS.map(col=>{const items=tasks.filter(x=>x.st===col.key);return(
          <div key={col.key} className={"col"+(dragCol===col.key?" drop":"")}
            onDragOver={e=>{e.preventDefault();if(dragCol!==col.key)setDragCol(col.key);}}
            onDragLeave={e=>{if(e.currentTarget===e.target)setDragCol(null);}}
            onDrop={e=>{e.preventDefault();if(dragId){const tk=tasks.find(o=>o.id===dragId);if(tk&&tk.st!==col.key){updateTask(dragId,{st:col.key},`Statusi → ${col.label}`);showToast(`Lëvizur te “${col.label}”`,Check);}}setDragId(null);setDragCol(null);}}>
            <div className="colhead">{col.label}<span className="count">{items.length}</span></div>
            {items.map(x=>(
              <div key={x.id} className={"tcard"+(dragId===x.id?" dragging":"")} draggable
                onDragStart={e=>{setDragId(x.id);e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",x.id);}catch(err){}}}
                onDragEnd={()=>{setDragId(null);setDragCol(null);}}
                onClick={()=>setTaskOpen(x.id)}>
                <div style={{fontSize:13,fontWeight:600,lineHeight:1.35,textDecoration:x.st==="done"?"line-through":"none",color:x.st==="done"?t["--ink-3"]:t["--ink"]}}>{x.t}</div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:10}}><span className="mono" style={{fontSize:11,color:t["--ink-3"]}}>{x.case}</span><span className="bdot" style={{background:hsl(PRIO[x.prio].hue,65,50)}}/></div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:9}}><span style={{display:"flex",alignItems:"center",gap:7,fontSize:11.5,color:t["--ink-2"]}}><Avatar init={x.who.slice(0,1)} size={20}/>{x.who.split(" ")[0]}</span><span style={{fontSize:11.5,color:t["--ink-2"]}}><Clock size={11} style={{verticalAlign:-1}}/> {x.due}</span></div>
              </div>
            ))}
            {items.length===0&&<div style={{fontSize:11.5,color:t["--ink-3"],textAlign:"center",padding:"14px 0",border:`1px dashed ${t["--border"]}`,borderRadius:10}}>Lësho këtu</div>}
          </div>);})}
      </div>
    </>
  );

  const finance=()=>{
    const rows=employees.map(e=>({...e,...payroll(e.gross)}));
    const tGross=rows.reduce((s,e)=>s+e.gross,0), tNet=rows.reduce((s,e)=>s+e.net,0);
    const tEmpPen=rows.reduce((s,e)=>s+e.empPension,0), tPit=rows.reduce((s,e)=>s+e.pit,0), tErPen=rows.reduce((s,e)=>s+e.erPension,0);
    const tErCost=rows.reduce((s,e)=>s+e.erCost,0), tContrib=tEmpPen+tErPen+tPit;
    const recur=expenses.reduce((s,x)=>s+x.amount,0), monthlyExp=tErCost+recur;
    const out=INVOICES.filter(i=>i.st!=="paid").reduce((s,i)=>s+i.amount,0), profit=MONTHLY_INCOME-monthlyExp;
    const byCat={}; expenses.forEach(x=>{byCat[x.cat]=(byCat[x.cat]||0)+x.amount;});
    const comp=[{l:"Paga & kontribute",v:tErCost,hue:152},...Object.entries(byCat).map(([k,v],i)=>({l:k,v,hue:[32,188,258,354,38][i%5]}))];
    const compMax=Math.max(...comp.map(c=>c.v));
    const tabs=[{k:"overview",l:"Përmbledhje"},{k:"payroll",l:"Paga"},{k:"expenses",l:"Shpenzimet"},{k:"invoices",l:"Faturat"}];
    return(
      <>
        <div className="pagehead"><div><div className="h1">Financat</div><div className="sub">Qershor 2026 · të hyra, paga dhe shpenzime</div></div><button className="btn btn-ghost" onClick={()=>showToast("Po eksportohet raporti…",Download)}><Download size={15}/>Eksporto</button></div>
        <div className="tabs">{tabs.map(tb=><button key={tb.k} className={"tab"+(financeTab===tb.k?" on":"")} onClick={()=>setFinanceTab(tb.k)}>{tb.l}</button>)}</div>

        {financeTab==="overview"&&<>
          <div className="metrics">
            {[{l:"Të hyra mujore",v:eur(MONTHLY_INCOME),hue:152,Icon:DUO.income,d:"+8%"},{l:"Shpenzime mujore",v:eur(monthlyExp),hue:24,Icon:DUO.finance},{l:"Fitimi mujor",v:eur(profit),hue:212,Icon:DUO.reports},{l:"Të papaguara",v:eur(out),hue:354,Icon:DUO.alert}].map((m,i)=>(
              <div key={i} className="card cardpad"><div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}><Glyph Icon={m.Icon} hue={m.hue} dark={dark}/>{m.d&&<Delta v={m.d} kind="up"/>}</div><div className="mval" style={{fontSize:23,marginTop:11}}>{m.v}</div><div className="mlabel" style={{marginTop:8}}>{m.l}</div></div>
            ))}
          </div>
          <div className="cols">
            <div className="card cardpad"><div className="sectitle">Të hyrat vs. shpenzimet</div><div style={{height:230,marginTop:14}}>
              <ResponsiveContainer><AreaChart data={REVENUE} margin={{left:-10,right:6,top:6}}>
                <defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={t["--accent"]} stopOpacity={.3}/><stop offset="100%" stopColor={t["--accent"]} stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke={t["--border"]} vertical={false}/><XAxis dataKey="m" tick={{fill:t["--ink-3"],fontSize:11}} axisLine={false} tickLine={false}/><YAxis tick={{fill:t["--ink-3"],fontSize:11}} axisLine={false} tickLine={false}/><Tooltip contentStyle={tip(t)}/>
                <Area type="monotone" dataKey="th" stroke={t["--accent"]} strokeWidth={2} fill="url(#g2)" name="Të hyra"/><Area type="monotone" dataKey="sh" stroke={t["--ink-3"]} strokeWidth={2} fill="none" name="Shpenzime"/>
              </AreaChart></ResponsiveContainer>
            </div></div>
            <div className="card cardpad"><div className="sectitle">Përbërja e shpenzimeve mujore</div>
              <div style={{display:"grid",gap:13,marginTop:16}}>
                {comp.map((c,i)=>(<div key={i}><div style={{display:"flex",justifyContent:"space-between",fontSize:12.5,marginBottom:6}}><span style={{color:t["--ink-2"]}}>{c.l}</span><span className="mono" style={{fontWeight:600}}>{eur(c.v)}</span></div><div style={{height:7,borderRadius:6,background:t["--inset"]}}><div style={{width:`${(c.v/compMax)*100}%`,height:"100%",borderRadius:6,background:hsl(c.hue,52,52)}}/></div></div>))}
              </div>
              <div style={{marginTop:16,paddingTop:14,borderTop:`1px solid ${t["--border-soft"]}`,display:"flex",justifyContent:"space-between",fontSize:13}}><span style={{color:t["--ink-2"]}}>Totali mujor</span><b className="mono">{eur(monthlyExp)}</b></div>
            </div>
          </div>
        </>}

        {financeTab==="payroll"&&<>
          <div className="metrics">
            {[{l:"Listë pagash (bruto)",v:eur(tGross),hue:212,Icon:DUO.finance},{l:"Pagat neto",v:eur(tNet),hue:152,Icon:DUO.income},{l:"Tatim + kontribute",v:eur(tContrib),hue:38,Icon:DUO.reports},{l:"Kosto për firmën",v:eur(tErCost),hue:354,Icon:DUO.cases}].map((m,i)=>(
              <div key={i} className="card cardpad"><div className="mlabel"><Glyph Icon={m.Icon} hue={m.hue} dark={dark}/>{m.l}</div><div className="mval" style={{fontSize:22}}>{m.v}</div></div>
            ))}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,margin:"2px 2px 12px",flexWrap:"wrap"}}>
            <span style={{fontSize:12,color:t["--ink-3"]}}>{rows.length} punonjës · shkallët tatimore të Kosovës (0/4/8/10%) + pension 5%+5%</span>
            <button className="btn btn-primary btn-sm" onClick={()=>setEmpModal(true)}><Plus size={14}/>Shto punonjës</button>
          </div>
          <div className="card" style={{padding:"16px 6px 6px"}}>
            <table className="table">
              <thead><tr><th>Punonjësi</th><th>Lloji</th><th style={{textAlign:"right"}}>Bruto</th><th style={{textAlign:"right"}}>Tatimi</th><th style={{textAlign:"right"}}>Pensioni</th><th style={{textAlign:"right"}}>Neto</th><th style={{textAlign:"right"}}>Kosto firma</th></tr></thead>
              <tbody>{rows.map(e=>(
                <tr key={e.id} className="row" onClick={()=>setPayslip(e.id)}>
                  <td><div style={{display:"flex",gap:11,alignItems:"center"}}><Avatar init={e.name.slice(0,1)} size={30} grn={e.id==="em1"}/><div><div style={{fontWeight:600}}>{e.name}</div><div style={{fontSize:11,color:t["--ink-3"]}}>{e.position}</div></div></div></td>
                  <td><span className="chip">{e.type}</span></td>
                  <td className="mono" style={{textAlign:"right",fontWeight:600}}>{eur(e.gross)}</td>
                  <td className="mono" style={{textAlign:"right",color:t["--ink-2"]}}>{eur(e.pit)}</td>
                  <td className="mono" style={{textAlign:"right",color:t["--ink-2"]}}>{eur(e.empPension)}</td>
                  <td className="mono" style={{textAlign:"right",fontWeight:600,color:t["--accent-ink"]}}>{eur(e.net)}</td>
                  <td className="mono" style={{textAlign:"right"}}>{eur(e.erCost)}</td>
                </tr>))}
              </tbody>
            </table>
          </div>
        </>}

        {financeTab==="expenses"&&<>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,margin:"0 2px 12px",flexWrap:"wrap"}}>
            <span style={{fontSize:12,color:t["--ink-3"]}}>Shpenzime të përsëritura · totali mujor {eur(recur)}</span>
            <button className="btn btn-primary btn-sm" onClick={()=>setExpModal(true)}><Plus size={14}/>Shto shpenzim</button>
          </div>
          <div className="card" style={{padding:"16px 6px 6px"}}>
            <table className="table">
              <thead><tr><th>Shpenzimi</th><th>Kategoria</th><th>Frekuenca</th><th style={{textAlign:"right"}}>Shuma</th></tr></thead>
              <tbody>
                {expenses.map(x=>(
                  <tr key={x.id} className="row" onClick={()=>showToast(x.label)}>
                    <td><div style={{display:"flex",gap:11,alignItems:"center"}}><Glyph Icon={x.Icon||Wallet} hue={x.hue} dark={dark}/><div style={{fontWeight:600}}>{x.label}</div></div></td>
                    <td><span className="chip">{x.cat}</span></td>
                    <td style={{fontSize:12.5,color:t["--ink-2"]}}>{x.freq}</td>
                    <td className="mono" style={{textAlign:"right",fontWeight:600}}>{eur(x.amount)}</td>
                  </tr>))}
                <tr><td colSpan={3} style={{fontWeight:700,borderTop:`2px solid ${t["--border"]}`}}>Totali mujor</td><td className="mono" style={{textAlign:"right",fontWeight:700,borderTop:`2px solid ${t["--border"]}`}}>{eur(recur)}</td></tr>
              </tbody>
            </table>
          </div>
        </>}

        {financeTab==="invoices"&&(
          <div className="card" style={{padding:"16px 6px 6px"}}>
            <table className="table"><thead><tr><th>Klienti</th><th style={{textAlign:"right"}}>Shuma</th><th style={{textAlign:"right"}}>Statusi</th></tr></thead>
            <tbody>{INVOICES.map(i=>(<tr key={i.id} className="row" onClick={()=>showToast("Fatura "+i.id)}><td><div style={{fontWeight:600}}>{i.client}</div><div className="mono" style={{fontSize:11.5,color:t["--ink-3"]}}>{i.id}</div></td><td style={{textAlign:"right"}}><b className="mono">{eur(i.amount)}</b></td><td style={{textAlign:"right",width:1}}><Badge meta={INV_META[i.st]} dark={dark}/></td></tr>))}</tbody></table>
          </div>
        )}
      </>
    );
  };

  const reports=()=>{
    const cats=["Të gjitha","Lëndë","Performancë","Klientë","Financa"];
    const list=REPORTS.filter(rp=>(repCat==="Të gjitha"||rp.cat===repCat));
    const allSel=list.length>0&&list.every(rp=>repSel.includes(rp.id));
    const toggle=id=>setRepSel(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);
    const toggleAll=()=>setRepSel(allSel?repSel.filter(id=>!list.some(rp=>rp.id===id)):[...new Set([...repSel,...list.map(rp=>rp.id)])]);
    return(
    <>
      <div className="pagehead"><div><div className="h1">Raportet</div><div className="sub">Zgjidhni, filtroni dhe shkarkoni raportet</div></div>
        <button className="btn btn-primary" disabled={repSel.length===0} style={repSel.length===0?{opacity:.5,cursor:"default"}:{}} onClick={()=>repSel.length&&showToast(`Po shkarkohen ${repSel.length} raporte (${repFmt})`,Download)}><Download size={15}/>Shkarko {repSel.length>0?`(${repSel.length})`:""}</button>
      </div>
      <div className="card cardpad" style={{marginBottom:14,display:"flex",gap:18,alignItems:"center",flexWrap:"wrap"}}>
        <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
          <span style={{fontSize:12,fontWeight:600,color:t["--ink-2"]}}>Kategoria</span>
          {cats.map(cc=><span key={cc} className={"chip click"+(repCat===cc?" act":"")} onClick={()=>setRepCat(cc)}>{cc}</span>)}
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <span style={{fontSize:12,fontWeight:600,color:t["--ink-2"]}}>Periudha</span>
          <select className="input" style={{width:"auto",padding:"7px 11px"}} value={repPer} onChange={e=>setRepPer(e.target.value)}><option>Mujore</option><option>Tremujore</option><option>Vjetore</option></select>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <span style={{fontSize:12,fontWeight:600,color:t["--ink-2"]}}>Formati</span>
          <div className="seg">{["PDF","Excel"].map(f=><button key={f} className={repFmt===f?"on":""} onClick={()=>setRepFmt(f)}>{f}</button>)}</div>
        </div>
      </div>
      <div className="card" style={{padding:"16px 6px 6px"}}>
        <table className="table">
          <thead><tr>
            <th style={{width:1}}><button onClick={toggleAll} style={{width:18,height:18,borderRadius:5,border:`2px solid ${allSel?t["--accent"]:t["--border-strong"]}`,background:allSel?t["--accent"]:"transparent",cursor:"pointer",display:"grid",placeItems:"center",padding:0}}>{allSel&&<Check size={11} color="#fff"/>}</button></th>
            <th>Raporti</th><th>Kategoria</th><th>Periudha</th><th style={{textAlign:"right"}}>Veprim</th>
          </tr></thead>
          <tbody>
            {list.map(rp=>{const sel=repSel.includes(rp.id);return(
              <tr key={rp.id} className="row" onClick={()=>toggle(rp.id)}>
                <td><button onClick={e=>{e.stopPropagation();toggle(rp.id);}} style={{width:18,height:18,borderRadius:5,border:`2px solid ${sel?t["--accent"]:t["--border-strong"]}`,background:sel?t["--accent"]:"transparent",cursor:"pointer",display:"grid",placeItems:"center",padding:0}}>{sel&&<Check size={11} color="#fff"/>}</button></td>
                <td><div style={{fontWeight:600}}>{rp.name}</div><div style={{fontSize:11.5,color:t["--ink-3"],marginTop:2}}>{rp.desc}</div></td>
                <td><span className="chip">{rp.cat}</span></td>
                <td style={{fontSize:12.5,color:t["--ink-2"]}}>{repPer}</td>
                <td style={{textAlign:"right"}}><button className="btn btn-ghost btn-sm" onClick={e=>{e.stopPropagation();showToast(`Po shkarkohet “${rp.name}” (${repFmt})`,Download);}}><Download size={13}/>{repFmt}</button></td>
              </tr>);})}
            {list.length===0&&<tr><td colSpan={5}><div className="empty"><Inbox size={26} style={{color:t["--ink-3"]}}/><div>Asnjë raport në këtë kategori</div></div></td></tr>}
          </tbody>
        </table>
      </div>
    </>
    );
  };

  const audit=()=>(
    <>
      <div className="pagehead"><div><div className="h1" style={{display:"flex",alignItems:"center",gap:9}}>Gjurmët <Lock size={17} style={{color:t["--accent"]}}/></div><div className="sub">Regjistër i pandryshueshëm · i ndërlidhur me hash · nuk fshihet</div></div></div>
      <div className="card" style={{padding:"16px 6px 6px"}}><table className="table"><thead><tr><th>Përdoruesi</th><th>Veprimi</th><th>Koha</th><th>IP</th><th>Pajisja</th></tr></thead><tbody>{AUDIT.map((a,i)=>(<tr key={i} className="row" onClick={()=>showToast("Hyrje e regjistruar · "+a.ts)}><td style={{fontWeight:600}}>{a.user}</td><td style={{fontSize:12.5}}>{a.act}</td><td className="mono" style={{fontSize:12,color:t["--ink-2"]}}>{a.ts}</td><td className="mono" style={{fontSize:12,color:t["--ink-3"]}}>{a.ip}</td><td style={{fontSize:12,color:t["--ink-3"]}}>{a.dev}</td></tr>))}</tbody></table></div>
    </>
  );

  const settingsView=()=>(
    <>
      <div className="pagehead"><div><div className="h1">Cilësimet</div><div className="sub">Ekipi, kategoritë dhe siguria</div></div></div>
      <div className="cols">
        <div style={{display:"grid",gap:16}}>
          <div className="card cardpad"><div className="sectitle">Ekipi <button className="btn btn-ghost btn-sm" onClick={()=>showToast("Ftesa e anëtarit (demo)")}><Plus size={13}/>Shto anëtar</button></div>
            <div style={{marginTop:8}}>{TEAM.map(m=>(<div key={m.id} className="brow" onClick={()=>showToast(m.name+" · "+m.role)}><Avatar init={m.init} grn={m.id==="kf"}/><div style={{flex:1}}><div style={{fontWeight:600}}>{m.name}{m.ph&&<span style={{fontSize:10,color:t["--ink-3"],fontWeight:500}}> · placeholder</span>}</div><div style={{fontSize:11.5,color:t["--ink-3"]}}>{m.handle}</div></div><span className="chip">{m.role}</span></div>))}</div>
          </div>
          <div className="card cardpad"><div className="sectitle">Kategoritë e lëndëve</div><div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:14}}>{Object.values(CATS).map(c=><span key={c.label} className="chip"><span className="bdot" style={{background:hsl(c.hue,52,52)}}/>{c.label}</span>)}<button className="chip click" style={{color:t["--accent-ink"]}} onClick={()=>showToast("Kategori e re (demo)")}><Plus size={12}/>Shto</button></div></div>
        </div>
        <div className="card cardpad"><div className="sectitle">Siguria</div><div style={{display:"grid",gap:14,marginTop:14,fontSize:13}}>{[["Vërtetim me dy faktorë (2FA)"],["Skadimi i sesionit (30 min)"],["Menaxhimi i pajisjeve"]].map(([k])=>(<div key={k} style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span>{k}</span><span style={{width:38,height:22,borderRadius:999,background:t["--accent"],position:"relative",cursor:"pointer"}} onClick={()=>showToast("Cilësim i përditësuar")}><span style={{position:"absolute",top:2,right:2,width:18,height:18,borderRadius:"50%",background:"#fff"}}/></span></div>))}</div></div>
      </div>
    </>
  );

  const renderView=()=>{
    if(clientId)return clientDetail();
    if(caseId)return caseDetail();
    switch(view){
      case"panel":return dashboard(); case"cases":return casesList(); case"clients":return clientsList();
      case"documents":return documentsView(); case"calendar":return calendarView(); case"tasks":return tasksBoard();
      case"finance":return finance(); case"reports":return reports(); case"audit":return audit(); case"settings":return settingsView();
      default:return dashboard();
    }
  };
  const crumbNow=clientId?"Klienti":caseId?"Lënda":TITLES[view];

  return(
    <div className="app" style={t}>
      <style>{CSS}</style>
      {navOpen&&<div className="scrim" onClick={()=>setNavOpen(false)}/>}

      <aside className={"sb"+(navOpen?" open":"")}>
        <button className="brand" onClick={()=>go("panel")}><span className="flogo" dangerouslySetInnerHTML={{__html:LOGO_SVG}}/><div><div className="wordmark">Feka Partners</div><div className="subbrand">Avokatura</div></div></button>
        <div className="navhead">Menyja</div>
        <nav className="navlist">{NAV.filter(n=>allowed(n.key)).map(n=>(<button key={n.key} className={"nav"+(view===n.key&&!caseId&&!clientId?" on":"")} onClick={()=>go(n.key)}><n.Icon/>{n.label}</button>))}</nav>
        <div className="sb-foot">{allowed("settings")&&<button className={"nav"+(view==="settings"?" on":"")} onClick={()=>go("settings")}><DUO.settings/>Cilësimet</button>}<div className="me"><Avatar init={r.init} grn={role==="partner"}/><div><div style={{fontSize:13,fontWeight:600}}>{r.who}</div><div style={{fontSize:11,color:t["--ink-3"]}}>{r.label}</div></div></div></div>
      </aside>

      <div className="main">
        <header className="topbar">
          <button className="iconbtn menubtn" onClick={()=>setNavOpen(true)}><Menu size={18}/></button>
          <div className="crumb">Ballina <ChevronRight size={13}/> <b>{crumbNow}</b></div>
          <div style={{flex:1}}/>
          <div className="searchwrap">
            <div className="search"><Search size={16} style={{color:t["--ink-3"]}}/><input placeholder="Kërko lëndë, klient…" value={query} onChange={e=>setQuery(e.target.value)} onFocus={()=>setSearchFocus(true)} onBlur={()=>setTimeout(()=>setSearchFocus(false),140)}/></div>
            {searchFocus&&q&&(searchCases.length+searchClients.length>0)&&(
              <div className="searchpop">
                {searchCases.length>0&&<div className="sgroup">Lëndët</div>}
                {searchCases.map(c=>(<div key={c.id} className="sres" onMouseDown={()=>{openCase(c.id);setQuery("");}}><span className="spine" style={{height:26,background:hsl(cat(c.cat).hue,52,52)}}/><div style={{flex:1,minWidth:0}}><div style={{fontWeight:600,fontSize:13,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.title}</div><div className="mono" style={{fontSize:11,color:t["--ink-3"]}}>{c.id}</div></div></div>))}
                {searchClients.length>0&&<div className="sgroup">Klientët</div>}
                {searchClients.map(([id,c])=>(<div key={id} className="sres" onMouseDown={()=>{setClientId(id);setQuery("");}}><Avatar init={c.type==="Biznes"?<Building2 size={14}/>:c.name.slice(0,1)} size={26}/><div style={{fontWeight:600,fontSize:13}}>{c.name}</div></div>))}
              </div>
            )}
          </div>
          <div className="stack" onClick={()=>allowed("settings")?go("settings"):showToast("Ekipi i zyrës")}>{TEAM.map(m=><Avatar key={m.id} init={m.init} grn={m.id==="kf"}/>)}<span className="av" style={{width:30,height:30,fontSize:10,background:"var(--inset)",color:"var(--ink-2)"}}>+2</span></div>
          {allowed("settings")&&<button className="btn btn-ghost btn-sm" onClick={()=>showToast("Ftesa e anëtarit (demo)")}><Plus size={14}/>Shto anëtar</button>}
          <div className="roleswap"><User size={14}/><span>{r.label}</span><ChevronDown size={14} style={{color:t["--ink-3"]}}/><select value={role} onChange={switchRole}>{Object.entries(ROLES).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}</select></div>
          <button className="iconbtn" onClick={()=>{setPanel("msg");setChatOpen(null);}}><DUO.chat size={18}/><span className="dot"/></button>
          <button className="iconbtn" onClick={()=>setPanel("notif")}><DUO.bell size={18}/><span className="dot"/></button>
          <button className="iconbtn" onClick={()=>setDark(d=>!d)}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button>
        </header>

        <div {...fade(view+(caseId||"")+(clientId||""))}>{renderView()}</div>
      </div>

      {panel==="notif"&&(<>
        <div className="scrim" onClick={()=>setPanel(null)}/>
        <div className="panel">
          <div className="phead"><b>Njoftimet</b><button className="iconbtn" style={{width:30,height:30}} onClick={()=>setPanel(null)}><X size={16}/></button></div>
          <div className="scroll" style={{overflowY:"auto"}}>
            {NOTIFS.map((n,i)=>(
              <div key={i} className="ntf" onClick={()=>n.go?openCase(n.go):setPanel(null)}>
                <Glyph Icon={n.Icon} hue={n.hue} dark={dark}/>
                <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:7}}>{n.title}{n.unread&&<span className="bdot" style={{background:t["--accent"]}}/>}</div><div style={{fontSize:12,color:t["--ink-2"],marginTop:3,lineHeight:1.4}}>{n.sub}</div><div style={{fontSize:11,color:t["--ink-3"],marginTop:5}}>para {n.t}</div>
                  {n.action&&<div style={{display:"flex",gap:8,marginTop:10}}><button className="btn btn-ghost btn-sm" onClick={e=>{e.stopPropagation();showToast("Seanca u shty");}}>Shtyje</button><button className="btn btn-primary btn-sm" onClick={e=>{e.stopPropagation();showToast("U konfirmua",Check);}}><Check size={13}/>Konfirmo</button></div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </>)}

      {panel==="msg"&&(()=>{
        const peer=chatOpen?MESSAGES.find(m=>m.id===chatOpen):null;
        const thread=chatOpen?(chatThreads[chatOpen]||[]):[];
        return(<>
        <div className="scrim" onClick={()=>setPanel(null)}/>
        <div className="panel">
          {!peer?(<>
            <div className="phead"><div style={{display:"flex",alignItems:"center",gap:9}}><span className="glyph" style={{background:dark?"hsl(212 35% 16%)":"hsl(212 68% 95%)",color:dark?"hsl(212 58% 68%)":"hsl(212 58% 42%)"}}><DUO.chat size={16}/></span><b style={{fontSize:15}}>Diskutimet</b></div><button className="iconbtn" style={{width:30,height:30}} onClick={()=>setPanel(null)}><X size={16}/></button></div>
            <div className="scroll" style={{overflowY:"auto",flex:1}}>
              {MESSAGES.map(m=>{const th=chatThreads[m.id]||[];const last=th[th.length-1];return(
                <div key={m.id} className="msg" onClick={()=>setChatOpen(m.id)}>
                  <Avatar init={m.name.slice(0,1)} grn={m.id==="kf"}/>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:"flex",justifyContent:"space-between",gap:8}}><span style={{fontSize:13,fontWeight:600}}>{m.name}</span><span style={{fontSize:11,color:t["--ink-3"]}}>{last?last.t:m.t}</span></div>
                    <div style={{fontSize:12,color:t["--ink-2"],marginTop:3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{last?(last.from==="me"?"Ti: ":"")+last.text:m.txt}</div>
                  </div>
                  {m.unread&&<span className="bdot" style={{background:t["--accent"],alignSelf:"center"}}/>}
                </div>);})}
            </div>
          </>):(<>
            <div className="phead"><div style={{display:"flex",alignItems:"center",gap:9}}><button className="iconbtn" style={{width:30,height:30}} onClick={()=>setChatOpen(null)}><ArrowLeft size={16}/></button><Avatar init={peer.name.slice(0,1)} size={30} grn={peer.id==="kf"}/><div><b style={{fontSize:14}}>{peer.name}</b><div style={{fontSize:11,color:t["--ink-3"]}}>{peer.handle}</div></div></div><button className="iconbtn" style={{width:30,height:30}} onClick={()=>setPanel(null)}><X size={16}/></button></div>
            <div className="scroll" style={{overflowY:"auto",flex:1,padding:"16px",display:"flex",flexDirection:"column",gap:10}}>
              {thread.map((msg,i)=>(
                msg.from==="me"
                  ? <div key={i} style={{justifySelf:"end",alignSelf:"flex-end",maxWidth:"82%"}}><div style={{background:t["--primary"],color:t["--on-primary"],padding:"9px 13px",borderRadius:"14px 14px 4px 14px",fontSize:13.5,lineHeight:1.45}}>{msg.text}</div><div style={{fontSize:10.5,color:t["--ink-3"],textAlign:"right",marginTop:3}}>{msg.t}</div></div>
                  : <div key={i} style={{alignSelf:"flex-start",maxWidth:"82%"}}><div style={{background:t["--surface-2"],border:`1px solid ${t["--border-soft"]}`,padding:"9px 13px",borderRadius:"14px 14px 14px 4px",fontSize:13.5,lineHeight:1.45}}>{msg.text}</div><div style={{fontSize:10.5,color:t["--ink-3"],marginTop:3}}>{peer.name.split(" ")[0]} · {msg.t}</div></div>
              ))}
            </div>
            <div style={{padding:12,borderTop:`1px solid ${t["--border"]}`,display:"flex",gap:9,alignItems:"center"}}>
              <input className="input" style={{flex:1}} placeholder={"Shkruaj te "+peer.name.split(" ")[0]+"…"} value={chatDraft} onChange={e=>setChatDraft(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendChat()}/>
              <button className="iconbtn" onClick={sendChat} style={{background:t["--primary"],color:t["--on-primary"],borderColor:"transparent"}}><Send size={16}/></button>
            </div>
          </>)}
        </div>
      </>);})()}

      {modal&&(
        <div className="modal">
          <div className="scrim" onClick={()=>setModal(false)}/>
          <div className="sheet">
            <div className="phead"><b style={{fontSize:16}}>Lëndë e re</b><button className="iconbtn" style={{width:30,height:30}} onClick={()=>setModal(false)}><X size={16}/></button></div>
            <div style={{padding:"6px 20px 20px"}}>
              <label className="field">Titulli i lëndës</label>
              <input className="input" placeholder="p.sh. Krasniqi kundër Komuna e Prishtinës" value={nc.title} onChange={e=>setNc({...nc,title:e.target.value})}/>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                <div><label className="field">Kategoria</label><select className="input" value={nc.cat} onChange={e=>setNc({...nc,cat:e.target.value})}>{Object.entries(CATS).map(([k,c])=><option key={k} value={k}>{c.label}</option>)}</select></div>
                <div><label className="field">Avokati</label><select className="input" value={nc.lawyer} onChange={e=>setNc({...nc,lawyer:e.target.value})}>{["Kastriot Feka","Rina Gashi","Drin Berisha"].map(l=><option key={l}>{l}</option>)}</select></div>
              </div>
              <label className="field">Nr. i gjykatës (opsional)</label>
              <input className="input" placeholder="p.sh. PR-C-540/24" value={nc.court} onChange={e=>setNc({...nc,court:e.target.value})}/>
              <div style={{display:"flex",gap:9,marginTop:22,justifyContent:"flex-end"}}><button className="btn btn-ghost" onClick={()=>setModal(false)}>Anulo</button><button className="btn btn-primary" onClick={createCase}>Krijo lëndën</button></div>
            </div>
          </div>
        </div>
      )}

      {payslip&&(()=>{const e=employees.find(x=>x.id===payslip);if(!e)return null;const p=payroll(e.gross);
        const line=(k,v,bold)=>(<div style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:`1px solid ${t["--border-soft"]}`,fontSize:13.5}}><span style={{color:bold?t["--ink"]:t["--ink-2"],fontWeight:bold?700:400}}>{k}</span><span className="mono" style={{fontWeight:bold?700:500}}>{v}</span></div>);
        return(<div className="modal"><div className="scrim" onClick={()=>setPayslip(null)}/><div className="sheet">
          <div className="phead"><div style={{display:"flex",gap:11,alignItems:"center"}}><Avatar init={e.name.slice(0,1)} size={36} grn={e.id==="em1"}/><div><b style={{fontSize:15}}>{e.name}</b><div style={{fontSize:12,color:t["--ink-3"]}}>{e.position} · {e.type}</div></div></div><button className="iconbtn" style={{width:30,height:30}} onClick={()=>setPayslip(null)}><X size={16}/></button></div>
          <div style={{padding:"6px 20px 20px"}}>
            {line("Paga bruto",eur(p.gross))}
            {line("Pensioni — punonjësi (5%)","− "+eur(p.empPension))}
            {line("Baza tatimore",eur(p.taxable))}
            {line("Tatimi në të ardhura","− "+eur(p.pit))}
            {line("Paga neto",eur(p.net),true)}
            <div style={{height:12}}/>
            {line("Pensioni — punëdhënësi (5%)",eur(p.erPension))}
            {line("Kosto totale për firmën",eur(p.erCost),true)}
            <div style={{fontSize:11,color:t["--ink-3"],marginTop:14,lineHeight:1.5}}>Llogaritur sipas shkallëve tatimore mujore të Kosovës (0/4/8/10%) dhe kontributit pensional 5%+5%. Shkallët janë të konfigurueshme — verifikoni me ATK para përdorimit real.</div>
          </div>
        </div></div>);})()}

      {empModal&&(<div className="modal"><div className="scrim" onClick={()=>setEmpModal(false)}/><div className="sheet">
        <div className="phead"><b style={{fontSize:16}}>Shto punonjës</b><button className="iconbtn" style={{width:30,height:30}} onClick={()=>setEmpModal(false)}><X size={16}/></button></div>
        <div style={{padding:"6px 20px 20px"}}>
          <label className="field">Emri dhe mbiemri</label><input className="input" value={newEmp.name} onChange={e=>setNewEmp({...newEmp,name:e.target.value})} placeholder="p.sh. Blerta Kelmendi"/>
          <label className="field">Pozita</label><input className="input" value={newEmp.position} onChange={e=>setNewEmp({...newEmp,position:e.target.value})} placeholder="p.sh. Avokate"/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <div><label className="field">Lloji i angazhimit</label><select className="input" value={newEmp.type} onChange={e=>setNewEmp({...newEmp,type:e.target.value})}>{EMP_TYPES.map(x=><option key={x}>{x}</option>)}</select></div>
            <div><label className="field">Paga bruto (€/muaj)</label><input className="input" type="number" value={newEmp.gross} onChange={e=>setNewEmp({...newEmp,gross:e.target.value})} placeholder="0"/></div>
          </div>
          {+newEmp.gross>0&&<div style={{marginTop:12,fontSize:12.5,color:t["--ink-2"],background:t["--surface-2"],border:`1px solid ${t["--border-soft"]}`,borderRadius:10,padding:"10px 12px"}}>Neto ≈ <b className="mono" style={{color:t["--accent-ink"]}}>{eur(payroll(newEmp.gross).net)}</b> · Kosto për firmën ≈ <b className="mono">{eur(payroll(newEmp.gross).erCost)}</b></div>}
          <div style={{display:"flex",gap:9,marginTop:22,justifyContent:"flex-end"}}><button className="btn btn-ghost" onClick={()=>setEmpModal(false)}>Anulo</button><button className="btn btn-primary" onClick={addEmployee}>Shto punonjësin</button></div>
        </div>
      </div></div>)}

      {expModal&&(<div className="modal"><div className="scrim" onClick={()=>setExpModal(false)}/><div className="sheet">
        <div className="phead"><b style={{fontSize:16}}>Shto shpenzim</b><button className="iconbtn" style={{width:30,height:30}} onClick={()=>setExpModal(false)}><X size={16}/></button></div>
        <div style={{padding:"6px 20px 20px"}}>
          <label className="field">Përshkrimi</label><input className="input" value={newExp.label} onChange={e=>setNewExp({...newExp,label:e.target.value})} placeholder="p.sh. Sigurimi i zyrës"/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <div><label className="field">Kategoria</label><select className="input" value={newExp.cat} onChange={e=>setNewExp({...newExp,cat:e.target.value})}>{EXP_CATS.map(x=><option key={x}>{x}</option>)}</select></div>
            <div><label className="field">Shuma (€)</label><input className="input" type="number" value={newExp.amount} onChange={e=>setNewExp({...newExp,amount:e.target.value})} placeholder="0"/></div>
          </div>
          <label className="field">Frekuenca</label><select className="input" value={newExp.freq} onChange={e=>setNewExp({...newExp,freq:e.target.value})}><option>Mujore</option><option>Vjetore</option><option>E ndryshueshme</option><option>Një herë</option></select>
          <div style={{display:"flex",gap:9,marginTop:22,justifyContent:"flex-end"}}><button className="btn btn-ghost" onClick={()=>setExpModal(false)}>Anulo</button><button className="btn btn-primary" onClick={addExpense}>Shto shpenzimin</button></div>
        </div>
      </div></div>)}

      {taskOpen&&(()=>{const x=tasks.find(o=>o.id===taskOpen);if(!x)return null;const c=cases.find(cc=>cc.id===x.case);
        return(<><div className="scrim" onClick={()=>setTaskOpen(null)}/>
        <div className="panel" style={{width:420}}>
          <div className="phead"><div style={{display:"flex",alignItems:"center",gap:8}}><span className="mono" style={{fontSize:12,color:t["--ink-3"]}}>{x.case}</span><Badge meta={ST_META[x.st]} dark={dark}/></div><button className="iconbtn" style={{width:30,height:30}} onClick={()=>setTaskOpen(null)}><X size={16}/></button></div>
          <div className="scroll" style={{overflowY:"auto",flex:1,padding:"18px"}}>
            <div style={{fontSize:17,fontWeight:700,letterSpacing:"-.2px"}}>{x.t}</div>
            {x.desc&&<div style={{fontSize:13.5,color:t["--ink-2"],lineHeight:1.55,marginTop:8}}>{x.desc}</div>}

            <div style={{fontSize:11,letterSpacing:".1em",textTransform:"uppercase",color:t["--ink-3"],fontWeight:600,margin:"20px 0 8px"}}>Statusi</div>
            <div className="seg" style={{flexWrap:"wrap"}}>{TASK_COLS.map(s=><button key={s.key} className={x.st===s.key?"on":""} onClick={()=>updateTask(x.id,{st:s.key},`Statusi → ${s.label}`)}>{s.label}</button>)}</div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginTop:18}}>
              <div>
                <div style={{fontSize:11,letterSpacing:".1em",textTransform:"uppercase",color:t["--ink-3"],fontWeight:600,marginBottom:7,display:"flex",alignItems:"center",gap:5}}>I caktuar {!canManage&&<Lock size={11}/>}</div>
                {canManage
                  ? <select className="input" value={x.who} onChange={e=>updateTask(x.id,{who:e.target.value},`Ricaktuar te ${e.target.value}`)}>{ASSIGNEES.map(a=><option key={a}>{a}</option>)}</select>
                  : <div style={{display:"flex",alignItems:"center",gap:8,fontSize:13,fontWeight:600}}><Avatar init={x.who.slice(0,1)} size={24}/>{x.who}</div>}
              </div>
              <div>
                <div style={{fontSize:11,letterSpacing:".1em",textTransform:"uppercase",color:t["--ink-3"],fontWeight:600,marginBottom:7,display:"flex",alignItems:"center",gap:5}}>Afati {!canManage&&<Lock size={11}/>}</div>
                {canManage
                  ? <input className="input" type="date" onChange={e=>updateTask(x.id,{due:fmtDate(e.target.value)},`Afati → ${fmtDate(e.target.value)}`)}/>
                  : <div style={{fontSize:13,fontWeight:600}}><Clock size={13} style={{verticalAlign:-2}}/> {x.due}</div>}
                {canManage&&<div style={{fontSize:11.5,color:t["--ink-3"],marginTop:5}}>Aktual: {x.due}</div>}
              </div>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginTop:16}}>
              <div><div style={{fontSize:11,letterSpacing:".1em",textTransform:"uppercase",color:t["--ink-3"],fontWeight:600,marginBottom:7}}>Prioriteti</div><EditBadge type="prio" value={x.prio} dark={dark} onChange={v=>updateTask(x.id,{prio:v},`Prioriteti → ${PRIO[v].label}`)}/></div>
              <div><div style={{fontSize:11,letterSpacing:".1em",textTransform:"uppercase",color:t["--ink-3"],fontWeight:600,marginBottom:7}}>Lënda</div><button className="link" onClick={()=>{setTaskOpen(null);openCase(x.case);}}>{c?c.title.slice(0,28):x.case}<ChevronRight size={13}/></button></div>
            </div>
            {!canManage&&<div style={{fontSize:11.5,color:t["--ink-3"],marginTop:14,display:"flex",gap:6,alignItems:"center"}}><Lock size={12}/> Vetëm Partneri/Menaxheri mund të ricaktojë ose ndryshojë afatin.</div>}

            <div style={{fontSize:11,letterSpacing:".1em",textTransform:"uppercase",color:t["--ink-3"],fontWeight:600,margin:"22px 0 10px"}}>Veprimtaria</div>
            <div className="composer" style={{margin:"0 0 12px"}}>
              <input className="input" placeholder="Shkruaj një koment…" value={tComment} onChange={e=>setTComment(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTaskComment(x.id)}/>
              <button className="btn btn-primary btn-sm" onClick={()=>addTaskComment(x.id)}>Shto</button>
            </div>
            <div style={{display:"grid",gap:12}}>
              {(x.log||[]).length===0&&<div style={{fontSize:12.5,color:t["--ink-3"]}}>Asnjë veprimtari ende.</div>}
              {(x.log||[]).map((l,i)=>(<div key={i} style={{display:"flex",gap:10}}><Avatar init={l.who.slice(0,1)} size={26}/><div><div style={{fontSize:13}}>{l.txt}</div><div style={{fontSize:11,color:t["--ink-3"],marginTop:2}}>{l.who} · {l.when}</div></div></div>))}
            </div>
          </div>
        </div></>);})()}

      {evtModal&&(<div className="modal"><div className="scrim" onClick={()=>setEvtModal(false)}/><div className="sheet">
        <div className="phead"><b style={{fontSize:16}}>Shto ngjarje</b><button className="iconbtn" style={{width:30,height:30}} onClick={()=>setEvtModal(false)}><X size={16}/></button></div>
        <div style={{padding:"6px 20px 20px"}}>
          <label className="field">Lloji</label><select className="input" value={newEvt.kind} onChange={e=>setNewEvt({...newEvt,kind:e.target.value})}>{EVENT_KINDS.map(k=><option key={k}>{k}</option>)}</select>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <div><label className="field">Data</label><input className="input" type="date" value={newEvt.date} onChange={e=>setNewEvt({...newEvt,date:e.target.value})}/></div>
            <div><label className="field">Ora</label><input className="input" type="time" value={newEvt.time} onChange={e=>setNewEvt({...newEvt,time:e.target.value})}/></div>
          </div>
          <label className="field">Gjykata / vendi</label><input className="input" value={newEvt.court} onChange={e=>setNewEvt({...newEvt,court:e.target.value})} placeholder="p.sh. Gjykata Themelore në Prishtinë"/>
          <div style={{fontSize:11.5,color:t["--ink-3"],marginTop:10}}>Ngjarja shtohet te kjo lëndë dhe shfaqet në kalendar.</div>
          <div style={{display:"flex",gap:9,marginTop:20,justifyContent:"flex-end"}}><button className="btn btn-ghost" onClick={()=>setEvtModal(false)}>Anulo</button><button className="btn btn-primary" onClick={()=>addEvent(caseId)}>Shto ngjarjen</button></div>
        </div>
      </div></div>)}

      <input type="file" ref={fileRef} accept="application/pdf,image/*" style={{display:"none"}} onChange={e=>{const f=e.target.files&&e.target.files[0];if(f)analyzeFile(f);e.target.value="";}}/>

      {aiPanel&&(<><div className="scrim" onClick={()=>setAiPanel(null)}/>
        <div className="panel" style={{width:430}}>
          <div className="phead"><div style={{display:"flex",alignItems:"center",gap:9,minWidth:0}}><span className="glyph" style={{background:dark?"hsl(152 35% 16%)":"hsl(152 68% 95%)",color:dark?"hsl(152 58% 68%)":"hsl(152 58% 40%)",flex:"none"}}><DUO.sparkles size={16}/></span><b style={{fontSize:14,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{aiPanel.title}</b></div><button className="iconbtn" style={{width:30,height:30}} onClick={()=>setAiPanel(null)}><X size={16}/></button></div>
          <div className="scroll" style={{overflowY:"auto",flex:1,padding:"18px"}}>
            {aiPanel.loading
              ? <div style={{display:"flex",alignItems:"center",gap:9,color:t["--ink-2"],fontSize:13}}><Loader2 size={16} className="spin"/>Po gjenerohet me AI…</div>
              : <div style={{fontSize:13.5,lineHeight:1.6,whiteSpace:"pre-wrap",color:t["--ink"]}}>{aiPanel.content}</div>}
          </div>
          {!aiPanel.loading&&<div style={{padding:14,borderTop:`1px solid ${t["--border"]}`,display:"flex",gap:9}}>
            <button className="btn btn-ghost btn-sm" onClick={()=>{try{navigator.clipboard.writeText(aiPanel.content);showToast("U kopjua",Check);}catch(e){showToast("Kopjimi s'u lejua");}}}>Kopjo</button>
            <button className="btn btn-ghost btn-sm" onClick={()=>setAiPanel(null)}>Mbyll</button>
          </div>}
        </div>
      </>)}

      {draftModal&&(<div className="modal"><div className="scrim" onClick={()=>setDraftModal(false)}/><div className="sheet">
        <div className="phead"><b style={{fontSize:16}}>Harto me AI</b><button className="iconbtn" style={{width:30,height:30}} onClick={()=>setDraftModal(false)}><X size={16}/></button></div>
        <div style={{padding:"6px 20px 20px"}}>
          <label className="field">Lloji i dokumentit</label>
          <select className="input" value={newDraft.type} onChange={e=>setNewDraft({...newDraft,type:e.target.value})}>{["Letër zyrtare","Kërkesë gjyqësore","Parashtresë","Shënim i brendshëm","Template kontrate"].map(x=><option key={x}>{x}</option>)}</select>
          <label className="field">Udhëzime (opsionale)</label>
          <textarea className="input" rows={4} style={{resize:"vertical",fontFamily:"inherit"}} value={newDraft.instr} onChange={e=>setNewDraft({...newDraft,instr:e.target.value})} placeholder="p.sh. Kërkesë për shtyrje të seancës për shkak të provave të reja"/>
          {caseId&&<div style={{fontSize:11.5,color:t["--ink-3"],marginTop:10}}>Do të përdoret konteksti i lëndës aktuale.</div>}
          <div style={{display:"flex",gap:9,marginTop:20,justifyContent:"flex-end"}}><button className="btn btn-ghost" onClick={()=>setDraftModal(false)}>Anulo</button><button className="btn btn-primary" onClick={genDraft}><DUO.sparkles size={14}/>Gjenero</button></div>
        </div>
      </div></div>)}

      {!aiOpen&&<button className="fab" onClick={()=>setAiOpen(true)} title="Asistenti AI"><DUO.sparkles size={22}/></button>}
      <AiAgent open={aiOpen} onClose={()=>setAiOpen(false)} execute={aiExecute} context={aiContext} t={t} dark={dark}/>

      {toast&&<div className="toast">{toast.Icon&&<toast.Icon size={15}/>}{toast.msg}</div>}
    </div>
  );
}
