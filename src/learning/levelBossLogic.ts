export const levelBossCases = [
 {prezzo:3,quantita:2,tessera:true},
 {prezzo:5,quantita:4,tessera:true},
 {prezzo:5,quantita:4,tessera:false},
 {prezzo:8,quantita:3,tessera:true},
 {prezzo:2,quantita:0,tessera:true},
 {prezzo:2,quantita:-1,tessera:false},
 {prezzo:-2,quantita:4,tessera:true},
 {prezzo:0,quantita:2,tessera:false},
].map(inputs=>{
 const total=inputs.prezzo*inputs.quantita;
 return {inputs,expected:inputs.prezzo<0||inputs.quantita<=0?"ERRORE":String(total>=20&&inputs.tessera?total-3:total)};
});
export const levelBossStructure=(code:string)=>{
 const clean=code.split(/\r?\n/).map(line=>line.replace(/#.*$/,"")).join("\n");
 return /\bif\s/.test(clean)&&/\belse\s*:/.test(clean)&&/\bprint\s*\(/.test(clean)&&clean.includes("*")&&/\band\b/.test(clean);
};
