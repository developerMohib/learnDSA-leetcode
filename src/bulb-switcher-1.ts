function toggleLightBulbs(bulbs: number[]): number[] {
       const n =new Set<number>()
    for(const c of bulbs){
      if(n.has(c)){
        n.delete(c)
      }else{
        n.add(c)
      }
    }
    
    return [...n].sort((a:number, b:number) => a - b);
};