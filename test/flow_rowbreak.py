from playwright.sync_api import expect

def run(p,narrow,snap,out):
    el=p.locator
    click=lambda q: el(q).click()
    def still(key):
        p.evaluate("window.scrollTo(0,0)")
        snap(key)
    expect(el('#n')).to_have_text('30')
    still('step1')
    el('#split').press('End')
    expect(el('#n')).to_have_text('54')
    still('step2')
    last=el('#rmse').inner_text()
    el('#penalty').press('End')
    assert last!=el('#rmse').inner_text()
    still('step3')
    with p.expect_download() as transfer:
        click('#download')
    assert transfer.value.suggested_filename=='rowbreak.json'
