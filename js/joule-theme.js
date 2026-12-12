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
    chat: `<img class="j-rail-img" alt="" width="24" height="23" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAuCAYAAABu3ppsAAAHHElEQVR42u1ZTaxdVRX+vrX3uQ/yME6UJkUjDIwBfQnBBHixlIKaMHDgQKPBkamJY3RUWtpKfyAOiIRqJMGJI5SpCBpKQQw1GhUFYqRpkD5oy09Ufnxt3z17fw723ufnvvva016ivKQ72W+f9fY55661vrW+tc45/PdbAet5GNb5uGjA/3v4tTYObF3abAp30gxGbKYBZpQRMCOSDPTl/r4zwEjRQUbQjAARzQgzeHMwGO4BgFvuuPzuCzGA05L4wNZjuyjcBSDQoKwozaisaFdxmYGOAI2RlhQ1Qh1DyCSL+TozwByMpAcAQnff/J3L98xswIGtr+yNAdvNAIIhKZQ8aQZkBacgkZQqSNBg2ZBoBtKY74OQr2NZKUgEAX7+ljs+8vRMOSDCJCAKEOHSOTQRrpXTcZYdwAkZPp9n6ZjlOhNQCajyOT5fDwrKqM+WA6eXsc1Z+iVIkAFCkTGbDICcCAEBTGeOKY1nNiBGIv2GGoiErIgAREIAYt6wiOFyTGEnATHmECgxIBjAz0kCwOafnLT4XAaEoEZ9NWYIEiARll1JMe3m+7P8JSAIhrQvZgTyvpTuZcbmvgQAKSLoTPodTaC1tiGrciCKiDFNRSLG5K1043Qc87HycczHmthT57oBchThYhA+9aUH5mIUYhAU1Rg+EIEcu8VTGYYrrh5h8avz+Ng11aDYfP1IjRceP4U3j457ucCicEc2Q8UEnt+08Ig+ig24aeGRAu0+CvHZv31t5zAEYpmEChoibvzKcOUBYMMnPT5z26WrEOohoHaCqEA65khjDiEK20HsWLzmZ98bZkAAQswzADGqyYvzH0Is98gzRiFGJDkUZ6XfiFKlHPJ5RZEh7Fy8+uEt55UD3fnMw//B0ovDWe7kS2M89+jp1d6ellMxEUST0Fy1JsqQ7RzEQulmyrmQ5st/WcGxF1ZSC+ES/TlLMJu17QEJmOu1GqvqgnVoji2NNh7nGivAOKgOgInvSaQAZirRjBmzWHBNypfKDeW6EafVAQ6qG43n1a5KlToA2HRuBPINS3AVtrhyocKWb8zjEwvVTO3v60fGeP7x04mdkl8gEIa2/nQ9DwImBICRYhjAQn3+L/LNt8+ufGKnCgu3XbpGXcio5yAwI7y5MuXNYWAOAC57QZ31/RuJkVbXhbYyk4RLLW2u+iCjaRgCYstG2TsHf7qMl/86nln1ky+N8edfnFobAQDODN45eOdQuXRcmUPljYNyAJgoMgKO/GmMo8+9DTOlJy3LbETAOcBMmY3Q7jcsxYapCmvRmHqmia7VmU1MArJ8Hs+zG53GRkVWZiNTJrdOBwm23eyU7lMiENE0esVJEuCdaxR3ZnDMISSKooZ3oyX28zXFQyrsJPUQ6iOmTu6U7rOPbCOzXyccmZRnUt5ZY0DJhbMb4Ed2OIy12PC9TZYPta0zuq30JEICYuJATtaJnsxe3WgRaCdFUGDjvbOHUOqBmvZVred6csegntzxdAtD+4RX9pljWqaMAPH8P46nBLbEPmXNBgxDgHJ3RYUnIPQrb4l1Y67EXQwmkMhSyp28oYxELxfSfnGuMbOPWVMDHAnIlJ6Zee5u9MHDGw7OjXRvCAmJEJTnpLzW/9tOdtr1MXek5f9Jjnhx6QT+/tobEznAjAjpXAqnQS+2Hjx8xbZvL74GEapXuK3v4Y7Hp7FT8fg5EDMD3nrnPdCAo2+8iX+9twzv2sRdnQNc/UZgrRdb08a3rn9Vic8n+T7Jr767hGNvL6E8kk+uJOHNpvK8y6Hipu4bKNYUAuXqHx+64bJBrxandqm9x3dlxxIifrMy/8+P4x1c1e0iy+ouUPFUB7o5MKCVWGucNdbdmXtPnlg+rvYJqln7CtvUGF9L8V4OmMEb9l+wAbHTH5VeKQRKxn33PXrVY5T2dbpjUYgQxxTrtFpNcQzZ2Jtrep1mWstA3gyUrZSJZnVhBgSy5zsMA2LvA4c27jASxzbOP0noHrWP5IFigFCnlTXFODdyFcW66+0mN9rKOyYYGVlDrE2sLdr++5+47vsXnMRf//RxOZeIwDmg8njmod9v3FxeRCkKX7zyl3PLly1vJwRG+y7E2E3c+fnRPMV65M0BFuZGrjIS3jlYTnJFrmTUAmWHKvMOwP77D1777ODX69PGN2888cdT7+o65m70kpG/9aE/bDjUrdLtc3T7enDaC6nbb3pq92jEXQYG750rFdfEGmBA4JkfPXn9h9/nLzQ8WJ7QLpnzXyjKl3rQtM2OcN7gPOE84StbNX/+u1t3w2xX5RwpG6fYd3Dm5GkyuDDTB47/1di65bc75ub8Hop15c1TVqeccfV9v7r2Qx/4b2Q/eWrTXoo7vXdMjMOVsq6bj3w//PUNeyjuzolbZ7qt19VXyh889tm9jNxD2YpF9zTj6MvrIgcufie+aMAHYPwXzsLFCZetIgUAAAAASUVORK5CYII=">`,
    space: `<span class="j-rail-ico" style="width:22px;height:22px;-webkit-mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAYAAAAehFoBAAABPElEQVR42u1ZwQ3DMAikXY3dbqsMQJdyP6mUSinGNsakCpKlqg98OvBxdojuuOMrHs75+LC2/b/t8DtNgIiEiIqykAEoV0CmAc4GRmugObL8GhjZ1/I24YHNEQm8Vn5pKC9mg4YT0BC2ZTIbNTJcwMqE041R0L8S8ALlkR52I4UeNcBnXqJM9hu1UPd/nkjYMV5XcHCZWqL0KgQWEGXel4Nnv6bHZmXiiqgjYORzpNkZmaJDwwnOhpxnGnw4GvJWww/PUVkM/f25iMJQ/mHQMCTAwPWoJR/3HAjtEPQA1/JJj/lpnTQw9qf19DftzwNGGifgpUOmpLUtIn2wRfbSeglcxUtoGu3iJRD0fIA013FDbp75NIWVrPZqLQJfj9zZRqPpCbmCeXgJIcr36h5a/lm+mbJ/51jO6B1/HW9xuRTFTyb5owAAAABJRU5ErkJggg==);mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAYAAAAehFoBAAABPElEQVR42u1ZwQ3DMAikXY3dbqsMQJdyP6mUSinGNsakCpKlqg98OvBxdojuuOMrHs75+LC2/b/t8DtNgIiEiIqykAEoV0CmAc4GRmugObL8GhjZ1/I24YHNEQm8Vn5pKC9mg4YT0BC2ZTIbNTJcwMqE041R0L8S8ALlkR52I4UeNcBnXqJM9hu1UPd/nkjYMV5XcHCZWqL0KgQWEGXel4Nnv6bHZmXiiqgjYORzpNkZmaJDwwnOhpxnGnw4GvJWww/PUVkM/f25iMJQ/mHQMCTAwPWoJR/3HAjtEPQA1/JJj/lpnTQw9qf19DftzwNGGifgpUOmpLUtIn2wRfbSeglcxUtoGu3iJRD0fIA013FDbp75NIWVrPZqLQJfj9zZRqPpCbmCeXgJIcr36h5a/lm+mbJ/51jO6B1/HW9xuRTFTyb5owAAAABJRU5ErkJggg==)"></span>`,
    agents: `<span class="j-rail-ico" style="width:20.5px;height:23px;-webkit-mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAuCAYAAAC1ZTBOAAABcElEQVR42u2Y0W2GMAyEr6gz0QHSpX4GOJYqA5il6AtUCBGS2E7EX2EpDwgIHxd8NgGeeEIVAYCsg3cEJIDlZPDOcLeA3ZZ2KRxsCbgYRrjjUm9DasLIxVKFDFiJqBc8nICRbypkXpuCM32vOUnBxIsxsSqm5GKlbHWdt0bGinJON0ippKQLpCj8ji0hmZF4HrBqSBZUIhpBVZCisCwx2JEKkoYmgwo1/6I73PgBYCxIhD7z2leBE4wrRxQSAIZCWK/Y4Ibjie7iplawUThtH2mpJOpWrTt5cMznpsZdfzK7WdBneirJUgsSx+qRmuvMzop8khmgYqjx9DJzzcOCsbl2qTjaBsNccSyWlHKB4GVBmv6Qmcuq/iv8dPC1107B6eR3d6vvs5eSowH0Z6eYrMe9cr75SsnhoE5p9AawvVDDXbugGcC3pgtqBToC+Io5Qyq7a6saVe/tW7WrsLZqE/BsR7/3xn4MVlpvOz/xb+IXIpXQEnBpuR4AAAAASUVORK5CYII=);mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAuCAYAAAC1ZTBOAAABcElEQVR42u2Y0W2GMAyEr6gz0QHSpX4GOJYqA5il6AtUCBGS2E7EX2EpDwgIHxd8NgGeeEIVAYCsg3cEJIDlZPDOcLeA3ZZ2KRxsCbgYRrjjUm9DasLIxVKFDFiJqBc8nICRbypkXpuCM32vOUnBxIsxsSqm5GKlbHWdt0bGinJON0ippKQLpCj8ji0hmZF4HrBqSBZUIhpBVZCisCwx2JEKkoYmgwo1/6I73PgBYCxIhD7z2leBE4wrRxQSAIZCWK/Y4Ibjie7iplawUThtH2mpJOpWrTt5cMznpsZdfzK7WdBneirJUgsSx+qRmuvMzop8khmgYqjx9DJzzcOCsbl2qTjaBsNccSyWlHKB4GVBmv6Qmcuq/iv8dPC1107B6eR3d6vvs5eSowH0Z6eYrMe9cr75SsnhoE5p9AawvVDDXbugGcC3pgtqBToC+Io5Qyq7a6saVe/tW7WrsLZqE/BsR7/3xn4MVlpvOz/xb+IXIpXQEnBpuR4AAAAASUVORK5CYII=)"></span>`,
    panel: `<span class="j-rail-ico" style="width:23px;height:21px;-webkit-mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAxElEQVR42u2Z0QnCMBRFb4szuYAu1Q6QqXSAuJT+WNGQ2pdGEh+cA49CkpJDmlC4kQBMDIYxp+TZguuzdhEk3TtXKJWOfyC9VPS00pvyQ0Z6Stpukuak7bLRX8NyllKP87d9H4x7bNenrDxjsWRvq6N40TzWga3EVxdy9PoDQhxxxBFHHHHEEUccccQRRxzxVriJJ0ZDKNOLkElwXxySzlmf8dq09qLysdkvpY+ek9riuNllzOwi2LdepbS+RlHNVQrAGw9YuRCWMTFHfgAAAABJRU5ErkJggg==);mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAxElEQVR42u2Z0QnCMBRFb4szuYAu1Q6QqXSAuJT+WNGQ2pdGEh+cA49CkpJDmlC4kQBMDIYxp+TZguuzdhEk3TtXKJWOfyC9VPS00pvyQ0Z6Stpukuak7bLRX8NyllKP87d9H4x7bNenrDxjsWRvq6N40TzWga3EVxdy9PoDQhxxxBFHHHHEEUccccQRRxzxVriJJ0ZDKNOLkElwXxySzlmf8dq09qLysdkvpY+ek9riuNllzOwi2LdepbS+RlHNVQrAGw9YuRCWMTFHfgAAAABJRU5ErkJggg==)"></span>`,
    focus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path class="j-focus-out" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><path class="j-focus-in" d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>`,
    guide: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11.5V5a1.5 1.5 0 0 1 3 0v5.5M12 10V8.5a1.5 1.5 0 0 1 3 0V11M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.6-2.2L4.2 15.3a1.6 1.6 0 0 1 2.4-2.1L9 15"/><path class="j-guide-slash" d="M3 3l18 18"/></svg>`
  };

  function rail() {
    const nav = document.createElement('nav');
    nav.className = 'j-rail';
    nav.innerHTML = `
      <div class="j-rail-logo" title="홈" onclick="router.go('home')">${RAIL.logo}</div>
      <div class="j-rail-spacer"></div>
      <div class="j-rail-group">
        <div class="j-rail-btn on" title="Chat">${RAIL.chat}</div>
        <div class="j-rail-btn" title="Spaces" onclick="router.go('home')">${RAIL.space}</div>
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
    home.appendChild(rail());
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
    sec.appendChild(rail());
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
  setImmersive((() => { try { return localStorage.getItem('immersive') === 'on'; } catch(e) { return false; } })());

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
