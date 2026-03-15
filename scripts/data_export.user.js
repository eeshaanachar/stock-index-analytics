// ==UserScript==
// @name         Nifty Historical Data Bulk Export
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Adds a button to export data 30 times automatically
// @match        https://www.niftyindices.com/reports/historical-data*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const sleep = ms => new Promise(r => setTimeout(r, ms));

    async function runExports() {

        const [start, end] = [...document.querySelectorAll('.dateHolder input')].slice(10);
        start.value = "01/01/1999";
        end.value = "12/31/1999";

        for (let i = 0; i < 30; i++) {

            [...document.querySelectorAll('.dateHolder input')]
                .slice(10)
                .forEach(input => {
                    const [m, d, y] = input.value.split('/');
                    input.value = `${m}/${d}/${Number(y) + 1}`;
                });

            document.querySelector('#submit_totalindexhistorical').click();
            await sleep(5000);

            document.querySelector('#exportTotalindex')?.click();
            console.log('Exported batch ' + i);
        }
    }

    function addButton() {
        const btn = document.createElement('button');
        btn.textContent = 'Export';
        btn.style.position = 'fixed';
        btn.style.bottom = '20px';
        btn.style.left = '20px';
        btn.style.zIndex = '9999';
        btn.style.padding = '10px 16px';
        btn.style.background = '#ff6600';
        btn.style.color = '#fff';
        btn.style.border = 'none';
        btn.style.borderRadius = '6px';
        btn.style.cursor = 'pointer';

        btn.onclick = runExports;
        document.body.appendChild(btn);
    }

    window.addEventListener('load', addButton);
})();
