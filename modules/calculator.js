export function calculate(expression){
 const tokens=expression.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[+*/()-]/gi)||[];
 if(tokens.join('')!==expression||tokens.length>256)throw Error('Invalid expression');
 let index=0;
 function term(){
  const token=tokens[index++];
  if(token==='+'||token==='-')return (token==='-'?-1:1)*term();
  if(token==='('){
   const value=expressionValue();
   if(tokens[index++]!==')')throw Error('Unclosed parentheses');
   return value;
  }
  if(!token||!/^\d|^\./.test(token))throw Error('Expected a number');
  return Number(token);
 }
 function product(){
  let value=term();
  while(tokens[index]==='*'||tokens[index]==='/'){
   const operator=tokens[index++];
   const right=term();
   value=operator==='*'?value*right:value/right;
   if(!Number.isFinite(value))throw Error('Invalid result');
  }
  return value;
 }
 function expressionValue(){
  let value=product();
  while(tokens[index]==='+'||tokens[index]==='-'){
   const operator=tokens[index++];
   const right=product();
   value=operator==='+'?value+right:value-right;
  }
  if(!Number.isFinite(value))throw Error('Invalid result');
  return value;
 }
 const result=expressionValue();
 if(index!==tokens.length)throw Error('Unexpected input');
 return result;
}
