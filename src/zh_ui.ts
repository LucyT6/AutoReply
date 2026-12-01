// 繁體中文介面。伺服器仍輸出英文；這支腳本在瀏覽器顯示時翻譯（served at /zh.js，只注入後台與登入頁）。
// 只做「整段文字完全相符」或下面列出的句型，不改 input 的值、不改送給 Instagram 的任何內容。
// 私訊、姓名、標籤、按鈕標題等使用者內容所在的元素會略過（SKIP_OWN / SKIP_ALL）。
// 新增或改了介面英文時，在 zh_dict.ts 補一行；沒補到的字會照舊顯示英文。

import { ZH_DICT } from "./zh_dict";

const CLIENT = String.raw`
var D=Object.create(null);
DICT.trim().split("\n").forEach(function(l){var i=l.indexOf(" |= ");if(i>0)D[l.slice(0,i).trim()]=l.slice(i+4).trim()});
var MON={Jan:1,Feb:2,Mar:3,Apr:4,May:5,Jun:6,Jul:7,Aug:8,Sep:9,Oct:10,Nov:11,Dec:12};
function t1(s){return Object.prototype.hasOwnProperty.call(D,s)?D[s]:null}
function tr(s){return t1(s)||pattern(s)||s}
var R=[
[/^(.+) · AutoReply$/,function(m){return tr(m[1])+" · AutoReply"}],
[/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2})$/,function(m){return MON[m[1]]+"月"+m[2]+"日"}],
[/^(\d+) (minute|min)s? ago$/,"$1 分鐘前"],[/^(\d+) (hour|hr)s? ago$/,"$1 小時前"],[/^(\d+) days? ago$/,"$1 天前"],[/^(\d+) weeks? ago$/,"$1 週前"],[/^(\d+) months? ago$/,"$1 個月前"],
[/^([\d,]+) contacts?$/,"$1 位聯絡人"],[/^([\d,]+) conversations?$/,"$1 個對話"],[/^([\d,]+) (person|people)$/,"$1 人"],[/^([\d,]+) reached$/,"$1 人到達"],
[/^([\d,]+) moved on \(([\d.]+%)\), ([\d,]+) stopped here$/,"$1 人進到下一步（$2），$3 人停在這裡"],[/^([\d,]+) moved on(.*)$/,"$1 人進到下一步$2"],
[/^, ([\d.]+%) of all$/,"，占全部 $1"],
[/^of ([\d,]+) who got one$/,"（收到的 $1 人中）"],
[/^([\d,]+) comments? read · ([\d,]+) got a DM · ([\d,]+) failed$/,"讀到 $1 則留言 · $2 則已私訊 · $3 則失敗"],
[/^([+-][\d.]+) pts$/,"$1 個百分點"],
[/^(Comment keyword|DM keyword|Story reply|Story mention|Welcome message)((?: · .+)?) · (Live|Off|Draft|In Trash)$/,function(m){return tr(m[1])+m[2]+" · "+tr(m[3])}],
[/^DM sent \((.*)\)$/,"已私訊（$1）"],
[/^Select (.+)$/,"選取 $1"],
[/^(\d+) leads? wrote 30\+ min ago and nobody has answered them\.$/,"有 $1 位在 30 分鐘前來訊，還沒有人回覆。"],
[/^(\$[\d.]+) in AI · (.+)$/,function(m){return "AI 花費 "+m[1]+" · "+tr(m[2])}],
[/^Messages per day, last (\d+) days: ([\d,]+) received, ([\d,]+) sent$/,"最近 $1 天每日訊息：收到 $2，送出 $3"],
[/^Who opened the (.+) link your AI sent\. Link previews are not counted\.$/,"誰打開了 AI 送出的 $1 連結。連結預覽不列入計算。"],
[/^You: ([\s\S]*)$/,"你：$1"],
[/^CTR ([\d.]+%|–|-)$/,"點擊率 $1"],
[/^Tagged everyone here "(.*)" \((.*)\)$/,"已把這些人加上標籤「$1」（$2）"],
[/^Funnel: (.*)$/,"漏斗：$1"],
[/^Log in · AutoReply$/,"登入 · AutoReply"],
[/^When\.\.\.: add at least one keyword \(or \* for anything\)\.$/,"觸發條件：至少加一個關鍵字（或用 * 代表任何內容）。"],
[/^When\.\.\.: trigger (\d+) needs at least one keyword \(or \* for anything\)\.$/,"觸發條件：第 $1 個觸發需要至少一個關鍵字（或 *）。"],
[/^When\.\.\.: connect it to the first step\.$/,"觸發條件：請連到第一個步驟。"],
[/^(.+): add some text\.$/,function(m){return tr(m[1])+"：請輸入文字。"}],
[/^(.+): text (\d+) is over 640 characters \(Instagram's limit with buttons\)\.$/,function(m){return tr(m[1])+"：第 "+m[2]+" 段文字超過 640 字（Instagram 附按鈕訊息的上限）。"}],
[/^(.+): every button needs a title\.$/,function(m){return tr(m[1])+"：每個按鈕都要有名稱。"}],
[/^(.+): the link button "(.*)" needs a URL\.$/,function(m){return tr(m[1])+"：連結按鈕「"+m[2]+"」需要網址。"}],
[/^(.+): every quick reply needs a title\.$/,function(m){return tr(m[1])+"：每個快速回覆都要有名稱。"}],
[/^When\.\.\.: "(.*)" already answers the DM keyword (.*)\. A DM keyword can start only one automation, so take it off that one first\.$/,"觸發條件：「$1」已經在回應私訊關鍵字 $2。一個私訊關鍵字只能啟動一個自動化，請先從那邊移除。"],
[/^Send Message #(\d+)$/,"傳送訊息 #$1"],
[/^Messages per day, all time: ([\d,]+) received, ([\d,]+) sent$/,"全部時間每日訊息：收到 $1，送出 $2"],
[/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)(?:day|sday|nesday|rsday|urday)?$/,function(m){return {Mon:"週一",Tue:"週二",Wed:"週三",Thu:"週四",Fri:"週五",Sat:"週六",Sun:"週日"}[m[1]]}],
[/^Text (\d+)$/,"文字 $1"],[/^Weights out of ([\d.]+)\. Each variant gets its own connector\.$/,"比例總和為 $1。每個分支各有自己的連接點。"],[/^Trigger (\d+)(?: of (\d+))?$/,"觸發條件 $1"],
[/^Yesterday$/,"昨天"],[/^Today$/,"今天"],
[/^(?:(\d+)h )?(?:(\d+)m )?left in the reply window · (.+) works$/,function(m){return "回覆期限剩 "+(m[1]?m[1]+" 小時 ":"")+(m[2]?m[2]+" 分鐘":"")+"・可用 "+m[3]}],
[/^Story (\d+) of (\d+)(.*)$/,"限動 $1／$2$3"],
[/^([\d,]+) contacts? tagged (.+)$/,"$1 位聯絡人（標籤：$2）"]
];
function pattern(s){for(var i=0;i<R.length;i++){var m=s.match(R[i][0]);if(m){var f=R[i][1];return typeof f==="function"?f(m):s.replace(R[i][0],f)}}return null}
// 整段文字（保留前後空白）
function text(v){var m=v.match(/^(\s*)([\s\S]*?)(\s*)$/),k=m[2].replace(/\s+/g," ").replace(/’/g,"'");if(!k)return v;var z=t1(k)||pattern(k);return z===null||z===k?v:m[1]+z+m[3]}
var SKIP_ALL="script,style,textarea,code,pre,[contenteditable='true'],.av,.gs";
var SKIP_OWN=".m,.tx,.msgs .t,.msgs .bb,.t a,.nd .bb,.nd .bt,.nd .qr,.chip";
function skip(el){if(!el||!el.closest)return false;if(el.closest(SKIP_ALL))return true;if(el.matches(SKIP_OWN))return !(el.matches(".chip")&&el.textContent==="anything");return false}
var ATTRS=["placeholder","title","aria-label"];
function node(n){
 if(n.nodeType===3){var p=n.parentElement;if(skip(p))return;var z=text(n.nodeValue);if(z!==n.nodeValue)n.nodeValue=z}
 else if(n.nodeType===1){if(!n.closest(".av,.gs,script,style")){for(var i=0;i<ATTRS.length;i++){var v=n.getAttribute(ATTRS[i]);if(v){var y=text(v);if(y!==v)n.setAttribute(ATTRS[i],y)}}}
  for(var c=n.firstChild;c;c=c.nextSibling)node(c)}
}
`;

const BOOT = String.raw`
if(typeof document==="undefined")return {text:text};
document.documentElement.lang="zh-Hant";
window.zhTree=function(el){if(el)node(el)};
new MutationObserver(function(list){list.forEach(function(m){
 if(m.type==="childList")m.addedNodes.forEach(node);else if(m.type==="characterData")node(m.target);else{var v=m.target.getAttribute(m.attributeName);if(v){var y=text(v);if(y!==v)m.target.setAttribute(m.attributeName,y)}}
})}).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
node(document.documentElement);
document.addEventListener("DOMContentLoaded",function(){node(document.documentElement)});
["confirm","prompt","alert"].forEach(function(k){var f=window[k];window[k]=function(msg){var a=[].slice.call(arguments);if(typeof msg==="string")a[0]=text(msg);return f.apply(window,a)}});
`;

export const ZH_JS = `(function(DICT){"use strict";${CLIENT}${BOOT}})(${JSON.stringify(ZH_DICT)});`;

// 後台與登入頁的 HTML 加上翻譯腳本。公開的隱私權、條款、資料刪除頁維持原樣。
export async function withZh(req: Request, res: Response): Promise<Response> {
  const { pathname } = new URL(req.url);
  if (!(pathname === "/login" || pathname.startsWith("/admin"))) return res;
  if (!(res.headers.get("Content-Type") ?? "").startsWith("text/html")) return res;
  const html = (await res.text()).replace(/<\/head>|<body/i, (m) => `<script src="/zh.js"></script>${m}`);
  const headers = new Headers(res.headers);
  headers.delete("Content-Length");
  return new Response(html, { status: res.status, headers });
}
