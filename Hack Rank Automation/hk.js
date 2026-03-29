const { error } = require('console');
const { timeout } = require('puppeteer');
const pippeteer = require('puppeteer');
const codeObj = require('./codes');

const loginLink = 'https://www.hackerrank.com/auth/login';

const email = 'v83390732@gmail.com';
const password = 'hesiuhusehkuhesegkuhsughkvjhuh';

let browserOpen = pippeteer.launch({
    headless: false,
    args: ['--start-maximized'],
    defaultViewport: null
})
let page;
browserOpen.then((browserObj) => {
    let browserOpenPromise = browserObj.newPage();
    return browserOpenPromise;
}).then((newTab) => {
    page = newTab;
    let hackerrankOpenPromise = newTab.goto(loginLink,{delay:6000})
    return hackerrankOpenPromise;

}).then(() => {
    let emailIsEntered = page.type('.c-imKhVI', email, { delay: 500 });
    return emailIsEntered;
}).then(() => {

    let passwordIsEntered = page.type('input[type="password"]', password, { delay: 500 });
    return passwordIsEntered;
}).then(() => {
    let enterWillBepressed = page.keyboard.press("Enter");
    return enterWillBepressed;
    // two option
    // let loginButtonClicked=page.click('.c-cUYkx.c-cUYkx-dshqME-variant-primary.c-cUYkx-fGHEql-isFullWidth-true.c-cUYkx-ABeol-size-large.hr-inline-flex.hr-justify-center.hr-align-center.hr-p-y-1');
    // return loginButtonClicked;
}).then(() => {
    // let clikced=page.click('.algorithms');
    // return clikced;
    let clickOnAlgoPromise = waitAddClick('.topic-name', page)
    return clickOnAlgoPromise;
}).then(() => {
    let getToWarmUp = waitAddClick('input[value="warmup"]', page);
    return getToWarmUp;
}).then(() => {
    return { timeout: 9000 };
}).then(() => {
    let allChallengesPromise = page.$$('.ui-btn.ui-btn-normal.primary-cta.ui-btn-line-primary.ui-btn-styled');
    return allChallengesPromise;
}).then((questionsArr) => {
    console.log('number of questions of arr', questionsArr.length);
    let questionWillBeSolved = questionSolver(page, questionsArr[3], codeObj.answers[3]);

    return questionWillBeSolved;
})
.catch((err) => {
    console.error("❌ ERROR: ", err);
});





function waitAddClick(selector, cPage) {
    return new Promise(function (res, rej) {
        if (!cPage) {
            return rej(new Error("cPage is undefined"));
        }

        cPage.waitForSelector(selector, { visible: true, timeout: 9000 })
            .then(() => cPage.click(selector))
            .then(() => res())
            .catch((err) => rej(err));
    });
}


// question solve
function questionSolver(page, question, answer) {
    return new Promise(function (res, rej) {
        let questionWillBeClicked = question.click();
        questionWillBeClicked.then(() => {
            let EditorInFocusPromise = waitAddClick('.code-editor-section.split', page);
            return EditorInFocusPromise;
        }).then(() => {
            return waitAddClick('.checkbox-input', page);
        }).then(() => {
            return page.waitForSelector('.ui-tooltip-wrapper textarea', {visible:true});
        }).then(() => {
            return page.type('.ui-tooltip-wrapper textarea', answer, { delay: 10 });
        }).then(() => {
            let ctrlIsPressed = page.keyboard.down('Control')
            return ctrlIsPressed;
        }).then(() => {
            let AisPressed = page.keyboard.press('A', { delay: 100 });
            return AisPressed;
        }).then(() => {
            let XisPressed = page.keyboard.press('X', { delay: 100 });
            return XisPressed;
        }).then(() => {
            let CtrilUnPressed = page.keyboard.up('Control');
            return CtrilUnPressed;
        })
            .then(() => {
                let mainEditorInFocus = waitAddClick('.code-editor-section.split', page);
                return mainEditorInFocus;
            }).then(() => {
                let ctrlIsPressed = page.keyboard.down('Control')
                return ctrlIsPressed;
            }).then(() => {
                let AisPressed = page.keyboard.press('A', { delay: 100 });
                return AisPressed;
            }).then(() => {
                let VisPressed = page.keyboard.press('V', { delay: 100 });
                return VisPressed;
            }).then(() => {
                let CtrilUnPressed = page.keyboard.up('Control');
                return CtrilUnPressed;
            }).then(() => {
                return page.click('.ui-btn.ui-btn-normal.ui-btn-primary.pull-right.hr-monaco-submit.ui-btn-styled', { delay: 50 });
            }).then(() => {
                res();
            }).catch(function (err) {
                rej(err);
            })
    })
}
