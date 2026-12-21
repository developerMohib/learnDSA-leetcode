{
  // From one string, How many times make "balloon", Find out it

  const text = "loonbalxballpoon";
  function maxNumberBallon(text: string): number {
    let charObj: Record<string, number> = {};
    for (const ch of text) {
      charObj[ch] = (charObj[ch] || 0) + 1;
    }

    // balloon
    return Math.min(
      charObj["b"] || 0,
      charObj["a"] || 0,
      Math.floor(charObj["l"] || 0) / 2,
      Math.floor(charObj["o"] || 0) / 2,
      charObj["n"] || 0,
    );
    
  }
  console.log(maxNumberBallon(text));
}
