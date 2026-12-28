const list1 = [0,0,0,2];
function minLights(lights: number[]): number {
  const len = lights.length;
  const diff = new Array(len+1).fill(0)
  for(let i=0;i<len;i++){
    if(lights[i]!>0){
      const left = Math.max(0,lights[i]!)
      const right = Math.min(len-1,lights[i]!)
      // console.log('l',left,right,diff[left],diff[right])
      diff[left]++
      diff[right]--
    }
  }
let count =0
let acitive =0; let covered =-1;
for(let i =0; i<len; i++){
  acitive +=diff[i]
  if(acitive===0&&i>covered){
    count++
    covered=i+2
  }
}
  return count
}
console.log(minLights(list1))