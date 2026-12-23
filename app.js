const RPC='https://rpc.testnet.qms.finance',CHAIN=19480,CHAIN_HEX='0x'+CHAIN.toString(16),EXPLORER='https://testnet.qmsscan.io';
const ROUTER='0x59Ca63b6C1e0B42377edB27d93AA9c1a211f1cb1';
const REGISTRY_SELECTORS={publish:'0x90aeff29',count:'0xa15b9321',get:'0x29be4db2',latest:'0xcee96f56',version:'0x54fd4d50'};
const REGISTRY_BYTECODE='0x6080604052348015600e575f5ffd5b506109f88061001c5f395ff3fe608060405234801561000f575f5ffd5b506004361061007a575f3560e01c806390aeff291161005857806390aeff291461010f578063a15b932114610122578063cee96f5614610129578063e1c87dd71461014b575f5ffd5b8063127ef0051461007e57806329be4db2146100b057806354fd4d50146100d0575b5f5ffd5b61009d61008c366004610733565b60026020525f908152604090205481565b6040519081526020015b60405180910390f35b6100c36100be366004610753565b61016a565b6040516100a79190610836565b604080518082018252601b81527f5175616e74756d536869656c6452656769737472792f312e302e300000000000602082015290516100a7919061084b565b61009d61011d366004610880565b6102ad565b5f5461009d565b61013c610137366004610733565b6105b8565b6040516100a793929190610906565b61009d610159366004610733565b60016020525f908152604090205481565b60408051610100810182525f80825260208201819052918101829052606081018290526080810182905260a0810182905260c0810182905260e08101829052905482106101d25760405163cb9d1ae360e01b8152600481018390526024015b60405180910390fd5b5f82815481106101e4576101e461092c565b5f918252602091829020604080516101008101825260059390930290910180546001600160a01b03908116845260018201548116948401949094526002810154909316908201526003820154606082015260048083015461ffff8116608084015291929160a08401916201000090910460ff16908111156102675761026761076a565b60048111156102785761027861076a565b81526004919091015467ffffffffffffffff6301000000820481166020840152600160581b9091041660409091015292915050565b5f866102cc57604051632de2024560e21b815260040160405180910390fd5b6001600160a01b0386166102f35760405163d5be818f60e01b815260040160405180910390fd5b60648461ffff16111561031f57604051636ae3930f60e11b815261ffff851660048201526024016101c9565b438267ffffffffffffffff16111561035c57604051632ff680e360e21b815267ffffffffffffffff831660048201524360248201526044016101c9565b5f8054905090505f604051806101000160405280336001600160a01b03168152602001886001600160a01b03168152602001876001600160a01b031681526020018981526020018661ffff1681526020018560048111156103bf576103bf61076a565b815267ffffffffffffffff808616602080840191909152429091166040928301528354600181810186555f95865294829020845160059092020180546001600160a01b039283166001600160a01b031991821617825592850151958101805496831696841696909617909555918301516002850180549190931691161790556060810151600383015560808101516004808401805461ffff90931661ffff1984168117825560a085015194959493919262ffffff1990921617906201000090849081111561048f5761048f61076a565b021790555060c08201516004909101805460e09093015167ffffffffffffffff908116600160581b0267ffffffffffffffff60581b19919093166301000000021672ffffffffffffffffffffffffffffffff0000001990931692909217179055335f9081526001602081905260408220805491929091610510908490610954565b90915550506001600160a01b0386165f90815260026020526040812080546001929061053d908490610954565b9091555061054e9050816001610954565b6001600160a01b0387165f8181526003602052604090819020929092559051339083907f516c7d21db8790947603dded3113a8994593b4e6e30ee0e8072ad14b1d6943bb906105a6908a908d908b908b908b90610967565b60405180910390a49695505050505050565b60408051610100810182525f8082526020808301829052828401829052606083018290526080830182905260a0830182905260c0830182905260e083018290526001600160a01b03851682526003905291822054829190808303610622575f5f9350935050610711565b61062d6001826109af565b92506001835f85815481106106445761064461092c565b5f9182526020918290206040805161010081018252600590930290910180546001600160a01b03908116845260018201548116948401949094526002810154909316908201526003820154606082015260048083015461ffff81166080840152839160a084019160ff6201000090910416908111156106c5576106c561076a565b60048111156106d6576106d661076a565b81526004919091015467ffffffffffffffff6301000000820481166020840152600160581b9091041660409091015292965090945090925050505b9193909250565b80356001600160a01b038116811461072e575f5ffd5b919050565b5f60208284031215610743575f5ffd5b61074c82610718565b9392505050565b5f60208284031215610763575f5ffd5b5035919050565b634e487b7160e01b5f52602160045260245ffd5b6005811061079a57634e487b7160e01b5f52602160045260245ffd5b9052565b80516001600160a01b0390811683526020808301518216908401526040808301519091169083015260608082015190830152608080820151906107e69084018261ffff169052565b5060a08101516107f960a084018261077e565b5060c081015161081560c084018267ffffffffffffffff169052565b5060e081015161083160e084018267ffffffffffffffff169052565b505050565b6101008101610845828461079e565b92915050565b602081525f82518060208401528060208501604085015e5f604082850101526040601f19601f83011684010191505092915050565b5f5f5f5f5f5f60c08789031215610895575f5ffd5b863595506108a560208801610718565b94506108b360408801610718565b9350606087013561ffff811681146108c9575f5ffd5b92506080870135600581106108dc575f5ffd5b915060a087013567ffffffffffffffff811681146108f8575f5ffd5b809150509295509295509295565b8315158152602081018390526101408101610924604083018461079e565b949350505050565b634e487b7160e01b5f52603260045260245ffd5b634e487b7160e01b5f52601160045260245ffd5b8082018082111561084557610845610940565b6001600160a01b03861681526020810185905261ffff8416604082015260a08101610995606083018561077e565b67ffffffffffffffff831660808301529695505050505050565b818103818111156108455761084561094056fea26469706673582212208526979eecdf6b9c9215208e2832f69749fcfb5d5bf5f90e3a4373d61e9f664064736f6c634300081c0033';
const VERDICTS=['SAFE','LOW','MEDIUM','HIGH','CRITICAL'];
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
function word(v){return BigInt(v).toString(16).padStart(64,'0')}
function publishCalldata(reportHash,subject,spender,score,verdict,observedBlock){if(!isHash(reportHash)||!isAddr(subject)||!isAddr(spender))throw new Error('Invalid attestation input');if(score<0||score>100||verdict<0||verdict>4)throw new Error('Invalid score or verdict');return REGISTRY_SELECTORS.publish+reportHash.slice(2).toLowerCase()+pad(subject)+pad(spender)+word(score)+word(verdict)+word(observedBlock)}
function verdictFromScore(score){return score>=90?0:score>=70?1:score>=45?2:score>=20?3:4}
function decodeAttestation(raw){const h=raw.replace(/^0x/,'');if(h.length<512)throw new Error('Short attestation response');const w=i=>h.slice(i*64,(i+1)*64);return{reporter:'0x'+w(0).slice(24),subject:'0x'+w(1).slice(24),spender:'0x'+w(2).slice(24),reportHash:'0x'+w(3),score:parseInt(w(4),16),verdict:VERDICTS[parseInt(w(5),16)]||'UNKNOWN',observedBlock:parseInt(w(6),16),publishedAt:parseInt(w(7),16)}}

function isRabbyDetail(detail){const info=(detail&&detail.info)||{};const rdns=String(info.rdns||'').toLowerCase(),name=String(info.name||'').toLowerCase();return rdns.includes('rabby')||name.includes('rabby')||!!(detail&&detail.provider&&detail.provider.isRabby)}
function selectRabbyProvider(details,fallback){const list=Array.isArray(details)?details:[];const found=list.find(d=>d&&d.provider&&isRabbyDetail(d));if(found)return found.provider;
 const nested=fallback&&Array.isArray(fallback.providers)?fallback.providers.find(x=>x&&x.isRabby):null;if(nested)return nested;
 if(fallback&&fallback.isRabby)return fallback;
 return list.length?null:(fallback||null)}
function createActionGuard(){let active=null;return{begin(name){if(active)return false;active=name;return true},end(name){if(active===name)active=null},current(){return active}}}
if(typeof module!=='undefined')module.exports={isAddr,isHash,pad,hex,fmtUnits,fmtQms,allowanceRisk,txVerdict,decodeMethod,shieldScore,CHAIN,CHAIN_HEX,isRabbyDetail,selectRabbyProvider,createActionGuard,ROUTER,REGISTRY_SELECTORS,REGISTRY_BYTECODE,VERDICTS,publishCalldata,verdictFromScore,decodeAttestation};
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id);let account=null,walletProvider=null,walletEventsBound=false,latestBlock=0,scores={chain:null,fresh:null,allowance:null,wallet:null},lastReport='';const actionGuard=createActionGuard();const announcedProviders=[];
if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('eip6963:announceProvider',e=>{if(e.detail&&e.detail.provider&&!announcedProviders.some(d=>d.info&&e.detail.info&&d.info.uuid===e.detail.info.uuid))announcedProviders.push(e.detail)});
async function rpc(method,params=[]){const r=await fetch(RPC,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:Date.now(),method,params})});const j=await r.json();if(j.error)throw new Error(j.error.message);return j.result}
function renderScore(){$('score').textContent=shieldScore(Object.values(scores))||'—'}
function setOut(id,text){$(id).textContent=text;lastReport=text}

async function discoverRabbyProvider(){if(walletProvider)return walletProvider;
 if(window.dispatchEvent)window.dispatchEvent(new Event('eip6963:requestProvider'));
 await new Promise(ok=>setTimeout(ok,350));
 walletProvider=selectRabbyProvider(announcedProviders,window.ethereum);
 if(!walletProvider)throw new Error('Rabby was not found through EIP 6963. Unlock Rabby, allow this site, then reload.');
 if(walletProvider.on&&!walletEventsBound){walletEventsBound=true;walletProvider.on('accountsChanged',a=>{account=a[0]||null;if(account){$('owner').value=account;scanWallet(account)}});walletProvider.on('chainChanged',refresh)}
 return walletProvider}
function setActionBusy(busy){['deployRegistry','publishAttestation','readRegistry','connect'].forEach(id=>{const el=$(id);if(el)el.disabled=busy})}
function beginAction(name){if(!actionGuard.begin(name)){setOut('registryOut','Already in progress: '+actionGuard.current()+'. Please wait for Rabby and do not click again.');return false}setActionBusy(true);return true}
function endAction(name){actionGuard.end(name);setActionBusy(false)}
async function refresh(){try{const t0=performance.now();const[chain,block,gas]=await Promise.all([rpc('eth_chainId'),rpc('eth_blockNumber'),rpc('eth_gasPrice')]);
 const b=await rpc('eth_getBlockByNumber',[block,false]);const age=Math.max(0,Math.floor(Date.now()/1000)-hex(b.timestamp));const ms=Math.round(performance.now()-t0);
 $('chain').textContent='Chain ID '+hex(chain)+' · RPC '+ms+'ms';latestBlock=hex(block);$('block').textContent=latestBlock.toLocaleString();$('gas').textContent=(Number(BigInt(gas))/1e9).toFixed(3)+' gwei';
 $('blockAge').textContent=age+'s ago · '+b.transactions.length+' txs in block';
 scores.chain=hex(chain)===CHAIN?100:0;scores.fresh=age<15?100:age<60?80:45;renderScore();renderChecks(age,ms);
 if(account)await scanWallet(account,true);
}catch(e){$('block').textContent='RPC error';$('blockAge').textContent=e.message;scores.chain=20;renderScore()}}
function renderChecks(age=0,ms=0){const rows=[['Chain identity',scores.chain===100,'RPC reports Chain ID 19480'],['Block freshness',age<60,age+'s since latest block'],['RPC latency',ms<1500,ms+'ms for chain, block, gas and header'],['Allowance policy',scores.allowance==null||scores.allowance>=55,scores.allowance==null?'Run Allowance Guard to score it':'Allowance risk scored '+scores.allowance+'/100'],['Custody',true,'Read only. This app never signs or approves']];
 $('checks').innerHTML=rows.map(r=>`<div class="check ${r[1]?'':'warn'}"><b>${r[1]?'✓':'!'} ${r[0]}</b><p>${r[2]}</p></div>`).join('')}
async function connect(){setOut('registryOut','Opening Rabby. Approve the connection request in the Rabby popup.');await ensureQmsWallet();await scanWallet(account);setOut('registryOut','Rabby connected on QMS Testnet chain '+CHAIN+' ('+CHAIN_HEX+').')}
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

async function ensureQmsWallet(){const provider=await discoverRabbyProvider();
 setOut('registryOut','Opening Rabby. Approve the connection request if Rabby shows one.');
 const a=await provider.request({method:'eth_requestAccounts'});if(!a||!a[0])throw new Error('Rabby returned no account');account=a[0];
 let current=String(await provider.request({method:'eth_chainId'})).toLowerCase();
 if(current!==CHAIN_HEX){setOut('registryOut','Rabby is on chain '+parseInt(current,16)+'. Approve switching to QMS Testnet chain '+CHAIN+' ('+CHAIN_HEX+') in Rabby.');
  try{await provider.request({method:'wallet_switchEthereumChain',params:[{chainId:CHAIN_HEX}]})}
  catch(e){if(e&&e.code===4902){await provider.request({method:'wallet_addEthereumChain',params:[{chainId:CHAIN_HEX,chainName:'QMS Testnet',rpcUrls:[RPC],nativeCurrency:{name:'QMS',symbol:'QMS',decimals:18},blockExplorerUrls:[EXPLORER]}]});await provider.request({method:'wallet_switchEthereumChain',params:[{chainId:CHAIN_HEX}]})}else throw e}
  current=String(await provider.request({method:'eth_chainId'})).toLowerCase();
  if(current!==CHAIN_HEX)throw new Error('Rabby is still on chain '+parseInt(current,16)+', expected QMS Testnet '+CHAIN+' ('+CHAIN_HEX+')')}
 $('owner').value=account;$('connect').textContent='Rabby connected';return account}
async function waitReceipt(hash){for(let i=0;i<90;i++){const r=await rpc('eth_getTransactionReceipt',[hash]);if(r)return r;await new Promise(ok=>setTimeout(ok,2000))}throw new Error('Receipt not found after 180 seconds. Check explorer.')}
function registryAddress(){return $('registry').value.trim()}
async function deployRegistry(){if(!beginAction('deploy registry'))return;try{setOut('registryOut','Deploy started. Opening Rabby now. Approve the connection, network switch and deployment signature in Rabby. Do not click Deploy again.');
 const existing=registryAddress();if(isAddr(existing)){const code=await rpc('eth_getCode',[existing,'latest']);if(code&&code!=='0x'){setOut('registryOut','Registry already deployed on QMS Testnet. Duplicate deploy blocked.\nContract: '+existing+'\nExplorer: '+EXPLORER+'/address/'+existing);await readRegistry(true);return}}
 const from=await ensureQmsWallet();setOut('registryOut','Rabby is ready on QMS Testnet. Review the contract deployment carefully, then sign in Rabby. This uses testnet QMS only.');
 const hash=await walletProvider.request({method:'eth_sendTransaction',params:[{from,data:REGISTRY_BYTECODE}]});
 setOut('registryOut','Deployment submitted.\nTx: '+hash+'\nExplorer: '+EXPLORER+'/tx/'+hash+'\nWaiting for receipt…');
 const rc=await waitReceipt(hash);if(hex(rc.status)!==1||!rc.contractAddress)throw new Error('Deployment reverted or returned no contract address');
 $('registry').value=rc.contractAddress;localStorage.setItem('qmsQuantumShieldRegistry',rc.contractAddress);
 setOut('registryOut',['QuantumShieldRegistry deployed on QMS Testnet.','Contract: '+rc.contractAddress,'Tx: '+hash,'Block: '+hex(rc.blockNumber).toLocaleString(),'Gas used: '+hex(rc.gasUsed).toLocaleString(),'Explorer: '+EXPLORER+'/address/'+rc.contractAddress].join('\n'));await readRegistry();
 }catch(e){setOut('registryOut','Deployment stopped: '+e.message)}finally{endAction('deploy registry')}}
async function sha256Hex(text){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));return '0x'+[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
async function publishAttestation(){if(!beginAction('publish attestation'))return;try{setOut('registryOut','Publish started. Opening Rabby now. Do not click Publish again.');const registry=registryAddress();if(!isAddr(registry))throw new Error('Deploy the registry first, or paste its QMS contract address');
 const from=await ensureQmsWallet();await refresh();const subject=$('owner').value.trim()||from,spender=$('spender').value.trim()||ROUTER;
 const score=shieldScore(Object.values(scores))||50,verdict=verdictFromScore(score);
 const report=lastReport||('QMS telemetry at block '+latestBlock+' score '+score);
 const reportHash=await sha256Hex(report+'|'+subject+'|'+spender+'|'+latestBlock);
 const data=publishCalldata(reportHash,subject,spender,score,verdict,latestBlock);
 setOut('registryOut','Review the attestation in Rabby, then sign. It stores only a report hash and public risk metadata. No token approval is requested.');
 const hash=await walletProvider.request({method:'eth_sendTransaction',params:[{from,to:registry,data}]});
 setOut('registryOut','Attestation submitted.\nTx: '+hash+'\nReport hash: '+reportHash+'\nExplorer: '+EXPLORER+'/tx/'+hash+'\nWaiting for receipt…');
 const rc=await waitReceipt(hash);if(hex(rc.status)!==1)throw new Error('Attestation transaction reverted');
 setOut('registryOut',['Shield attestation published on QMS Testnet.','Contract: '+registry,'Tx: '+hash,'Report hash: '+reportHash,'Score: '+score+'/100 · Verdict: '+VERDICTS[verdict],'Observed block: '+latestBlock.toLocaleString(),'Explorer: '+EXPLORER+'/tx/'+hash].join('\n'));await readRegistry(true);
 }catch(e){setOut('registryOut','Publish stopped: '+e.message)}finally{endAction('publish attestation')}}
async function readRegistry(keepOutput=false){try{const registry=registryAddress();if(!isAddr(registry))throw new Error('Paste or deploy the registry contract first');
 const[code,countRaw]=await Promise.all([rpc('eth_getCode',[registry,'latest']),rpc('eth_call',[{to:registry,data:REGISTRY_SELECTORS.count},'latest'])]);
 if(!code||code==='0x')throw new Error('No contract code at this address on QMS Testnet');
 const count=Number(BigInt(countRaw));let lines=['Registry verified on QMS Testnet.','Contract: '+registry,'Attestations: '+count,'Explorer: '+EXPLORER+'/address/'+registry];
 if(count>0){const raw=await rpc('eth_call',[{to:registry,data:REGISTRY_SELECTORS.get+word(count-1)},'latest']);const a=decodeAttestation(raw);lines.push('Latest #'+(count-1)+': '+a.score+'/100 '+a.verdict,'Reporter: '+a.reporter,'Subject: '+a.subject,'Report hash: '+a.reportHash,'Observed block: '+a.observedBlock.toLocaleString())}
 if(!keepOutput)setOut('registryOut',lines.join('\n'));else $('registryOut').textContent+='\n\n'+lines.join('\n');
 }catch(e){setOut('registryOut','Registry read stopped: '+e.message)}}
$('registry').value=localStorage.getItem('qmsQuantumShieldRegistry')||'';
$('deployRegistry').onclick=deployRegistry;$('publishAttestation').onclick=publishAttestation;$('readRegistry').onclick=()=>readRegistry();
$('refresh').onclick=refresh;$('connect').onclick=()=>connect().catch(e=>$('balance').textContent=e.message);
$('checkTx').onclick=inspectTx;$('checkAllowance').onclick=allowance;$('scanWallet').onclick=()=>scanWallet($('owner').value.trim());
$('history').onclick=history;$('copyReport').onclick=async()=>{await navigator.clipboard.writeText(lastReport||'');$('copyReport').textContent='Copied ✓';setTimeout(()=>$('copyReport').textContent='Copy last report',1500)};
refresh();setInterval(refresh,15000);
}
