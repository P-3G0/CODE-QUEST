export async function chooseQuizAnswer(page,q,index=q.correctIndex){
 if(!q.puzzle){await page.locator(".quiz-option").nth(index).click();return;}
 const target=await page.locator(".code-puzzle .puzzle-pool [data-block-id]").count()-1;
 for(let i=0;i<target;i++){
  const id=index===q.correctIndex?i:i===target-1?target:i;
  await page.locator('.code-puzzle [data-block-id="'+id+'"]').click();
 }
 await page.getByRole("button",{name:"Conferma ricomposizione"}).click();
}
