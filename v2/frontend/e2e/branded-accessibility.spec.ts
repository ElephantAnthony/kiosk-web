import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
async function audit(page:Page,name:string){
 const sizes=await page.getByRole('button').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length>0).map(n=>({label:n.textContent,w:n.getBoundingClientRect().width,h:n.getBoundingClientRect().height})));expect(sizes.filter(s=>s.w<48||s.h<48),name+' undersized controls').toEqual([]);
 const result=await new AxeBuilder({page}).analyze();
 expect(result.violations.filter(v=>v.impact==='serious'||v.impact==='critical'),name).toEqual([]);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(1080);
 const path=test.info().outputPath(name+'.jpg');
 await page.screenshot({path,type:'jpeg',quality:85,fullPage:true});
 await test.info().attach(name,{path,contentType:'image/jpeg'});
}
for(const brand of ['yellow','doran'] as const) for(const contrast of [false,true]){
 test(brand+' portrait '+(contrast?'high contrast':'normal')+' keyboard and payment audit',async({page})=>{
  test.setTimeout(90000);const mode=contrast?'contrast':'normal';
  await page.setViewportSize({width:1080,height:1920});await page.goto('/');
  const b=(name:string)=>page.getByRole('button',{name,exact:true});
  await page.getByRole('button',{name:brand==='yellow'?/옐로 카페/:/도란 버거 키오스크/}).click();
  await b(brand==='yellow'?'메뉴 선택 시작':'포장하기').click();
  if(contrast){await b('고대비 모드').focus();await page.keyboard.press('Enter');}
  await expect(b('고대비 모드')).toHaveAttribute('aria-pressed',String(contrast));
  await audit(page,brand+'-'+mode+'-menu');
  if(brand==='yellow'){
   await page.getByRole('button',{name:'아메리카노 (ICE)'}).click();
   await page.getByRole('button',{name:/샷 추가/}).click();await b('포장하기').click();
  }else{
   await page.locator('.doran-grid button').filter({has:page.getByText('더블베이컨 버거',{exact:true})}).click();
   await page.locator('.doran-mode-grid button').filter({hasText:'세트'}).click();
   await b('세트 구성 선택').click();await page.getByRole('button',{name:/감자튀김 L/}).click();await b('제로콜라 M').click();
   await expect(page.locator('.doran-selection-summary')).toContainText('제로콜라 M');
  }
  await audit(page,brand+'-'+mode+'-option');
  await b('장바구니 담기').focus();await page.keyboard.press('Enter');
  await audit(page,brand+'-'+mode+'-cart');await b('결제하기').click();
  await expect(b('결제하기')).toBeDisabled();await b('카드 결제').click();
  await audit(page,brand+'-'+mode+'-payment');await b('결제하기').click();
  await expect(page.getByRole('heading',{name:'카드를 단말기에 삽입하거나 태그해 주세요'})).toBeFocused();
  await audit(page,brand+'-'+mode+'-terminal');await expect(b('모의 결제 완료')).toBeDisabled();await b('카드 삽입 연습').click();await expect(b('모의 결제 완료')).toBeEnabled();await audit(page,brand+'-'+mode+'-card-insert');await b('이전으로').click();
  await expect(page.getByRole('heading',{name:/결제수단/})).toBeFocused();
  await b('현금 결제').click();await b('결제하기').click();
  await expect(page.getByRole('heading',{name:'연습용 지폐를 투입해 주세요'})).toBeFocused();
  await audit(page,brand+'-'+mode+'-cash');
  const total=brand==='yellow'?2500:10400;
  const value=(n:number)=>n.toLocaleString('ko-KR')+'원';
  const ledger=page.locator('.cash-ledger p');
  const amounts=async(inserted:number)=>{await expect(ledger.nth(0).locator('strong')).toHaveText(value(inserted));await expect(ledger.nth(1).locator('strong')).toHaveText(value(Math.max(0,total-inserted)));await expect(ledger.nth(2).locator('strong')).toHaveText(value(Math.max(0,inserted-total)));};
  await amounts(0);await expect(b('모의 결제 완료')).toBeDisabled();
  await b('100원 투입').click();await amounts(100);await expect(b('모의 결제 완료')).toBeDisabled();await audit(page,brand+'-'+mode+'-cash-short');
  await b('마지막 금액 취소').click();await amounts(0);
  for(const n of (brand==='yellow'?[1000,1000,500]:[10000,100,100,100,100]))await b(value(n)+' 투입').click();
  await amounts(total);await expect(b('모의 결제 완료')).toBeEnabled();await audit(page,brand+'-'+mode+'-cash-exact');
  await b('1,000원 투입').click();await amounts(total+1000);await audit(page,brand+'-'+mode+'-cash-change');
  await b('마지막 금액 취소').click();await amounts(total);await b('투입 금액 초기화').click();await amounts(0);await expect(b('모의 결제 완료')).toBeDisabled();
  await b('이전으로').click();await b('카드 결제').click();await b('결제하기').click();await expect(b('모의 결제 완료')).toBeDisabled();await b('카드 태그 연습').focus();await page.keyboard.press('Enter');await expect(b('모의 결제 완료')).toBeEnabled();await audit(page,brand+'-'+mode+'-card-ready');await b('모의 결제 완료').click();await expect(page.getByText('주문이 완료되었습니다')).toBeVisible();await audit(page,brand+'-'+mode+'-complete');await b('연습 결과 확인').click();await expect(page.locator('.score strong')).toBeVisible();await audit(page,brand+'-'+mode+'-grade');
 });
}
