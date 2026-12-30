export function example(){
 return Array.from({length:60},(_,i)=>{
  const x=Math.sin(i*.57)+.32*Math.cos(i*.82)
  return [x,x*(i>39?-.9:2.5)+Math.cos(i*1.82)*.6]
 })
}
export function audit(rows,n,k){
 if(!Number.isInteger(n)||n<2||n>=rows.length||!Number.isFinite(k)||k<0)throw Error('Invalid holdout')
 const train=rows.slice(0,n),test=rows.slice(n)
 const mean=(a,f)=>a.reduce((v,row)=>v+f(row),0)/a.length
 const X=mean(train,r=>r[0]),Y=mean(train,r=>r[1])
 const beta=mean(train,([x,y])=>(x-X)*(y-Y))/(mean(train,([x])=>(x-X)**2)+k/n||1)
 const predict=x=>Y+(x-X)*beta
 const rmse=f=>Math.sqrt(mean(test,([x,y])=>(f(x)-y)**2))
 return {n,k,beta,rmse:rmse(predict),base:rmse(()=>Y),fitted:rows.map(([x])=>predict(x))}
}
