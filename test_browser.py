"""Run with Python Playwright and Chromium. Optional first argument is a site URL."""
import shutil,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8765/'
with sync_playwright() as api:
    browser=api.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
    for width in (1320,375):
        page=browser.new_page(viewport=dict(width=width,height=820))
        page.set_default_timeout(4000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
        page.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
        page.on('dialog',lambda dialog:dialog.accept())
        page.goto(url,timeout=30000)
        ev=page.evaluate
        def click(selector):
            page.locator(selector).first.click()
            assert ev('document.documentElement.scrollWidth<=innerWidth')
        assert not errors,errors
        click('[onclick="resume()"]')
        assert page.locator('article').count()>0
        click('nav button:first-child')
        ev("localStorage.setItem('nda-official-v1','{}')")
        assert ev("""()=>{
          const seen=new Set()
          for(let i=0;i<6;i++){
            category(i)
            for(let j=0;j<topics().length;j++){
              openTopic(j)
              if(app.textContent.includes('undefined')||document.documentElement.scrollWidth>innerWidth)throw Error(topic)
              for(const el of app.querySelectorAll('article')){
                const id=Number(el.id.slice(1)), en=all[id-1], np=window.OFFICIAL_NEPALI[id]
                const fields=[el.querySelector('h3'),...el.querySelectorAll('.option > span:last-child')]
                fields.forEach((field,j)=>{
                  if(field.children[0].textContent!==np[j] || field.children[1].textContent!==[en.q,...en.options][j])throw Error(el.id+' pairing '+j)
                })
                if(Boolean(el.querySelector('.edition-note'))!==[322,453,454].includes(id))throw Error(el.id+' edition notice')
                seen.add(el.id)
                if(el.querySelectorAll('.option').length!==4||el.querySelectorAll('.option > span:last-child > [lang=ne] + [lang=en]').length!==4||!el.querySelector('h3 [lang=ne] + [lang=en]')||el.querySelector('.good,.bad,.feedback'))throw Error(el.id)
              }
            }
          }
          home('learn');return seen.size
        }""")==500
        click('.learning-card');click('.learning-card')
        first=ev('topic')
        click('.option')
        assert page.locator('.feedback').count()==1
        page.reload()
        click('[onclick="resume()"]')
        assert ev('topic')==first and page.locator('.feedback').count()==1
        assert ev("localStorage.getItem('nda-official-v1')")=='{}'
        click('nav button:nth-child(2)');click('.learning-card')
        for i in range(10):
            click('.option');click('#app .primary')
        assert page.locator('article').count()==10
        click('nav button:nth-child(3)');click('#app .primary')
        assert ev('round.every(weak)')
        click('nav button:last-child');click('#app .primary')
        assert ev("examMix.every((n,i)=>round.filter(q=>section(i).includes(q)).length===n)&&new Set(round).size===25")
        assert page.locator('#clock').is_visible()
        for i in range(16):
            page.locator('.option').nth(ev('(round[pos].answer+Number(pos===15))%4')).click()
            assert not page.locator('.good,.bad,.feedback').count()
            click('#app .primary')
        click('[onclick="submitExam()"]')
        assert 'Pass · 60/100' in page.locator('h2').first.inner_text()
        assert page.locator('.feedback').count()==25
        click('[onclick="retry()"]')
        assert ev('round.length===10 && !Object.keys(picks).length')
        click('nav button:last-child');click('#app .primary')
        ev('deadline=Date.now()-1')
        page.get_by_text('Fail · 0/100').wait_for()
        assert ev("""async()=>{const i=new Image();i.src='signs.webp';await i.decode();return i.width===1000&&i.height===900}""")
        assert not errors,errors
        print(width,'PASS: 500 cards, navigation, resume, practice, revision, mock, retry, timeout, no console errors',flush=True)
        page.close()
    browser.close()
