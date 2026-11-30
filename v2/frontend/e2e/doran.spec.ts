import { test,expect } from '@playwright/test';
test('doran meal practice follows the server mission and captures each stage',async({page})=>{
 await page.setViewportSize({width:1080,height:1920});await page.goto('/');
 const button=(name:string)=>page.getByRole('button',{name});
 const capture=async(name:string)=>{const path=test.info().outputPath(name+'.jpg');await page.screenshot({path,type:'jpeg',quality:85,fullPage:true});await test.info().attach(name,{path,contentType:'image/jpeg'});};
 await button('도란 버거 키오스크').click();await expect(button('포장하기')).toBeVisible();await capture('doran-start');await button('포장하기').click();
 await expect(page.locator('.doran-grid button')).toHaveCount(9);await capture('doran-menu');
 await page.locator('.doran-grid button').filter({has:page.getByText('더블베이컨 버거',{exact:true})}).click();await capture('doran-detail');
 await page.locator('.doran-mode-grid button').filter({hasText:'세트'}).click();await button('세트 구성 선택').click();await button('감자튀김 L').click();await button('제로콜라 M').click();await capture('doran-customize');await button('장바구니 담기').click();await button('메뉴 추가').click();await page.getByRole('group',{name:'메뉴 카테고리'}).getByRole('button',{name:'사이드',exact:true}).click();await button('치즈스틱').click();await button('장바구니 담기').click();await expect(page.locator('.yellow-totals')).toContainText('12,900원');await capture('doran-cart');await button('결제하기').click();await button('카드 결제').click();await capture('doran-payment');await button('결제하기').click();await expect(page.locator('img.yellow-terminal-art')).toBeVisible();await expect.poll(async()=>page.locator('img.yellow-terminal-art').evaluate(n=>n instanceof HTMLImageElement&&n.complete&&n.naturalWidth>0)).toBe(true);await capture('doran-terminal');await button('카드 삽입 연습').click();await button('모의 결제 완료').click();await expect(page.getByText('주문이 완료되었습니다')).toBeVisible();await capture('doran-complete');await button('연습 결과 확인').click();await expect(page.locator('.score strong')).toHaveText('100%');await capture('doran-grade');
});

test('doran validates required choices, edits cart, supports cash and replays lost submission',async({page})=>{
 await page.setViewportSize({width:1080,height:1920});await page.goto('/');
 const b=(name:string)=>page.getByRole('button',{name,exact:true});
 await page.getByRole('button',{name:/도란 버거 키오스크/}).click();await b('매장에서 먹기').click();
 await b('결제하기').click();await expect(b('결제하기')).toBeDisabled();await b('메뉴 추가').click();
 await page.locator('.doran-grid button').filter({has:page.getByText('더블베이컨 버거',{exact:true})}).click();
 await page.locator('.doran-mode-grid button').filter({hasText:'세트'}).click();await b('세트 구성 선택').click();await expect(b('장바구니 담기')).toBeDisabled();
 await page.getByRole('button',{name:/샐러드 변경/}).click();await b('콜라 M').click();await page.getByRole('button',{name:/치즈스틱 추가/}).click();await b('수량 늘리기').click();await b('장바구니 담기').click();
 await expect(page.locator('.yellow-totals')).toContainText('25,200원');
 await page.getByRole('button',{name:/1번 수량 줄이기/}).click();await expect(page.locator('.yellow-totals')).toContainText('12,600원');
 await page.getByRole('button',{name:/1번 수정/}).click();await b('세트 구성 선택').click();await b('제로콜라 M').click();await b('변경 내용 저장').click();
 await b('메뉴 추가').click();await page.getByRole('group',{name:'메뉴 카테고리'}).getByRole('button',{name:'사이드',exact:true}).click();await page.getByRole('button',{name:/치즈스틱/}).click();await b('장바구니 담기').click();await page.getByRole('button',{name:/2번 삭제/}).click();
 await b('결제하기').click();await b('현금 결제').click();await b('결제하기').click();await expect(page.getByText('연습용 지폐를 투입해 주세요')).toBeVisible();
 const path=test.info().outputPath('doran-cash.jpg');await page.screenshot({path,type:'jpeg',quality:85,fullPage:true});await test.info().attach('doran-cash',{path,contentType:'image/jpeg'});
 const bodies:string[]=[];await page.route('**/api/sessions/*/submit',async route=>{bodies.push(route.request().postData()!);if(bodies.length===1){await route.fetch();await route.abort('failed');}else await route.continue();});
 await expect(b('모의 결제 완료')).toBeDisabled();await b('10,000원 투입').click();await b('5,000원 투입').click();await b('모의 결제 완료').click();await b('같은 주문 다시 제출').click();await b('연습 결과 확인').click();await expect(page.getByText('모의 결제: 불일치')).toBeVisible();expect(bodies).toHaveLength(2);expect(bodies[0]).toBe(bodies[1]);
});
test('doran cancellation is confirmed by server',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:/도란 버거 키오스크/}).click();await page.getByRole('button',{name:'포장하기',exact:true}).click();
 const response=page.waitForResponse(r=>r.url().endsWith('/cancel')&&r.status()===200);await page.getByRole('button',{name:'연습 취소',exact:true}).click();expect((await (await response).json()).status).toBe('CANCELLED');await expect(page.getByRole('heading',{level:1})).toHaveText('연습을 취소했어요');
});

test('portrait Doran layout keeps primary actions inside horizontal viewport',async({page})=>{await page.setViewportSize({width:1080,height:1920});await page.goto('/');await page.getByRole('button',{name:/도란 버거 키오스크/}).click();await page.getByRole('button',{name:'포장하기',exact:true}).click();await expect(page.locator('.doran-grid')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(1080);const checkout=page.getByRole('button',{name:'결제하기',exact:true});await expect(checkout).toBeVisible();const bounds=await checkout.boundingBox();expect(bounds).not.toBeNull();expect(bounds!.x+bounds!.width).toBeLessThanOrEqual(1080);});

test('all Doran catalog assets decode without SVG fallback',async({page})=>{
 await page.setViewportSize({width:1080,height:1920});await page.goto('/');
 await page.getByRole('button',{name:/도란 버거 키오스크/}).click();await page.getByRole('button',{name:'포장하기',exact:true}).click();
 const groups=[['버거',['double-bacon','mushroom','chicken','classic','bulgogi','shrimp']],['세트',['double-bacon-set','mushroom-set','chicken-set','classic-set','bulgogi-set','shrimp-set']],['사이드',['fries','sticks','nuggets','salad']],['음료',['cola','zero','sprite','coffee']],['디저트',['icecream']]] as const;
 for(const [label,ids] of groups){
  await page.getByRole('group',{name:'메뉴 카테고리'}).getByRole('button',{name:label,exact:true}).click();
  await expect(page.locator('.doran-grid button')).toHaveCount(ids.length);
  for(const id of ids){const url='/doran/products/'+id+'.webp';const response=await page.request.get(url);expect(response.status(),id).toBe(200);expect(response.headers()['content-type']).toContain('image/webp');const img=page.locator('.doran-grid img[src="'+url+'"]');await expect(img).toBeVisible();await expect.poll(async()=>img.evaluate(n=>n instanceof HTMLImageElement&&n.complete&&n.naturalWidth===320&&n.naturalHeight===320)).toBe(true);}
  await expect(page.locator('.doran-grid svg.doran-art')).toHaveCount(0);
 }
});
