// Exercise the real standalone executable. Use a fresh OCEANO_HOME supplied by each test.
const {spawn,execFileSync}=require('node:child_process')
const {once}=require('node:events')
const {resolve,join}=require('node:path')

async function start(dir,edition,bridge) {
  const exe=process.platform==='win32'?'oceanohub.exe':'oceanohub'
  const target=process.env.CARGO_TARGET_DIR || resolve(__dirname,'../target')
  const bin=resolve(process.env.OCEANO_BIN || join(target,'debug',exe))
  const opts={cwd:dir,windowsHide:true,env:{...process.env,OCEANO_HOME:dir}}
  delete opts.env.OCEANO_WORDPRESS
  if(bridge) opts.env.OCEANO_WORDPRESS=bridge
  execFileSync(bin,['init'],opts)
  if(edition) execFileSync(bin,['publish',edition,resolve(__dirname,'../example')],opts)
  const child=spawn(bin,['serve','--admin-port','0','--site-port','0'],{...opts,stdio:['ignore','pipe','inherit']})
  async function close(){
    if(child.pid && child.exitCode===null && child.signalCode===null){
      const exited=once(child,'exit')
      child.kill()
      await exited
    }
  }
  try{
    const result=await new Promise((accept,reject)=>{
      let data=''
      const timer=setTimeout(()=>reject(Error('OceanoHub startup timed out')),20000)
      child.once('error',err=>{clearTimeout(timer);reject(err)})
      child.once('exit',code=>{clearTimeout(timer);reject(Error('Unexpected exit '+code))})
      child.stdout.on('data',chunk=>{
        data+=chunk
        const urls=data.match(/http:\/\/127\.0\.0\.1:\d+(?=\r?\n)/g)
        if(urls?.length===2){
          clearTimeout(timer)
          accept({admin:urls[0],site:urls[1],close})
        }
      })
    })
    return result
  }catch(err){
    await close()
    throw err
  }
}
module.exports={start}
