import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';
const { name } = JSON.parse(fs.readFileSync('package.json','utf8'));
const [mode, dir, a, b] = process.argv.slice(2);
const base = `http://localhost:${process.env.HERO_PORT || 4173}/${name}/`;
fs.mkdirSync(dir,{recursive:true});
const browser = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:true, args:['--no-sandbox','--disable-dev-shm-usage','--ignore-certificate-errors','--use-angle=swiftshader','--enable-unsafe-swiftshader','--hide-scrollbars']});
const state = (frame) => {
  const t = frame / 24;
  const x = Math.min(1, Math.max(0,(t-3.2)/7.7));
  return [x * x * (3 - 2 * x), Math.min(t,2.6),t];
};
try {
  async function pageAt(lang,theme,w,h,q) {
    const page = await browser.newPage();
    await page.setViewport({width:w,height:h,deviceScaleFactor:1});
    page.on('pageerror', (e) => console.log('PAGE ERROR:', String(e)));
    await page.evaluateOnNewDocument((name, lang, theme) => {
      localStorage.setItem(`${name}:lang`,lang);
      localStorage.setItem(`${name}:theme`,theme);
    }, name, lang, theme);
    await page.goto(`${base}?cap=1&q=${q}`, {waitUntil:'domcontentloaded'});
    await page.waitForFunction(() => typeof window.__heroSetProgress === 'function' && document.querySelector('.light-hero__model .is-ready'));
    await page.evaluate(async () => { await Promise.race([document.fonts.ready,new Promise(r => setTimeout(r,4500))]); });
    return page;
  }
  if (mode === 'still') {
    const test = a ? JSON.parse(a) : [
      ['ar','light',1440,900,[0,.45,1]], ['en','light',1440,900,[0,.45,1]],
      ['ar','dark',1440,900,[0]], ['en','dark',1440,900,[0]],
      ['ar','light',390,844,[0,1]], ['en','light',390,844,[0]],
      ['ar','dark',390,844,[0]], ['en','dark',390,844,[0]],
    ];
    for (const [lang,theme,w,h,ps] of test) {
      const page = await pageAt(lang,theme,w,h,1);
      for (const p of ps) {
        await page.evaluate((p) => window.__heroSetProgress(p,3,0),p);
        await page.screenshot({path:`${dir}/${lang}-${theme}-${w}-p${String(p).replace('.','')}.png`});
      }
      console.log(lang,theme,w,h, await page.evaluate(() => ({scrollWidth:document.documentElement.scrollWidth, dir:document.documentElement.dir, theme:document.documentElement.dataset.theme, header:document.querySelector('.header').offsetHeight, copy:Math.round(document.querySelector('.light-hero__copy').getBoundingClientRect().bottom)})));
      await page.close();
    }
  } else if (mode === 'film') {
    const page = await pageAt('ar','light',1200,750,.66);
    for (let i=Number(a); i<Number(b); i++) {
      await page.evaluate((s) => window.__heroSetProgress(...s),state(i));
      await page.screenshot({type:'jpeg', quality:91, path:`${dir}/frame${String(i).padStart(4,'0')}.jpg`});
      if (i%48===0) console.log('frame', i);
    }
  }
} finally { await browser.close(); }
