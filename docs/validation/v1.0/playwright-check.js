async (page) => {
  const context = page.context();
  const base = 'http://127.0.0.1:4173';
  const output = 'harujeom-github/screenshots/final/';
  const checks = [];
  const errors = [];
  const requests = [];
  const onConsole = message => { if (['error', 'warning'].includes(message.type())) errors.push(message.text()); };
  const onError = error => errors.push(error.message);
  const onRequest = request => requests.push(request.url());
  page.on('console', onConsole);
  page.on('pageerror', onError);
  page.on('request', onRequest);
  const assert = (condition, label) => {
    if (!condition) throw Error(label);
    checks.push(label);
  };
  const capture = async name => {
    const viewport=page.viewportSize();
    const height=await page.evaluate(() => document.documentElement.scrollHeight);
    const dialog=name==='delete-dialog';
    if (!dialog) {
      await page.setViewportSize({...viewport,height});
      await page.evaluate(() => window.scrollTo(0,0));
    }
    try {
      await page.screenshot({path:output+name+'.png',scale:'css'});
    } finally {
      if (!dialog) await page.setViewportSize(viewport);
    }
  };
  const el = id => page.locator('#' + id);
  const score = () => el('score').innerText();
  const fillDate = async (year, month, day) => {
    for (const [id,value] of Object.entries({year,month,day})) await el(id).fill(String(value));
  };
  const submit = () => page.locator('[type=submit]').click();
  const saved = () => page.evaluate(() => localStorage.getItem('harujeom.profile.v1'));
  const layout = [];
  const measure = async (width, screen) => {
    const result = await page.evaluate(() => {
      const clipped = [...document.querySelectorAll('main input, main select, main button, .chart-values li, .field h3')].filter(e => {
        const box=e.getBoundingClientRect();
        return box.width && (box.left<0 || box.right>innerWidth+1);
      }).map(e => e.id || e.textContent);
      return {width:innerWidth, scrollWidth:document.documentElement.scrollWidth, clipped};
    });
    layout.push({screen,...result});
    assert(result.width===width && result.scrollWidth===width && result.clipped.length===0, screen+' '+width+'px layout');
  };
  try {
    await page.clock.install({time:new Date('2026-11-08T00:00:00+09:00')});
    await page.setViewportSize({width:1440,height:900});
    await page.goto(base+'/harujeom.html');
    await page.evaluate(() => localStorage.removeItem('harujeom.profile.v1'));
    requests.length=0;
    await page.reload();
    assert(!await el('remember').isChecked(), 'remember defaults off');
    for (const width of [320,360,390,430,768,1280,1440]) {
      await page.setViewportSize({width,height:width===390?844:900});
      await measure(width,'input');
      if (width===390 || width===1440) await capture('input-'+width);
    }
    await page.keyboard.press('Tab');
    assert(await el('home').evaluate(e=>e===document.activeElement&&getComputedStyle(e).outlineStyle!=='none'), 'keyboard tab and visible focus');
    await submit();
    assert(await el('year').getAttribute('aria-invalid')==='true' && (await el('form-error').innerText()).includes('연도'), 'required year and focus');
    assert(await el('year').evaluate(e=>e===document.activeElement), 'invalid year receives focus');
    await page.setViewportSize({width:390,height:844});
    await fillDate(2000,2,30);
    await submit();
    assert((await el('form-error').innerText()).includes('양력 날짜') && await el('day').evaluate(e=>e===document.activeElement), 'invalid solar date and day focus');
    await capture('invalid-date');
    await fillDate(2026,12,31);
    await submit();
    assert((await el('form-error').innerText()).includes('미래 날짜'), 'future birthday rejected');
    await fillDate(2000,5,15);
    await el('time').fill('');
    await submit();
    assert(await el('time').getAttribute('aria-invalid')==='true', 'known time cannot be omitted');
    await el('time').fill('09:30');
    await submit();
    assert(await score()==='69' && !await saved(), 'normal input total 69 and no storage');
    assert((await el('chart-values').locator('li').allTextContents()).join('|')==='그제11.0670점|어제11.0770점|오늘11.0869점|내일?', 'chart order, dates, scores and tomorrow placeholder');
    assert(await el('fields').locator('.field').count()===4 && !!await el('caution').innerText(), 'four field messages and caution');
    const first=await el('dashboard').innerText();
    for (const width of [320,360,390,430,768,1280,1440]) {
      await page.setViewportSize({width,height:width===390?844:900});
      await measure(width,'result');
      if (width===390 || width===1440) await capture('result-'+width);
    }
    await page.reload();
    assert(await el('welcome').isVisible() && (await el('year').inputValue())==='', 'no saved profile after reload');
    await fillDate(2000,5,15);
    await el('time').fill('09:30');
    await submit();
    assert(first===await el('dashboard').innerText(), 'same profile/date yields same full result');
    await el('edit').focus();
    await page.keyboard.press('Enter');
    assert(await el('year').evaluate(e=>e===document.activeElement), 'edit by keyboard then focus year');
    await el('remember').check();
    await submit();
    await capture('saved-profile');
    assert(!!await saved() && (await el('notice').innerText()).includes('저장했어요'), 'explicit opt-in persists profile');
    await page.reload();
    assert(await score()==='69' && (await el('notice').innerText()).includes('불러왔어요'), 'saved profile restored');
    await el('edit').click();
    await el('day').fill('16');
    await el('unknown').check();
    await el('gender').selectOption('female');
    assert(!await el('time').isEnabled(), 'unknown time disables time input');
    await submit();
    assert((await el('profile-summary').innerText()).includes('미상') && JSON.parse(await saved()).day===16 && JSON.parse(await saved()).gender==='female', 'edited profile and gender persisted');
    await el('edit').click();
    await el('demo').click();
    assert((await el('result-heading').innerText()).includes('예시') && JSON.parse(await saved()).day===16 && !await el('delete').isVisible(), 'demo is separate from personal profile');
    await el('new-profile').click();
    assert(await el('day').inputValue()==='16' && await el('remember').isChecked(), 'return from example restores personal form');
    await el('remember').uncheck();
    await submit();
    assert(!await saved() && await el('dashboard').isVisible(), 'opt-out clears saved profile and preserves result');
    await el('edit').click();
    await el('remember').check();
    await submit();
    await el('delete').click();
    assert(await el('delete-cancel').evaluate(e=>e===document.activeElement), 'delete dialog focuses cancel');
    await capture('delete-dialog');
    await page.keyboard.press('Escape');
    assert(!!await saved() && !await el('delete-dialog').isVisible(), 'escape cancels deletion');
    await el('delete').click();
    await el('delete-confirm').click();
    assert(!await saved() && (await el('form-status').innerText()).includes('삭제했어요'), 'confirmed deletion clears stored profile');
    await capture('deleted-profile');
    await page.reload();
    assert(await el('year').inputValue()==='', 'deleted profile stays deleted after reload');
    await el('calendar').selectOption('lunar');
    await el('leap').check();
    await fillDate(2024,1,1);
    await submit();
    assert((await el('form-error').innerText()).includes('음력 날짜'), 'nonexistent leap month rejected');
    await fillDate(2020,4,1);
    await submit();
    assert((await el('profile-summary').innerText()).includes('윤달'), 'lunar leap date supported');
    await el('edit').click();
    await el('leap').uncheck();
    await submit();
    assert((await el('profile-summary').innerText()).startsWith('음력') && !(await el('profile-summary').innerText()).includes('윤달'), 'regular lunar date supported');
    await page.clock.setFixedTime(new Date('2026-11-08T23:59:59+09:00'));
    const before=await el('today-date').textContent();
    await page.clock.setFixedTime(new Date('2026-11-09T00:00:01+09:00'));
    await page.clock.runFor(30000);
    assert(before.startsWith('2026. 11. 08') && (await el('today-date').textContent()).startsWith('2026. 11. 09'), 'KST midnight triggers UI refresh within poll');
    assert((await el('chart-values').locator('.current time').getAttribute('datetime'))==='2026-11-09', 'midnight rolls chart date too');
    const standaloneRequests=[...new Set(requests)];
    assert(standaloneRequests.length===1 && standaloneRequests[0]===base+'/harujeom.html', 'only initial HTML document URL requested across runs');
    await context.setOffline(true);
    await el('edit').click();
    await el('demo').click();
    assert(Number(await score())>=0 && Number(await score())<=100, 'loaded standalone calculates with browser offline');
    await context.setOffline(false);
    await page.goto(base+'/qa-storage.html');
    const frame=page.frameLocator('iframe');
    for (const [id,value] of Object.entries({year:'2000',month:'5',day:'15',time:'09:30'})) await frame.locator('#'+id).fill(value);
    await frame.locator('#remember').check();
    await frame.locator('[type=submit]').click();
    assert((await frame.locator('#notice').innerText()).includes('저장소에 접근할 수 없어') && Number(await frame.locator('#score').innerText())>=0, 'blocked localStorage fallback and score');
    await capture('storage-restricted');
    await frame.locator('#delete').click();
    await frame.locator('#delete-confirm').click();
    assert((await frame.locator('#form-error').innerText()).includes('삭제에 실패'), 'storage deletion failure gets actionable message');
    const mobile=await context.browser().newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    try {
      const phone=await mobile.newPage();
      await phone.goto(base+'/harujeom.html');
      const demo=phone.locator('#demo');
      assert((await demo.boundingBox()).height>=44, 'mobile demo hit target height >=44px');
      await demo.tap();
      assert(await phone.locator('#dashboard').isVisible(), '390px touch emulation activates example');
    } finally {
      await mobile.close();
    }
    assert(errors.length===0, 'no console warnings/errors or uncaught page errors');
    return {status:'PASS',browser:context.browser().version(),checks,layout,standaloneRequests,errors};
  } catch (error) {
    return {status:'FAIL',failure:error.message,checks,layout,requests,errors};
  } finally {
    await context.setOffline(false);
    page.off('console',onConsole);
    page.off('pageerror',onError);
    page.off('request',onRequest);
  }
}
