/* ═══════════════════════════════════════════════════════════════
   JOULE SPACES THEME — layout restructure, chat chrome, color remap
═══════════════════════════════════════════════════════════════ */
(function jouleSpacesTheme(){
  'use strict';
  document.body.classList.add('light');

  const ICON = {
    chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 5h16v10H9l-5 4z"/><path d="M8 9h8M8 12h5"/></svg>`,
    space: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>`,
    agents: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="4.5" r="1.8"/><circle cx="12" cy="19.5" r="1.8"/><circle cx="4.5" cy="8.2" r="1.8"/><circle cx="19.5" cy="8.2" r="1.8"/><circle cx="4.5" cy="15.8" r="1.8"/><circle cx="19.5" cy="15.8" r="1.8"/></svg>`,
    doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>`,
    up: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M7 11v9H4v-9zM7 11l4-8c1.5 0 2.5 1 2.2 2.6L12.6 9H19a2 2 0 0 1 2 2.3l-1.2 6.6A2.5 2.5 0 0 1 17.3 20H7"/></svg>`,
    down: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M7 13V4H4v9zM7 13l4 8c1.5 0 2.5-1 2.2-2.6L12.6 15H19a2 2 0 0 0 2-2.3l-1.2-6.6A2.5 2.5 0 0 0 17.3 4H7"/></svg>`,
    redo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/></svg>`,
    bulb: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>`
  };

  /* 레일 아이콘: 사용자가 준 Joule 스크린샷에서 잘라낸 이미지(2x). 검은 아이콘은 마스크로 써서 currentColor 를 따른다. */
  const RAIL = {
    logo: `<img class="j-rail-logo-img" alt="" width="39" height="38" src="data:image/png;base64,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">`,
    chat: `<span class="j-rail-ico" style="width:24px;height:22.9px;-webkit-mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAArCAYAAADsQwGHAAAFaUlEQVR42uWZyW8cRRTGfzPdExMn8RJEMGCyYBICxkBiEUBiiUDJAYGCgAMgceLEv4E4cueAxAEOHAFBWBWzKOwEyQ4kxHHs4ATIGIPX2B7PTDeXr9BTq3qmZ8ZhESWVPO6u7vrq1fe+9141/HtaTj3TwLSWV7cvi9cQZAxUUoBHtR4Ma9xrA9YBBSDQJNEagq4AC0DVY6yGQfcBtwH7gCsFPkyxTCttDhgGvtBfshomTKywHRgEngAeFOBL2b4Vht/Uy1lAB+b3RuAG4EngqTrUWat2NbABKAHngcUsD1lgm4A9wG5zbRI4qtXnEotMtkjbm084bWycLAZWgb3Arbp+C3AW+BT4tVHQ7UA/cK259gnwoibLGUBpoCOzsCihFM7BVoDHtLN9QDcwoPlpFHQIdJiHLwLjwAlNmsVJ3MLc2LxZQGCc+SQwKtCIIvlmQOfkeAUzUUmyFADrga46uusotALMiwoVj76XEkoU6jkXD7qMwkT1JC8029tmrNYN9ALbMgSZEPgDOAcUtehkWycjWGqFsng7sFPXzwKzwJKdM/RYy62sqt/twDPAAYGO69CjDEwBp+QPw4kAkjfvd62svgd4GrhRO34OeEVi8JfVw5Rttn8Lesn+rLmBpLMTeE0gqx7DRB7p7ZKyDOr/OySFM8A3olVN8tvcY0kPNtLKNbhfTezYZZprBbiQuHcAuNcGujBDMrUIvAQcFucCk9jEHkCxJp8Fvk8J/QXxOkmZEeAF7cLDurYF6LFYwzpqEMtiZ4Df5ZBxjfG+iHeNFrgsXhY9Ou78p6gxo3LmzaJZh6VmWCcLc169VVy70yNXybQyr90Ite2hrp8HjgFvSwqXExJYNYtfNvdDo2J1QUcmUj4KHFS0rNawtg+4o9OCrDZk7qXtUtxsPu1AOPW4q8XkqFuLdgsJmn1Rvs6CAln2a+DLFkGflGavtFpM1HPESNz6SEK/wzhNI7VfXo41Lj5HNSSxJdAu1SwB36k32wrGIcsZkq98K5YOJOqrLRa15USYd8qStQCO00CXgWl5eYf6PuBxUcLlB8eAnwXgemC7wm+YEuZjU0RUZYB75NyuFRuhiwW9Is5dUEBAUWmXtmtVwv+col1Bk7sxGxPppQ0cFdGsJB+5SUZBQWs0oduZQc8BRwRgMJH82PYAcIUyvvslhetboM4I8KEMYdOHXNrZTGhuLCtcDwGXKwJukQXtg/uV7+5SPZk3FUnOc1LkOzkqq0gYB96Rky/U4HHOF8bdpBW95AfgEW1jL3CfecHt6rYNqzyLajhTwfB6FhgD3gWOA794AMdpp2E+9VhRnvC6rN6jxGXAM3YUeB/4TDpc9UySS9SOq7L0RVXfc4lxroLZYPCUrEF8oKvaunmTGk55xi0K8BGNzZv6MgnYgXZJ2JQUY1E72adUNZAU9ivsO0edtgbJciBT9TjaLPAq8JYs9SxwtySwnuZOAi8Db4oiDwHPK5nyBZUJcT9qBHSccJIZpZdvAD+KPv0ZADvLbwMOydlHpEbdKePdbh4VTTKDLssxdwBXCfBh4CvxslN8ntIpVdrCQ1Ot7AWukxPuToxdEO8ntaiPlWxlOp+25f6AJukBPte2OgfqlJpsl36n1YSbJJWHauj6aVXfE8BPAj6tGpVGLT0mS3Yo25s395ckeRPG431hvE2RdkxyerNn7BngAwGdyXpYk7a1c+q+A++KOarNklMfl8r0ek6siqJipVYKHDTxyaHVTxbL8oGiTkztweMJ4D2TnDVVbq11q6qf0gI2K+HaaaS0VO+LQ8A/00ri7Li4PiBfGdLxctzs161L3UKpyFYVvKsCfpr/SAsaOZ/+O0H9v9uf1Tycy6PZ0dMAAAAASUVORK5CYII=);mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAArCAYAAADsQwGHAAAFaUlEQVR42uWZyW8cRRTGfzPdExMn8RJEMGCyYBICxkBiEUBiiUDJAYGCgAMgceLEv4E4cueAxAEOHAFBWBWzKOwEyQ4kxHHs4ATIGIPX2B7PTDeXr9BTq3qmZ8ZhESWVPO6u7vrq1fe+9141/HtaTj3TwLSWV7cvi9cQZAxUUoBHtR4Ma9xrA9YBBSDQJNEagq4AC0DVY6yGQfcBtwH7gCsFPkyxTCttDhgGvtBfshomTKywHRgEngAeFOBL2b4Vht/Uy1lAB+b3RuAG4EngqTrUWat2NbABKAHngcUsD1lgm4A9wG5zbRI4qtXnEotMtkjbm084bWycLAZWgb3Arbp+C3AW+BT4tVHQ7UA/cK259gnwoibLGUBpoCOzsCihFM7BVoDHtLN9QDcwoPlpFHQIdJiHLwLjwAlNmsVJ3MLc2LxZQGCc+SQwKtCIIvlmQOfkeAUzUUmyFADrga46uusotALMiwoVj76XEkoU6jkXD7qMwkT1JC8029tmrNYN9ALbMgSZEPgDOAcUtehkWycjWGqFsng7sFPXzwKzwJKdM/RYy62sqt/twDPAAYGO69CjDEwBp+QPw4kAkjfvd62svgd4GrhRO34OeEVi8JfVw5Rttn8Lesn+rLmBpLMTeE0gqx7DRB7p7ZKyDOr/OySFM8A3olVN8tvcY0kPNtLKNbhfTezYZZprBbiQuHcAuNcGujBDMrUIvAQcFucCk9jEHkCxJp8Fvk8J/QXxOkmZEeAF7cLDurYF6LFYwzpqEMtiZ4Df5ZBxjfG+iHeNFrgsXhY9Ou78p6gxo3LmzaJZh6VmWCcLc169VVy70yNXybQyr90Ite2hrp8HjgFvSwqXExJYNYtfNvdDo2J1QUcmUj4KHFS0rNawtg+4o9OCrDZk7qXtUtxsPu1AOPW4q8XkqFuLdgsJmn1Rvs6CAln2a+DLFkGflGavtFpM1HPESNz6SEK/wzhNI7VfXo41Lj5HNSSxJdAu1SwB36k32wrGIcsZkq98K5YOJOqrLRa15USYd8qStQCO00CXgWl5eYf6PuBxUcLlB8eAnwXgemC7wm+YEuZjU0RUZYB75NyuFRuhiwW9Is5dUEBAUWmXtmtVwv+col1Bk7sxGxPppQ0cFdGsJB+5SUZBQWs0oduZQc8BRwRgMJH82PYAcIUyvvslhetboM4I8KEMYdOHXNrZTGhuLCtcDwGXKwJukQXtg/uV7+5SPZk3FUnOc1LkOzkqq0gYB96Rky/U4HHOF8bdpBW95AfgEW1jL3CfecHt6rYNqzyLajhTwfB6FhgD3gWOA794AMdpp2E+9VhRnvC6rN6jxGXAM3YUeB/4TDpc9UySS9SOq7L0RVXfc4lxroLZYPCUrEF8oKvaunmTGk55xi0K8BGNzZv6MgnYgXZJ2JQUY1E72adUNZAU9ivsO0edtgbJciBT9TjaLPAq8JYs9SxwtySwnuZOAi8Db4oiDwHPK5nyBZUJcT9qBHSccJIZpZdvAD+KPv0ZADvLbwMOydlHpEbdKePdbh4VTTKDLssxdwBXCfBh4CvxslN8ntIpVdrCQ1Ot7AWukxPuToxdEO8ntaiPlWxlOp+25f6AJukBPte2OgfqlJpsl36n1YSbJJWHauj6aVXfE8BPAj6tGpVGLT0mS3Yo25s395ckeRPG431hvE2RdkxyerNn7BngAwGdyXpYk7a1c+q+A++KOarNklMfl8r0ek6siqJipVYKHDTxyaHVTxbL8oGiTkztweMJ4D2TnDVVbq11q6qf0gI2K+HaaaS0VO+LQ8A/00ri7Li4PiBfGdLxctzs161L3UKpyFYVvKsCfpr/SAsaOZ/+O0H9v9uf1Tycy6PZ0dMAAAAASUVORK5CYII=)"></span>`,
    spaceOn: `<img class="j-rail-img" alt="" width="21.3" height="22.4" src="data:image/png;base64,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">`,
    space: `<span class="j-rail-ico" style="width:22px;height:22px;-webkit-mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAYAAAAehFoBAAABPElEQVR42u1ZwQ3DMAikXY3dbqsMQJdyP6mUSinGNsakCpKlqg98OvBxdojuuOMrHs75+LC2/b/t8DtNgIiEiIqykAEoV0CmAc4GRmugObL8GhjZ1/I24YHNEQm8Vn5pKC9mg4YT0BC2ZTIbNTJcwMqE041R0L8S8ALlkR52I4UeNcBnXqJM9hu1UPd/nkjYMV5XcHCZWqL0KgQWEGXel4Nnv6bHZmXiiqgjYORzpNkZmaJDwwnOhpxnGnw4GvJWww/PUVkM/f25iMJQ/mHQMCTAwPWoJR/3HAjtEPQA1/JJj/lpnTQw9qf19DftzwNGGifgpUOmpLUtIn2wRfbSeglcxUtoGu3iJRD0fIA013FDbp75NIWVrPZqLQJfj9zZRqPpCbmCeXgJIcr36h5a/lm+mbJ/51jO6B1/HW9xuRTFTyb5owAAAABJRU5ErkJggg==);mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAYAAAAehFoBAAABPElEQVR42u1ZwQ3DMAikXY3dbqsMQJdyP6mUSinGNsakCpKlqg98OvBxdojuuOMrHs75+LC2/b/t8DtNgIiEiIqykAEoV0CmAc4GRmugObL8GhjZ1/I24YHNEQm8Vn5pKC9mg4YT0BC2ZTIbNTJcwMqE041R0L8S8ALlkR52I4UeNcBnXqJM9hu1UPd/nkjYMV5XcHCZWqL0KgQWEGXel4Nnv6bHZmXiiqgjYORzpNkZmaJDwwnOhpxnGnw4GvJWww/PUVkM/f25iMJQ/mHQMCTAwPWoJR/3HAjtEPQA1/JJj/lpnTQw9qf19DftzwNGGifgpUOmpLUtIn2wRfbSeglcxUtoGu3iJRD0fIA013FDbp75NIWVrPZqLQJfj9zZRqPpCbmCeXgJIcr36h5a/lm+mbJ/51jO6B1/HW9xuRTFTyb5owAAAABJRU5ErkJggg==)"></span>`,
    agents: `<span class="j-rail-ico" style="width:20.5px;height:23px;-webkit-mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAuCAYAAAC1ZTBOAAABcElEQVR42u2Y0W2GMAyEr6gz0QHSpX4GOJYqA5il6AtUCBGS2E7EX2EpDwgIHxd8NgGeeEIVAYCsg3cEJIDlZPDOcLeA3ZZ2KRxsCbgYRrjjUm9DasLIxVKFDFiJqBc8nICRbypkXpuCM32vOUnBxIsxsSqm5GKlbHWdt0bGinJON0ippKQLpCj8ji0hmZF4HrBqSBZUIhpBVZCisCwx2JEKkoYmgwo1/6I73PgBYCxIhD7z2leBE4wrRxQSAIZCWK/Y4Ibjie7iplawUThtH2mpJOpWrTt5cMznpsZdfzK7WdBneirJUgsSx+qRmuvMzop8khmgYqjx9DJzzcOCsbl2qTjaBsNccSyWlHKB4GVBmv6Qmcuq/iv8dPC1107B6eR3d6vvs5eSowH0Z6eYrMe9cr75SsnhoE5p9AawvVDDXbugGcC3pgtqBToC+Io5Qyq7a6saVe/tW7WrsLZqE/BsR7/3xn4MVlpvOz/xb+IXIpXQEnBpuR4AAAAASUVORK5CYII=);mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAuCAYAAAC1ZTBOAAABcElEQVR42u2Y0W2GMAyEr6gz0QHSpX4GOJYqA5il6AtUCBGS2E7EX2EpDwgIHxd8NgGeeEIVAYCsg3cEJIDlZPDOcLeA3ZZ2KRxsCbgYRrjjUm9DasLIxVKFDFiJqBc8nICRbypkXpuCM32vOUnBxIsxsSqm5GKlbHWdt0bGinJON0ippKQLpCj8ji0hmZF4HrBqSBZUIhpBVZCisCwx2JEKkoYmgwo1/6I73PgBYCxIhD7z2leBE4wrRxQSAIZCWK/Y4Ibjie7iplawUThtH2mpJOpWrTt5cMznpsZdfzK7WdBneirJUgsSx+qRmuvMzop8khmgYqjx9DJzzcOCsbl2qTjaBsNccSyWlHKB4GVBmv6Qmcuq/iv8dPC1107B6eR3d6vvs5eSowH0Z6eYrMe9cr75SsnhoE5p9AawvVDDXbugGcC3pgtqBToC+Io5Qyq7a6saVe/tW7WrsLZqE/BsR7/3xn4MVlpvOz/xb+IXIpXQEnBpuR4AAAAASUVORK5CYII=)"></span>`,
    panel: `<span class="j-rail-ico" style="width:23px;height:21px;-webkit-mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAxElEQVR42u2Z0QnCMBRFb4szuYAu1Q6QqXSAuJT+WNGQ2pdGEh+cA49CkpJDmlC4kQBMDIYxp+TZguuzdhEk3TtXKJWOfyC9VPS00pvyQ0Z6Stpukuak7bLRX8NyllKP87d9H4x7bNenrDxjsWRvq6N40TzWga3EVxdy9PoDQhxxxBFHHHHEEUccccQRRxzxVriJJ0ZDKNOLkElwXxySzlmf8dq09qLysdkvpY+ek9riuNllzOwi2LdepbS+RlHNVQrAGw9YuRCWMTFHfgAAAABJRU5ErkJggg==);mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAxElEQVR42u2Z0QnCMBRFb4szuYAu1Q6QqXSAuJT+WNGQ2pdGEh+cA49CkpJDmlC4kQBMDIYxp+TZguuzdhEk3TtXKJWOfyC9VPS00pvyQ0Z6Stpukuak7bLRX8NyllKP87d9H4x7bNenrDxjsWRvq6N40TzWga3EVxdy9PoDQhxxxBFHHHHEEUccccQRRxzxVriJJ0ZDKNOLkElwXxySzlmf8dq09qLysdkvpY+ek9riuNllzOwi2LdepbS+RlHNVQrAGw9YuRCWMTFHfgAAAABJRU5ErkJggg==)"></span>`,
    focus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path class="j-focus-out" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><path class="j-focus-in" d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>`,
    guide: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11.5V5a1.5 1.5 0 0 1 3 0v5.5M12 10V8.5a1.5 1.5 0 0 1 3 0V11M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.6-2.2L4.2 15.3a1.6 1.6 0 0 1 2.4-2.1L9 15"/><path class="j-guide-slash" d="M3 3l18 18"/></svg>`
  };

  /* home: 까만 아이콘만 · agent(데모 화면): Spaces 선택 상태(보라 아이콘 + 연보라 배경) */
  function rail(mode) {
    const nav = document.createElement('nav');
    nav.className = 'j-rail';
    nav.innerHTML = `
      <div class="j-rail-logo" title="홈" onclick="router.go('home')">${RAIL.logo}</div>
      <div class="j-rail-spacer"></div>
      <div class="j-rail-group">
        <div class="j-rail-btn" title="Chat">${RAIL.chat}</div>
        <div class="j-rail-btn ${mode === 'agent' ? 'on' : ''}" title="Spaces" onclick="router.go('home')">${mode === 'agent' ? RAIL.spaceOn : RAIL.space}</div>
      </div>
      <div class="j-rail-spacer"></div>
      <div class="j-rail-group">
        <div class="j-rail-btn" title="Agents">${RAIL.agents}</div>
        <div class="j-rail-btn j-guide-btn" onclick="toggleTouchGuide()">${RAIL.guide}</div>
        <div class="j-rail-btn j-focus-btn" onclick="toggleImmersive()">${RAIL.focus}</div>
        <div class="j-rail-avatar" title="김재형">JK</div>
        <div class="j-rail-btn" title="사이드바">${RAIL.panel}</div>
      </div>`;
    return nav;
  }

  /* ── Home: rail + canvas ── */
  const home = document.getElementById('home');
  if (home && !home.classList.contains('j-shell')) {
    const canvas = document.createElement('div');
    canvas.className = 'j-canvas';
    while (home.firstChild) canvas.appendChild(home.firstChild);
    home.appendChild(rail('home'));
    home.appendChild(canvas);
    home.classList.add('j-shell');
    canvas.style.marginRight = '10px';
  }

  /* ── Agent pages: rail | canvas(header, flow, result, arch) | chat ── */
  document.querySelectorAll('section.page').forEach(sec => {
    if (!sec.querySelector(':scope > .demo-area .joule-panel')) return;
    if (sec.classList.contains('j-shell')) return;
    const header = sec.querySelector(':scope > .page-header');
    const flow   = sec.querySelector(':scope > .process-flow-bar');
    const area   = sec.querySelector(':scope > .demo-area');
    const arch   = sec.querySelector(':scope > .arch-section');
    const panel  = area && area.querySelector('.joule-panel');
    const result = area && area.querySelector('.result-panel');
    if (!header || !panel || !result) return;

    // toolbar doc chip + "refreshed" label in title row
    const title = header.querySelector('.agent-title');
    const numEl = title && title.querySelector('.agent-num');
    const plainTitle = title ? title.textContent.slice(numEl ? numEl.textContent.length : 0).trim() : '';
    const chip = document.createElement('span');
    chip.className = 'j-doc-chip';
    chip.innerHTML = `${ICON.doc}<span>${plainTitle}</span>`;
    header.insertBefore(chip, header.querySelector('.demo-controls'));
    if (title) {
      const r = document.createElement('span');
      r.className = 'j-refreshed';
      r.textContent = '방금 업데이트됨';
      title.appendChild(r);
    }

    // chat header → title + icons
    const ph = panel.querySelector('.joule-panel-header');
    const sub = ph && ph.querySelector('p');
    const agentName = sub ? sub.textContent.split('·')[0].trim() : 'Joule';
    if (ph) ph.innerHTML = `<span class="j-chat-title">${plainTitle}</span><span class="j-chat-icons"><span>⋯</span><span>✕</span></span>`;

    // message input box
    const input = document.createElement('div');
    input.className = 'j-input';
    input.innerHTML = `
      <div class="j-input-ph">Message Joule...</div>
      <div class="j-input-bar">
        <span class="j-ib">＋</span><span class="j-ib">@</span><span class="j-ib on">☰</span>
        <span class="j-tag j-tag-pink">@ ${agentName} <i>✕</i></span>
        <span class="j-tag j-tag-lilac">◈ Space <i>✕</i></span>
        <span class="j-send"></span>
      </div>`;
    panel.appendChild(input);

    const canvas = document.createElement('div');
    canvas.className = 'j-canvas';
    [header, flow, result, arch].forEach(el => el && canvas.appendChild(el));
    sec.innerHTML = '';
    sec.appendChild(rail('agent'));
    sec.appendChild(canvas);
    sec.appendChild(panel);
    sec.classList.add('j-shell');
  });

  if (typeof touchGuide !== 'undefined') touchGuide.syncButtons();

  /* ── 집중 모드: 에이전트 화면의 툴바·제목·단계 칩을 숨겨 대화와 결과만 보이게 (Space/→ 로 계속 진행) ── */
  function setImmersive(on) {
    document.documentElement.classList.toggle('j-immersive', on);
    try { localStorage.setItem('immersive', on ? 'on' : 'off'); } catch(e) {}
    document.querySelectorAll('.j-focus-btn').forEach(b => {
      b.classList.toggle('on', on);
      b.title = on ? '집중 모드 끄기 (헤더 보이기)' : '집중 모드 켜기 (헤더 숨기기)';
    });
  }
  window.toggleImmersive = () => setImmersive(!document.documentElement.classList.contains('j-immersive'));
  setImmersive((() => { try { return localStorage.getItem('immersive') !== 'off'; } catch(e) { return true; } })());  /* 기본 켜짐 */

  /* ── AI message chrome: action icons + sources ── */
  if (typeof DemoPlayer !== 'undefined' && !DemoPlayer.prototype._jWrapped) {
    const origAddMsg = DemoPlayer.prototype.addMsg;
    let srcSeed = 0;
    DemoPlayer.prototype.addMsg = function(type, html, cb) {
      const wrap = origAddMsg.call(this, type, html, cb);
      if (wrap && type === 'ai') {
        const bubble = wrap.querySelector('.bubble');
        const col = document.createElement('div');
        col.className = 'j-msg-col';
        bubble.replaceWith(col);
        col.appendChild(bubble);
        const n = 2 + (srcSeed++ % 4);
        const act = document.createElement('div');
        act.className = 'j-msg-actions';
        act.innerHTML = `${ICON.copy}${ICON.up}${ICON.down}${ICON.redo}${ICON.bulb}<span class="j-sources">Sources <b>${n}</b></span>`;
        col.appendChild(act);
        const chat = this.chat(); if (chat) chat.scrollTop = chat.scrollHeight;
      }
      return wrap;
    };
    DemoPlayer.prototype._jWrapped = true;
  }

  /* ── Color remap: legacy dark-theme neon → Horizon palette ── */
  const MAP = {
    '#ff4444':'#AA0808','#ff6464':'#AA0808','#ff6666':'#AA0808','#ff6b6b':'#AA0808',
    '#ff9a3c':'#C35500','#ffb86c':'#C35500','#ff8c00':'#E76500',
    '#5aafff':'#0064D9','#7ac0ff':'#0064D9','#7ec8ff':'#0064D9','#2196f3':'#0064D9',
    '#4cde72':'#256F3A','#5de080':'#256F3A',
    '#a78bfa':'#5D36FF','#b39dff':'#5D36FF','#c4b5fd':'#C9BDFF',
    '#bb0000':'#D20A0A','#e9730c':'#E76500','#0070f2':'#0064D9',
    '#7c3aed':'#5D36FF','#7c4dff':'#5D36FF','#6d28d9':'#4A2BD9','#a855f7':'#7858FF',
    '#00e5d1':'#0064D9','#00e5c9':'#0064D9','#0ec4d1':'#0064D9',
    '#2e4a6a':'#A9B4BE','#5a7a9a':'#758CA4','#8090a0':'#758CA4'
  };
  const HEX = /#[0-9a-fA-F]{6}\b/g;
  const swap = s => s.replace(HEX, h => MAP[h.toLowerCase()] || h);
  const SKIP = '#arch-modal, .arch-svg-wrap, .j-rail';
  function remapEl(el) {
    if (!el || el.nodeType !== 1 || el.closest(SKIP)) return;
    for (const a of ['style','fill','stroke']) {
      const v = el.getAttribute(a);
      if (v && HEX.test(v)) { HEX.lastIndex = 0; const nv = swap(v); if (nv !== v) el.setAttribute(a, nv); }
      HEX.lastIndex = 0;
    }
  }
  function remapTree(root) {
    remapEl(root);
    if (root.querySelectorAll) root.querySelectorAll('[style],[fill],[stroke]').forEach(remapEl);
  }
  remapTree(document.body);
  new MutationObserver(muts => {
    muts.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) remapTree(n); }));
  }).observe(document.body, { childList: true, subtree: true });
})();
