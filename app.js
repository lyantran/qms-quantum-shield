const RPC='https://rpc.testnet.qms.finance',CHAIN=19480,EXPLORER='https://testnet.qmsscan.io';
const ROUTER='0x59Ca63b6C1e0B42377edB27d93AA9c1a211f1cb1';
const METHODS={'0x095ea7b3':'approve','0x23b872dd':'transferFrom','0xa9059cbb':'transfer','0x38ed1739':'swapExactTokensForTokens','0x7ff36ab5':'swapExactETHForTokens','0x18cbafe5':'swapExactTokensForETH','0xe8e33700':'addLiquidity','0xf305d719':'addLiquidityETH','0xbaa2abde':'removeLiquidity','0x02751cec':'removeLiquidityETH','0xd0e30db0':'deposit','0x2e1a7d4d':'withdraw'};
const isAddr=a=>/^0x[0-9a-fA-F]{40}$/.test((a||'').trim());
const isHash=h=>/^0x[0-9a-fA-F]{64}$/.test((h||'').trim());
const pad=a=>a.toLowerCase().replace('0x','').padStart(64,'0');
const hex=n=>n==null?0:parseInt(n,16);
function fmtUnits(raw,dec=18,dp=6){try{const v=BigInt(raw),base=10n**BigInt(dec);const whole=v/base;let frac=(v%base).toString().padStart(dec,'0').slice(0,dp).replace(/0+$/,'');return whole.toString()+(frac?'.'+frac:'')}catch{return '0'}}
const fmtQms=wei=>fmtUnits(wei,18,6)+' QMS';
function allowanceRisk(v,balance){v=BigInt(v);balance=balance==null?null:BigInt(balance);
 if(v===0n)return{level:'SAFE',score:100,msg:'No spending permission.'};
 if(v>=2n**255n)return{level:'CRITICAL',score:0,msg:'Unlimited allowance. Revoke before signing anything else.'};
 if(balance!==null&&balance>0n&&v>balance*10n)return{level:'HIGH',score:25,msg:'Allowance is over 10x current balance.'};
 if(balance!==null&&v>balance)return{level:'MEDIUM',score:55,msg:'Allowance exceeds current balance.'};
 return{level:'LOW',score:85,msg:'Bounded allowance within balance. Exact amount is still safest.'}}
function txVerdict(tx,receipt,accountNonce,latestBlock){if(!tx)return{level:'NOT FOUND',msg:'Hash not found on QMS Testnet RPC.'};
 if(receipt)return hex(receipt.status)===1?{level:'CONFIRMED',msg:(latestBlock-hex(tx.blockNumber)+1)+' confirmations.'}:{level:'REVERTED',msg:'Transaction reverted onchain. Do not resubmit blindly.'};
 const gap=hex(tx.nonce)-hex(accountNonce);
 if(gap>0)return{level:'STUCK: NONCE GAP',msg:'Missing '+gap+' earlier nonce(s). Send or cancel the earlier nonce first.'};
 return{level:'PENDING',msg:'Nonce is next in line. Wait, or speed up in Rabby with same nonce.'}}
function decodeMethod(input){if(!input||input==='0x')return'native transfer';const s=input.slice(0,10).toLowerCase();return (METHODS[s]||'contract call')+' '+s}
function shieldScore(parts){const p=parts.filter(x=>x!=null);return p.length?Math.round(p.reduce((a,b)=>a+b,0)/p.length):0}
if(typeof module!=='undefined')module.exports={isAddr,isHash,pad,hex,fmtUnits,fmtQms,allowanceRisk,txVerdict,decodeMethod,shieldScore,CHAIN,ROUTER};
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id);let account=null,scores={chain:null,fresh:null,allowance:null,wallet:null},lastReport='';
async function rpc(method,params=[]){const r=await fetch(RPC,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:Date.now(),method,params})});const j=await r.json();if(j.error)throw new Error(j.error.message);return j.result}
function renderScore(){$('score').textContent=shieldScore(Object.values(scores))||'—'}
function setOut(id,text){$(id).textContent=text;lastReport=text}
async function refresh(){try{const t0=performance.now();const[chain,block,gas]=await Promise.all([rpc('eth_chainId'),rpc('eth_blockNumber'),rpc('eth_gasPrice')]);
 const b=await rpc('eth_getBlockByNumber',[block,false]);const age=Math.max(0,Math.floor(Date.now()/1000)-hex(b.timestamp));const ms=Math.round(performance.now()-t0);
 $('chain').textContent='Chain ID '+hex(chain)+' · RPC '+ms+'ms';$('block').textContent=hex(block).toLocaleString();$('gas').textContent=(Number(BigInt(gas))/1e9).toFixed(3)+' gwei';
 $('blockAge').textContent=age+'s ago · '+b.transactions.length+' txs in block';
 scores.chain=hex(chain)===CHAIN?100:0;scores.fresh=age<15?100:age<60?80:45;renderScore();renderChecks(age,ms);
 if(account)await scanWallet(account,true);
}catch(e){$('block').textContent='RPC error';$('blockAge').textContent=e.message;scores.chain=20;renderScore()}}
function renderChecks(age=0,ms=0){const rows=[['Chain identity',scores.chain===100,'RPC reports Chain ID 19480'],['Block freshness',age<60,age+'s since latest block'],['RPC latency',ms<1500,ms+'ms for chain, block, gas and header'],['Allowance policy',scores.allowance==null||scores.allowance>=55,scores.allowance==null?'Run Allowance Guard to score it':'Allowance risk scored '+scores.allowance+'/100'],['Custody',true,'Read only. This app never signs or approves']];
 $('checks').innerHTML=rows.map(r=>`<div class="check ${r[1]?'':'warn'}"><b>${r[1]?'✓':'!'} ${r[0]}</b><p>${r[2]}</p></div>`).join('')}
async function connect(){if(!window.ethereum){$('wallet').textContent='No wallet found';$('balance').textContent='Install Rabby, then reload';return}
 try{await window.ethereum.request({method:'wallet_switchEthereumChain',params:[{chainId:'0x4c18'}]})}catch(e){try{await window.ethereum.request({method:'wallet_addEthereumChain',params:[{chainId:'0x4c18',chainName:'QMS Testnet',rpcUrls:[RPC],nativeCurrency:{name:'QMS',symbol:'QMS',decimals:18},blockExplorerUrls:[EXPLORER]}]})}catch(_){}}
 const a=await window.ethereum.request({method:'eth_requestAccounts'});account=a[0];$('owner').value=account;$('connect').textContent='Rabby connected';await scanWallet(account)}
async function scanWallet(addr,silent=false){if(!isAddr(addr)){if(!silent)setOut('walletOut','Paste a valid wallet address first.');return}
 try{const[bal,nonce,code,pending]=await Promise.all([rpc('eth_getBalance',[addr,'latest']),rpc('eth_getTransactionCount',[addr,'latest']),rpc('eth_getCode',[addr,'latest']),rpc('eth_getTransactionCount',[addr,'pending'])]);
  const isContract=code&&code!=='0x';scores.wallet=BigInt(bal)>0n?95:60;renderScore();
  $('wallet').textContent=addr.slice(0,6)+'…'+addr.slice(-4);$('balance').textContent=fmtQms(bal)+' · nonce '+hex(nonce);
  if(!silent)setOut('walletOut',[`Wallet: ${addr}`,`Type: ${isContract?'Contract / smart account':'EOA'}`,`Balance: ${fmtQms(bal)}`,`Nonce: ${hex(nonce)} · pending nonce: ${hex(pending)} · in flight: ${Math.max(0,hex(pending)-hex(nonce))}`,`Explorer: ${EXPLORER}/address/${addr}`].join('\n'));
 }catch(e){if(!silent)setOut('walletOut','Error: '+e.message)}}
async function inspectTx(){const h=$('tx').value.trim();if(!isHash(h)){setOut('txOut','Paste a valid 32 byte tx hash.');return}setOut('txOut','Reading live RPC…');
 try{const[tx,rc,latest]=await Promise.all([rpc('eth_getTransactionByHash',[h]),rpc('eth_getTransactionReceipt',[h]),rpc('eth_blockNumber')]);
  if(!tx){setOut('txOut','NOT FOUND on QMS Testnet RPC.\nExplorer: '+EXPLORER+'/tx/'+h);return}
  const nonce=await rpc('eth_getTransactionCount',[tx.from,'latest']);const v=txVerdict(tx,rc,nonce,hex(latest));
  const fee=rc?fmtQms(BigInt(rc.gasUsed)*BigInt(rc.effectiveGasPrice||tx.gasPrice||'0x0')):'not mined yet';
  setOut('txOut',[`Verdict: ${v.level} — ${v.msg}`,`Method: ${decodeMethod(tx.input)}`,`From: ${tx.from}`,`To: ${tx.to||'contract creation'}`,`Value: ${fmtQms(tx.value)}`,`Tx nonce: ${hex(tx.nonce)} · account nonce: ${hex(nonce)}`,`Block: ${tx.blockNumber?hex(tx.blockNumber).toLocaleString():'pending'}`,`Gas used: ${rc?hex(rc.gasUsed).toLocaleString():'—'} · fee: ${fee}`,`Logs: ${rc?rc.logs.length:'—'}`,`Explorer: ${EXPLORER}/tx/${h}`].join('\n'));
 }catch(e){setOut('txOut','Error: '+e.message)}}
async function callStr(to,data){try{const raw=await rpc('eth_call',[{to,data},'latest']);if(!raw||raw==='0x')return'';const len=parseInt(raw.slice(66,130),16);const bytes=raw.slice(130,130+len*2);return decodeURIComponent(bytes.replace(/../g,'%$&'))}catch{return''}}
async function allowance(){const owner=($('owner').value.trim()||account||''),token=$('token').value.trim(),spender=$('spender').value.trim();
 if(!isAddr(owner)||!isAddr(token)||!isAddr(spender)){setOut('allowOut','Paste valid wallet, token and spender addresses.');return}
 setOut('allowOut','Reading token metadata, balance and allowance…');
 try{const[rawAllow,rawBal,rawDec,symbol]=await Promise.all([rpc('eth_call',[{to:token,data:'0xdd62ed3e'+pad(owner)+pad(spender)},'latest']),rpc('eth_call',[{to:token,data:'0x70a08231'+pad(owner)},'latest']),rpc('eth_call',[{to:token,data:'0x313ce567'},'latest']).catch(()=>'0x12'),callStr(token,'0x95d89b41')]);
  const dec=Math.min(36,hex(rawDec)||18),allow=BigInt(rawAllow),bal=BigInt(rawBal),risk=allowanceRisk(allow,bal);scores.allowance=risk.score;renderScore();renderChecks(0,0);
  setOut('allowOut',[`Risk: ${risk.level} (${risk.score}/100) — ${risk.msg}`,`Token: ${symbol||'ERC20'} ${token}`,`Wallet balance: ${fmtUnits(bal,dec)} ${symbol||''}`,`Allowance: ${allow>=2n**255n?'UNLIMITED':fmtUnits(allow,dec)+' '+(symbol||'')}`,`Spender: ${spender}`,(risk.level==='CRITICAL'||risk.level==='HIGH')?'Action: revoke or reduce in Rabby before any new approval.':'Action: keep approvals exact amount.'].join('\n'));
 }catch(e){setOut('allowOut','Error: '+e.message)}}
async function history(){const addr=$('owner').value.trim()||account||'';if(!isAddr(addr)){setOut('histOut','Connect Rabby or paste a wallet first.');return}
 const span=Math.min(2000,Math.max(50,parseInt($('span').value)||400));setOut('histOut','Scanning latest '+span+' blocks on live RPC…');
 try{const latest=hex(await rpc('eth_blockNumber'));const found=[];const batch=25;
  for(let end=latest;end>latest-span&&found.length<20;end-=batch){const nums=[];for(let n=end;n>Math.max(latest-span,end-batch);n--)nums.push(n);
   const blocks=await Promise.all(nums.map(n=>rpc('eth_getBlockByNumber',['0x'+n.toString(16),true]).catch(()=>null)));
   for(const b of blocks){if(!b)continue;for(const tx of b.transactions){if(tx.from.toLowerCase()===addr.toLowerCase()||(tx.to||'').toLowerCase()===addr.toLowerCase())found.push({block:hex(b.number),tx})}}}
  if(!found.length){setOut('histOut','No tx for this wallet in latest '+span+' blocks.\nFull history: '+EXPLORER+'/address/'+addr);return}
  setOut('histOut',found.slice(0,20).map(({block,tx})=>`#${block.toLocaleString()} ${tx.hash.slice(0,10)}… ${decodeMethod(tx.input)} ${fmtQms(tx.value)} ${tx.from.toLowerCase()===addr.toLowerCase()?'OUT':'IN'}`).join('\n')+'\nExplorer: '+EXPLORER+'/address/'+addr);
 }catch(e){setOut('histOut','Error: '+e.message)}}
$('refresh').onclick=refresh;$('connect').onclick=()=>connect().catch(e=>$('balance').textContent=e.message);
$('checkTx').onclick=inspectTx;$('checkAllowance').onclick=allowance;$('scanWallet').onclick=()=>scanWallet($('owner').value.trim());
$('history').onclick=history;$('copyReport').onclick=async()=>{await navigator.clipboard.writeText(lastReport||'');$('copyReport').textContent='Copied ✓';setTimeout(()=>$('copyReport').textContent='Copy last report',1500)};
if(window.ethereum&&window.ethereum.on){window.ethereum.on('accountsChanged',a=>{account=a[0]||null;if(account){$('owner').value=account;scanWallet(account)}});window.ethereum.on('chainChanged',refresh)}
refresh();setInterval(refresh,15000);
}
