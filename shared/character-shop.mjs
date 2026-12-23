export const FREE_CHARACTER='xiaofeiyu';
export const PRICES=Object.freeze({
  classic:{currency:'tokens',amount:2000},
  maid:{currency:'rice',amount:100}
});

export function validPurchase(item){
  return item&&typeof item.character==='string'&&Object.hasOwn(PRICES,item.character)&&
    (item.currency==='tokens'||item.currency==='rice')&&Number.isSafeInteger(item.amount)&&item.amount>0;
}

// The score totals are lifetime earnings. Only the spendable balance decreases.
export function walletFor(scores,purchases=[]){
  const owned=new Set([FREE_CHARACTER]);
  const wallet={tokens:scores.totalTokens,rice:scores.totalRice,owned};
  for(const item of purchases){
    if(!validPurchase(item)||owned.has(item.character))continue;
    owned.add(item.character);
    wallet[item.currency]=Math.max(0,wallet[item.currency]-item.amount);
  }
  return wallet;
}
