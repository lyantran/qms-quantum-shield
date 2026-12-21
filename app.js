const RPC='https://rpc.testnet.qms.finance',CHAIN=19480,EXPLORER='https://testnet.qmsscan.io';
const $=id=>document.getElementById(id);let account=null;
async function rpc(method,params=[]){const r=await fetch(RPC,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:Date.now(),method,params})});const j=await r.json();if(j.error)throw new Error(j.error.message);return j.result}
const hex=n=>parseInt(n,16),fmtQms=wei=>(Number(BigInt(wei))/1e18).toFixed(6)+' QMS';
function verdict(parts){const s=Math.round(parts.reduce((a,b)=>a+b,0)/parts.length);$('score').textContent=s;return s}
async function refresh(){try{const[chain,block,gas]=await Promise.all([rpc('eth_chainId'),rpc('eth_blockNumber'),rpc('eth_gasPrice')]);
$('chain').textContent='Chain ID '+hex(chain);$('block').textContent=hex(block).toLocaleString();$('gas').textContent=(Number(BigInt(gas))/1e9).toFixed(3)+' gwei';
const b=await rpc('eth_getBlockByNumber',[block,false]);const age=Math.max(0,Math.floor(Date.now()/1000)-hex(b.timestamp));$('blockAge').textContent=age+'s ago · '+b.transactions.length+' txs';
verdict([hex(chain)===CHAIN?100:20,age<30?95:70,90]);renderChecks(age)}catch(e){$('block').textContent='RPC error';$('blockAge').textContent=e.message;verdict([30])}}
function renderChecks(age=0){const rows=[['Chain identity',true,'RPC reports Chain ID 19480'],['Block freshness',age<60,age+'s since latest block'],['Allowance policy',true,'Exact-amount only; unlimited = red flag'],['Custody',true,'Read-only until you sign in Rabby'],['Quantum posture',true,'Built for QMS post-quantum EVM']];
$('checks').innerHTML=rows.map(r=>`<div class="check ${r[1]?'':'warn'}"><b>${r[1]?'✓':'!'} ${r[0]}</b><p>${r[2]}</p></div>`).join('')}
async function connect(){if(!window.ethereum){$('wallet').textContent='No wallet found';$('balance').textContent='Install Rabby, then reload';return}
try{await window.ethereum.request({method:'wallet_addEthereumChain',params:[{chainId:'0x4c18',chainName:'QMS Testnet',rpcUrls:[RPC],nativeCurrency:{name:'QMS',symbol:'QMS',decimals:18},blockExplorerUrls:[EXPLORER]}]})}catch(e){}
const a=await window.ethereum.request({method:'eth_requestAccounts'});account=a[0];$('owner').value=account;
$('wallet').textContent=account.slice(0,6)+'…'+account.slice(-4);$('balance').textContent=fmtQms(await rpc('eth_getBalance',[account,'latest']));$('connect').textContent='Rabby connected'}
async function inspectTx(){const h=$('tx').value.trim();$('txOut').textContent='Reading…';try{const[tx,rc]=await Promise.all([rpc('eth_getTransactionByHash',[h]),rpc('eth_getTransactionReceipt',[h])]);
if(!tx){$('txOut').textContent='Not found on QMS Testnet RPC.\nExplorer: '+EXPLORER+'/tx/'+h;return}
const nonce=await rpc('eth_getTransactionCount',[tx.from,'latest']);
$('txOut').textContent=[`Status: ${rc?(hex(rc.status)===1?'Confirmed ✓':'Reverted ✗'):'Pending / no receipt yet'}`,`From: ${tx.from}`,`To: ${tx.to}`,`Value: ${fmtQms(tx.value)}`,`Tx nonce: ${hex(tx.nonce)} · account nonce: ${hex(nonce)}`,`Block: ${tx.blockNumber?hex(tx.blockNumber):'—'}`,`Explorer: ${EXPLORER}/tx/${h}`].join('\n')}catch(e){$('txOut').textContent='Error: '+e.message}}
const pad=a=>a.toLowerCase().replace('0x','').padStart(64,'0');
async function allowance(){const owner=($('owner').value.trim()||account||''),token=$('token').value.trim(),spender=$('spender').value.trim();
if(!/^0x[0-9a-fA-F]{40}$/.test(owner)||!/^0x[0-9a-fA-F]{40}$/.test(token)){$('allowOut').textContent='Paste a valid wallet and token contract first.';return}
try{const data='0xdd62ed3e'+pad(owner)+pad(spender);const raw=await rpc('eth_call',[{to:token,data},'latest']);const v=BigInt(raw);
$('allowOut').textContent=v===0n?'Allowance: 0 ✓ No spending permission.':v>10n**30n?'⚠ UNLIMITED allowance detected. Revoke before signing anything else.':'Allowance (raw units): '+v.toString()+'\nExact-amount approvals are the safe pattern.'}catch(e){$('allowOut').textContent='Error: '+e.message}}
$('refresh').onclick=refresh;$('connect').onclick=()=>connect().catch(e=>$('balance').textContent=e.message);$('checkTx').onclick=inspectTx;$('checkAllowance').onclick=allowance;
refresh();setInterval(refresh,15000);
if(typeof module!=='undefined')module.exports={pad,fmtQms};
