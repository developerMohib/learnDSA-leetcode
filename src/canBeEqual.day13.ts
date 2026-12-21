{
    
    // Problem is : two string can be match?? 
    // like "abcd" => "bdab" => true 
    // like "abcd" => "baed" => false

  const s1 = "abcd"; const s2 = "cdab";
    function canBeEeqal (str1 :string, str2 :string) : boolean{
        const s1Even = [str1[0],str1[2]].sort().join("");
        const s1Odd = [str1[1],str1[3]].sort().join("")
  
        const s2Even = [str2[0],str2[2]].sort().join("");
        const s2Odd = [str2[1],str2[3]].sort().join("")

        return s1Even === s2Even && s1Odd === s2Odd
    }
    console.log(canBeEeqal(s1, s2))
    
}