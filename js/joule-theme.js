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
    list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".9" fill="currentColor"/><circle cx="4.5" cy="12" r=".9" fill="currentColor"/><circle cx="4.5" cy="18" r=".9" fill="currentColor"/></svg>`,
    insights: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M4 9h16M4 14.5h16M10 9v11.5"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4.5H15"/></svg>`,
    chatq: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 4.5h11a1.5 1.5 0 0 1 1.5 1.5v6.5A1.5 1.5 0 0 1 15 14H9l-3.5 3v-3H4a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 4 4.5z"/><path d="M6.5 8h6M6.5 10.8h4"/><path d="M19 8.5h1a1.5 1.5 0 0 1 1.5 1.5v6.5A1.5 1.5 0 0 1 20 18h-1v3l-3.5-3H11"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>`,
    folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M3.5 6.5A1.5 1.5 0 0 1 5 5h4l2 2.5h8a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z"/></svg>`,
    ctx: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="8" y="3.5" width="12" height="14" rx="1.5"/><path d="M16 20.5H5.5A1.5 1.5 0 0 1 4 19V7.5"/></svg>`,
    mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>`,
    space: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="4.5" y="3.5" width="15" height="17" rx="2"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/></svg>`,
    sideL: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><rect x="5.5" y="6.5" width="4" height="11" rx="1" fill="currentColor" stroke="none"/></svg>`,
    sideLoff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M9.5 4.5v15"/></svg>`,
    sideR: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M14.5 4.5v15"/></svg>`,
    sideRon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><rect x="14.5" y="6.5" width="4" height="11" rx="1" fill="currentColor" stroke="none"/></svg>`,
    more: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5.5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18.5" cy="12" r="1.7"/></svg>`,
    chev: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10l5 5 5-5"/></svg>`,
    chevR: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 7l5 5-5 5"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>`,
    filter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 19l1-4L16 5l3 3L9 18z"/><path d="M14 7l3 3"/></svg>`,
    agentic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="6.5" r="2.5"/><circle cx="6.5" cy="17" r="2.5"/><circle cx="17.5" cy="17" r="2.5"/><path d="M10.8 8.8l-3 5.8M13.2 8.8l3 5.8M9 17h6"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 4l8 4.3-8 4.3-8-4.3z"/><path d="M6.5 13.2L4 14.6l8 4.3 8-4.3-2.5-1.4"/></svg>`,
    spaceTile: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 9h16M9 9v10M12 12.5h5M12 15.5h5"/></svg>`,
    bulb: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>`
  };

  /* 레일 아이콘: 사용자가 준 Joule 스크린샷에서 잘라낸 이미지(2x). 검은 아이콘은 마스크로 써서 currentColor 를 따른다. */
  const RAIL = {
    logo: `<img class="j-rail-logo-img" alt="" width="39" height="38" src="data:image/png;base64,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">`,
    chat: `<span class="j-rail-ico j-ico-chat" style="width:24px;height:22.9px;-webkit-mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAArCAYAAADsQwGHAAADgElEQVR4nO2YXWiPURzHP/4bM7N5SfK2RFoirSyipCSEXUjmgtqFFBI37rBciYSU3Lj4J00pUZRYSy6UvCQ3LHnJFpplITP896pT36eO43n7vzxrtG+dnvOc53nO8z2/8/t9z+8cGMEIAjEq+BHzgQXAeGAsMABkKBzeA3cL2B97gW/AYMLlQqEI1w4B2UGrnMyWYLFP23qr/hA4C/QBKWB0SF/9ciGvzwHnmlK9G9gObFX7FuA+cI0cUQM8sqxQRzKYKX/2/tOYzcdm9DamA5NV/wTcIxl8AJqt+yn5kC4HSq3p7iI5/LLqJfmQLrH81gygiOQwyaqbmMk5EAdkYYMeq14GNADLrcAKMsJP4AXQBNwKebfHqptvPKwDNgDjgMfA+ahB1MvfTHB0iiwKyP4spexKxL8OWu/ettovOv3U+FkmbBY89/gMtJEdbOv5wZ6xCqv+zHnWIFcN1Wm/Ad0B5lJYlAXwOCEfP2WlEwuBB37EXAxoepJCX4B/Izl8q/osYEZcS2d8onq1ZNAvcUqpGJcaIyWaoGsKeKIA9fDVqn93+jLPvgBz9H1RXNI24WnAEWCJrBKkIB7xYklniQaQAj4Ch+Rqrja7/YUpVChpjwSSoN3kh9katEfaDCYnhPm0vdCk4+hlBG7GkMFYCLO0vdAY7AL2A71R0xfwnz6n7UeWffzRWVSqaSPXnUtfQP+58IqUvLD8OV9UxHzvL+l1Sb9WlCNt3EEyWAFstO5bsvnYnQazg3gOLNa9WZXWSie7lZeY/aONfcAaYKpmxjWEiYGM9L1LGlxrLRhvnNw6J6yKSITMDt2b3mPKS/LZIx4PkMenet6rLVkkdmo71O6T3aVl3RvqcFDvdCtJyqjdK37ZYbdcMR0QV5VaQT3SdXHPPco1jSY1PBAxyMtKZftDgqlUBM2K+k5GMfly0B7yuv5tlGdbLhp/NWBqTaK/jMKjGmi18nr7hCA2jvoQ7kiIsJdDe/8xpwPzyAHnHMJtDuFNyimigq5fCuXuvlut+HDL6UKMvNXnPCSdpWI0Akv17Z6Q9zrcXUu2PtYkNakLGFSL5M+vdCpndmfrjHJsu71dynIJ2MwQoMynGNUoliLUR+i6WWQmMgxRqXM7P9KHGcaoknu4pGO5Q1iWlyReAouAV067dyQ3rFEtP/YsvZJ/BFVa1ptj7FlHMIL/Er8B2cVwsNrO9I4AAAAASUVORK5CYII=);mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAArCAYAAADsQwGHAAADgElEQVR4nO2YXWiPURzHP/4bM7N5SfK2RFoirSyipCSEXUjmgtqFFBI37rBciYSU3Lj4J00pUZRYSy6UvCQ3LHnJFpplITP896pT36eO43n7vzxrtG+dnvOc53nO8z2/8/t9z+8cGMEIAjEq+BHzgQXAeGAsMABkKBzeA3cL2B97gW/AYMLlQqEI1w4B2UGrnMyWYLFP23qr/hA4C/QBKWB0SF/9ciGvzwHnmlK9G9gObFX7FuA+cI0cUQM8sqxQRzKYKX/2/tOYzcdm9DamA5NV/wTcIxl8AJqt+yn5kC4HSq3p7iI5/LLqJfmQLrH81gygiOQwyaqbmMk5EAdkYYMeq14GNADLrcAKMsJP4AXQBNwKebfHqptvPKwDNgDjgMfA+ahB1MvfTHB0iiwKyP4spexKxL8OWu/ettovOv3U+FkmbBY89/gMtJEdbOv5wZ6xCqv+zHnWIFcN1Wm/Ad0B5lJYlAXwOCEfP2WlEwuBB37EXAxoepJCX4B/Izl8q/osYEZcS2d8onq1ZNAvcUqpGJcaIyWaoGsKeKIA9fDVqn93+jLPvgBz9H1RXNI24WnAEWCJrBKkIB7xYklniQaQAj4Ch+Rqrja7/YUpVChpjwSSoN3kh9katEfaDCYnhPm0vdCk4+hlBG7GkMFYCLO0vdAY7AL2A71R0xfwnz6n7UeWffzRWVSqaSPXnUtfQP+58IqUvLD8OV9UxHzvL+l1Sb9WlCNt3EEyWAFstO5bsvnYnQazg3gOLNa9WZXWSie7lZeY/aONfcAaYKpmxjWEiYGM9L1LGlxrLRhvnNw6J6yKSITMDt2b3mPKS/LZIx4PkMenet6rLVkkdmo71O6T3aVl3RvqcFDvdCtJyqjdK37ZYbdcMR0QV5VaQT3SdXHPPco1jSY1PBAxyMtKZftDgqlUBM2K+k5GMfly0B7yuv5tlGdbLhp/NWBqTaK/jMKjGmi18nr7hCA2jvoQ7kiIsJdDe/8xpwPzyAHnHMJtDuFNyimigq5fCuXuvlut+HDL6UKMvNXnPCSdpWI0Akv17Z6Q9zrcXUu2PtYkNakLGFSL5M+vdCpndmfrjHJsu71dynIJ2MwQoMynGNUoliLUR+i6WWQmMgxRqXM7P9KHGcaoknu4pGO5Q1iWlyReAouAV067dyQ3rFEtP/YsvZJ/BFVa1ptj7FlHMIL/Er8B2cVwsNrO9I4AAAAASUVORK5CYII=)"></span>`,
    chatOn: `<img class="j-rail-img" alt="" width="24" height="23" src="data:image/png;base64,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">`,
    spaceOn: `<img class="j-rail-img" alt="" width="21.3" height="22.4" src="data:image/png;base64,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">`,
    space: `<span class="j-rail-ico" style="width:22px;height:22px;-webkit-mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAYAAAAehFoBAAABPElEQVR42u1ZwQ3DMAikXY3dbqsMQJdyP6mUSinGNsakCpKlqg98OvBxdojuuOMrHs75+LC2/b/t8DtNgIiEiIqykAEoV0CmAc4GRmugObL8GhjZ1/I24YHNEQm8Vn5pKC9mg4YT0BC2ZTIbNTJcwMqE041R0L8S8ALlkR52I4UeNcBnXqJM9hu1UPd/nkjYMV5XcHCZWqL0KgQWEGXel4Nnv6bHZmXiiqgjYORzpNkZmaJDwwnOhpxnGnw4GvJWww/PUVkM/f25iMJQ/mHQMCTAwPWoJR/3HAjtEPQA1/JJj/lpnTQw9qf19DftzwNGGifgpUOmpLUtIn2wRfbSeglcxUtoGu3iJRD0fIA013FDbp75NIWVrPZqLQJfj9zZRqPpCbmCeXgJIcr36h5a/lm+mbJ/51jO6B1/HW9xuRTFTyb5owAAAABJRU5ErkJggg==);mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAAsCAYAAAAehFoBAAABPElEQVR42u1ZwQ3DMAikXY3dbqsMQJdyP6mUSinGNsakCpKlqg98OvBxdojuuOMrHs75+LC2/b/t8DtNgIiEiIqykAEoV0CmAc4GRmugObL8GhjZ1/I24YHNEQm8Vn5pKC9mg4YT0BC2ZTIbNTJcwMqE041R0L8S8ALlkR52I4UeNcBnXqJM9hu1UPd/nkjYMV5XcHCZWqL0KgQWEGXel4Nnv6bHZmXiiqgjYORzpNkZmaJDwwnOhpxnGnw4GvJWww/PUVkM/f25iMJQ/mHQMCTAwPWoJR/3HAjtEPQA1/JJj/lpnTQw9qf19DftzwNGGifgpUOmpLUtIn2wRfbSeglcxUtoGu3iJRD0fIA013FDbp75NIWVrPZqLQJfj9zZRqPpCbmCeXgJIcr36h5a/lm+mbJ/51jO6B1/HW9xuRTFTyb5owAAAABJRU5ErkJggg==)"></span>`,
    agents: `<span class="j-rail-ico" style="width:20.5px;height:23px;-webkit-mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAuCAYAAAC1ZTBOAAABcElEQVR42u2Y0W2GMAyEr6gz0QHSpX4GOJYqA5il6AtUCBGS2E7EX2EpDwgIHxd8NgGeeEIVAYCsg3cEJIDlZPDOcLeA3ZZ2KRxsCbgYRrjjUm9DasLIxVKFDFiJqBc8nICRbypkXpuCM32vOUnBxIsxsSqm5GKlbHWdt0bGinJON0ippKQLpCj8ji0hmZF4HrBqSBZUIhpBVZCisCwx2JEKkoYmgwo1/6I73PgBYCxIhD7z2leBE4wrRxQSAIZCWK/Y4Ibjie7iplawUThtH2mpJOpWrTt5cMznpsZdfzK7WdBneirJUgsSx+qRmuvMzop8khmgYqjx9DJzzcOCsbl2qTjaBsNccSyWlHKB4GVBmv6Qmcuq/iv8dPC1107B6eR3d6vvs5eSowH0Z6eYrMe9cr75SsnhoE5p9AawvVDDXbugGcC3pgtqBToC+Io5Qyq7a6saVe/tW7WrsLZqE/BsR7/3xn4MVlpvOz/xb+IXIpXQEnBpuR4AAAAASUVORK5CYII=);mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAAuCAYAAAC1ZTBOAAABcElEQVR42u2Y0W2GMAyEr6gz0QHSpX4GOJYqA5il6AtUCBGS2E7EX2EpDwgIHxd8NgGeeEIVAYCsg3cEJIDlZPDOcLeA3ZZ2KRxsCbgYRrjjUm9DasLIxVKFDFiJqBc8nICRbypkXpuCM32vOUnBxIsxsSqm5GKlbHWdt0bGinJON0ippKQLpCj8ji0hmZF4HrBqSBZUIhpBVZCisCwx2JEKkoYmgwo1/6I73PgBYCxIhD7z2leBE4wrRxQSAIZCWK/Y4Ibjie7iplawUThtH2mpJOpWrTt5cMznpsZdfzK7WdBneirJUgsSx+qRmuvMzop8khmgYqjx9DJzzcOCsbl2qTjaBsNccSyWlHKB4GVBmv6Qmcuq/iv8dPC1107B6eR3d6vvs5eSowH0Z6eYrMe9cr75SsnhoE5p9AawvVDDXbugGcC3pgtqBToC+Io5Qyq7a6saVe/tW7WrsLZqE/BsR7/3xn4MVlpvOz/xb+IXIpXQEnBpuR4AAAAASUVORK5CYII=)"></span>`,
    panel: `<span class="j-rail-ico" style="width:23px;height:21px;-webkit-mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAxElEQVR42u2Z0QnCMBRFb4szuYAu1Q6QqXSAuJT+WNGQ2pdGEh+cA49CkpJDmlC4kQBMDIYxp+TZguuzdhEk3TtXKJWOfyC9VPS00pvyQ0Z6Stpukuak7bLRX8NyllKP87d9H4x7bNenrDxjsWRvq6N40TzWga3EVxdy9PoDQhxxxBFHHHHEEUccccQRRxzxVriJJ0ZDKNOLkElwXxySzlmf8dq09qLysdkvpY+ek9riuNllzOwi2LdepbS+RlHNVQrAGw9YuRCWMTFHfgAAAABJRU5ErkJggg==);mask-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAxElEQVR42u2Z0QnCMBRFb4szuYAu1Q6QqXSAuJT+WNGQ2pdGEh+cA49CkpJDmlC4kQBMDIYxp+TZguuzdhEk3TtXKJWOfyC9VPS00pvyQ0Z6Stpukuak7bLRX8NyllKP87d9H4x7bNenrDxjsWRvq6N40TzWga3EVxdy9PoDQhxxxBFHHHHEEUccccQRRxzxVriJJ0ZDKNOLkElwXxySzlmf8dq09qLysdkvpY+ek9riuNllzOwi2LdepbS+RlHNVQrAGw9YuRCWMTFHfgAAAABJRU5ErkJggg==)"></span>`,
    focus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path class="j-focus-out" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><path class="j-focus-in" d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>`,
    gear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M10.3 3.5h3.4l.5 2.4 1.7 1 2.3-.8 1.7 2.9-1.8 1.6v2l1.8 1.6-1.7 2.9-2.3-.8-1.7 1-.5 2.4h-3.4l-.5-2.4-1.7-1-2.3.8-1.7-2.9 1.8-1.6v-2L4.1 9l1.7-2.9 2.3.8 1.7-1z"/><circle cx="12" cy="12" r="2.8"/></svg>`,
    guide: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11.5V5a1.5 1.5 0 0 1 3 0v5.5M12 10V8.5a1.5 1.5 0 0 1 3 0V11M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.6-2.2L4.2 15.3a1.6 1.6 0 0 1 2.4-2.1L9 15"/><path class="j-guide-slash" d="M3 3l18 18"/></svg>`
  };

  /* 레일: Chat(대화 모드) · Spaces(Spaces 모드). 홈에서는 선택 없이 까만 아이콘만 */
  function rail(page) {
    const nav = document.createElement('nav');
    nav.className = 'j-rail' + (page === 'agent' ? ' j-rail-agent' : '');
    nav.innerHTML = `
      <div class="j-rail-logo" title="홈" onclick="router.go('home')">${RAIL.logo}</div>
      <div class="j-rail-spacer"></div>
      <div class="j-rail-group">
        <div class="j-rail-btn j-rb-chat" title="Chat — 대화 보기" onclick="setJouleMode('chat')"><span class="j-off">${RAIL.chat}</span><span class="j-on">${RAIL.chatOn}</span></div>
        <div class="j-rail-btn j-rb-space" title="Spaces — 결과 보기" onclick="setJouleMode('spaces')"><span class="j-off">${RAIL.space}</span><span class="j-on">${RAIL.spaceOn}</span></div>
      </div>
      <div class="j-rail-spacer"></div>
      <div class="j-rail-group">
        <div class="j-rail-btn" title="Agents">${RAIL.agents}</div>
        <div class="j-rail-btn j-settings-btn" title="설정" onclick="openSettings(this, event)">${RAIL.gear}</div>
        <div class="j-rail-avatar" title="김재형">JK</div>
        <div class="j-rail-btn j-side-btn" title="목록 보이기/숨기기" onclick="toggleSpaces()">${RAIL.panel}</div>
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

  /* 현재 모듈 시나리오 목록 (홈 카드에서 읽음) */
  const SCEN = Array.from(document.querySelectorAll('#home .scenario-card[onclick]')).map(c => {
    const m = (c.getAttribute('onclick') || '').match(/router\.go\('([^']+)'\)/);
    const q = sel => { const e = c.querySelector(sel); return e ? e.textContent.trim() : ''; };
    return m && { id: m[1], num: q('.card-num'), title: q('.card-title'), desc: q('.card-desc') };
  }).filter(Boolean);
  const TITLES = {};

  /* ── 모드: spaces(Spaces 목록 · 캔버스 · 대화) / chat(Conversations 목록 · 대화 전체) ── */
  window.setJouleMode = mode => {
    document.documentElement.classList.toggle('j-mode-chat', mode === 'chat');
    try { localStorage.setItem('jouleMode', mode); } catch(e) {}
    if (router.current === 'home' && SCEN.length) router.go(SCEN[0].id);
  };
  try { if (localStorage.getItem('jouleMode') === 'chat') document.documentElement.classList.add('j-mode-chat'); } catch(e) {}

  /* ── 더보기 메뉴 (… 버튼 공용) ── */
  const menu = document.createElement('div');
  menu.className = 'j-menu'; menu.hidden = true;
  document.body.appendChild(menu);
  window.openJMenu = (btn, id, ev) => {
    if (ev) ev.stopPropagation();
    if (!menu.hidden && menu._btn === btn) { menu.hidden = true; return; }
    const items = [['아키텍처 보기', () => openArchModal(id)]];
    if (window.FEASIBILITY && FEASIBILITY[id]) items.push(['실제 구현 방안', () => openArchModal(id, 'feas')]);
    items.push(['초기화', () => demoPlayers[id] && demoPlayers[id].reset()]);
    menu.innerHTML = items.map((it, i) => `<button type="button" data-i="${i}">${it[0]}</button>`).join('');
    menu.onclick = e => { const b = e.target.closest('button'); if (!b) return; menu.hidden = true; items[+b.dataset.i][1](); };
    const r = btn.getBoundingClientRect();
    menu.hidden = false; menu._btn = btn;
    menu.style.top = (r.bottom + 6) + 'px';
    menu.style.left = Math.min(r.left, window.innerWidth - menu.offsetWidth - 10) + 'px';
  };
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target)) menu.hidden = true; });

  /* ── Spaces 목록 ── */
  function spacesPanel(activeId) {
    const box = document.createElement('aside');
    box.className = 'j-side j-spaces';
    box.innerHTML = `
      <div class="j-sp-head"><h2>Spaces</h2>
        <span class="j-ic">${ICON.search}</span><span class="j-ic">${ICON.filter}</span>
        <span class="j-sp-new"><button type="button" onclick="router.go('home')">${ICON.plus}New</button><button type="button" onclick="router.go('home')" aria-label="새로 만들기 옵션">${ICON.chev}</button></span></div>
      <div class="j-sp-group">활성 Spaces ${ICON.chev}</div>
      <div class="j-sp-list">${SCEN.map(it => `
        <div class="j-sp-card${it.id === activeId ? ' on' : ''}" onclick="router.go('${it.id}')">
          <div class="j-sp-top">
            <span class="j-sp-ico">${ICON.spaceTile}</span>
            <div class="j-sp-tt"><b>${it.num} ${it.title}</b><span>${it.id === activeId ? '방금 업데이트됨' : '업데이트 1일 전'}</span></div>
            ${it.id === activeId ? `<button class="j-ic j-more" type="button" onclick="openJMenu(this,'${it.id}',event)">${ICON.more}</button>` : ''}
          </div>
          <p>${it.desc}</p>
        </div>`).join('')}</div>`;
    return box;
  }
  /* ── Conversations 목록 (대화 모드) ── */
  function convPanel(activeId) {
    const box = document.createElement('aside');
    box.className = 'j-side j-convs';
    box.innerHTML = `
      <div class="j-sp-head"><h2>Conversations</h2>
        <span class="j-ic">${ICON.search}</span><span class="j-ic">${ICON.filter}</span>
        <button class="j-cv-new" type="button" title="새 대화" onclick="router.go('home')">${ICON.plus}</button></div>
      <div class="j-sp-group">활성 대화 ${ICON.chev}</div>
      <div class="j-cv-list">${SCEN.map(it => `
        <div class="j-cv-item${it.id === activeId ? ' on' : ''}" onclick="router.go('${it.id}')">
          <span>${it.title}</span>
          ${it.id === activeId ? `<span class="j-cv-ag">${ICON.agentic}</span><button class="j-ic j-more" type="button" onclick="openJMenu(this,'${it.id}',event)">${ICON.more}</button>` : ''}
        </div>`).join('')}</div>
      <a class="j-cv-all" onclick="router.go('home')">모두 보기</a>`;
    return box;
  }
  const LIST_ICO = `<span class="j-ico-on">${ICON.sideL}</span><span class="j-ico-off">${ICON.sideLoff}</span>`;
  window.toggleSpaces = () => {
    const off = document.documentElement.classList.toggle('j-spaces-off');
    try { localStorage.setItem('spaces', off ? 'off' : 'on'); } catch(e) {}
  };
  try { if (localStorage.getItem('spaces') === 'off') document.documentElement.classList.add('j-spaces-off'); } catch(e) {}

  /* ── 설정 메뉴: 클릭 가이드 · 집중 모드 · 다크 모드 ── */
  const settings = document.createElement('div');
  settings.className = 'j-settings';
  settings.hidden = true;
  settings.innerHTML = `
    <div class="j-set-h">설정</div>
    <label class="j-set-row"><span><b>클릭 가이드</b><em>다음에 누를 곳을 표시</em></span><input type="checkbox" data-k="guide"><i></i></label>
    <label class="j-set-row"><span><b>집중 모드</b><em>진행 단계 칩 숨기기</em></span><input type="checkbox" data-k="focus"><i></i></label>
    <label class="j-set-row"><span><b>다크 모드</b><em>어두운 화면</em></span><input type="checkbox" data-k="dark"><i></i></label>`;
  document.body.appendChild(settings);
  const state = {
    guide: () => typeof touchGuide !== 'undefined' && touchGuide.enabled,
    focus: () => document.documentElement.classList.contains('j-immersive'),
    dark:  () => document.documentElement.classList.contains('dark')
  };
  const act = {
    guide: () => window.toggleTouchGuide && toggleTouchGuide(),
    focus: () => window.toggleImmersive && toggleImmersive(),
    dark:  () => window.toggleTheme && toggleTheme()
  };
  settings.addEventListener('change', e => { const k = e.target.dataset.k; if (k) { act[k](); e.target.checked = state[k](); } });
  window.openSettings = (btn, ev) => {
    if (ev) ev.stopPropagation();
    if (!settings.hidden) { settings.hidden = true; return; }
    settings.querySelectorAll('input').forEach(i => { i.checked = state[i.dataset.k](); });
    const r = btn.getBoundingClientRect();
    settings.style.left = (r.right + 10) + 'px';
    settings.style.top = Math.max(10, Math.min(r.top - 8, window.innerHeight - 230)) + 'px';
    settings.hidden = false;
  };
  document.addEventListener('click', e => { if (!settings.hidden && !settings.contains(e.target)) settings.hidden = true; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { settings.hidden = true; menu.hidden = true; } });

  /* ── Agent pages: rail | 목록(Spaces/Conversations) | canvas | chat ── */
  document.querySelectorAll('section.page').forEach(sec => {
    if (!sec.querySelector(':scope > .demo-area .joule-panel')) return;
    if (sec.classList.contains('j-shell')) return;
    const header = sec.querySelector(':scope > .page-header');
    const flow   = sec.querySelector(':scope > .process-flow-bar');
    const area   = sec.querySelector(':scope > .demo-area');
    const panel  = area && area.querySelector('.joule-panel');
    const result = area && area.querySelector('.result-panel');
    if (!header || !panel || !result) return;

    const id = sec.id;
    const title = header.querySelector('.agent-title');
    const numEl = title && title.querySelector('.agent-num');
    const plainTitle = title ? title.textContent.slice(numEl ? numEl.textContent.length : 0).trim() : '';
    TITLES[id] = plainTitle;
    if (title) {
      const r = document.createElement('span');
      r.className = 'j-refreshed';
      r.textContent = '방금 업데이트됨';
      title.appendChild(r);
    }
    const mkBtn = (cls, icon, label, onclick) => {
      const b = document.createElement('button');
      b.className = 'j-hd-btn ' + cls; b.type = 'button'; b.title = label; b.onclick = onclick;
      b.innerHTML = icon;
      return b;
    };
    const toggleChat = () => {
      const off = sec.classList.toggle('j-chat-off');
      sec.querySelectorAll('.j-hd-chat').forEach(b => { b.classList.toggle('on', !off); b.innerHTML = off ? ICON.sideR : ICON.sideRon; });
    };

    // 캔버스 툴바: [목록] … [초기화] [구현 방안] [대화창] [더보기] / 큰 제목 · 방금 업데이트됨
    header.prepend(mkBtn('j-hd-tile j-hd-list', LIST_ICO, '목록 보이기/숨기기', () => window.toggleSpaces()));
    const ctrls = header.querySelector('.demo-controls');
    const reset = ctrls && ctrls.querySelector('.btn-reset');
    if (reset) { reset.innerHTML = ICON.refresh; reset.title = '초기화'; reset.classList.add('j-hd-btn'); }
    header.appendChild(mkBtn('j-hd-bulb', ICON.bulb, '실제 구현 방안', () => window.openArchModal && openArchModal(id, 'feas')));
    header.appendChild(mkBtn('j-hd-tile j-hd-chat on', ICON.sideRon, '대화창 보이기/숨기기', toggleChat));
    header.appendChild(mkBtn('j-hd-more', ICON.more, '더보기', function (e) { openJMenu(this, id, e); }));

    // 위젯 영역 머리: 분석 결과 — 제목 · 더보기 · 접기
    const rt = result.querySelector('.result-title');
    if (rt) {
      rt.innerHTML = `<span>분석 결과 — ${plainTitle}</span><button class="j-ic j-more" type="button" title="더보기">${ICON.more}</button><button class="j-ic j-rt-fold" type="button" title="접기/펼치기">${ICON.chev}</button>`;
      rt.querySelector('.j-more').onclick = function (e) { openJMenu(this, id, e); };
      rt.querySelector('.j-rt-fold').onclick = () => result.classList.toggle('j-folded');
    }

    // 대화 머리: [목록(대화 모드)] 제목 · 더보기 · 닫기(Spaces 모드)
    const ph = panel.querySelector('.joule-panel-header');
    if (ph) {
      ph.innerHTML = `<button class="j-hd-btn j-hd-tile j-ph-list" type="button" title="목록 보이기/숨기기">${LIST_ICO}</button><span class="j-chat-title">${plainTitle}</span><button class="j-ic j-more" type="button" title="더보기">${ICON.more}</button><button class="j-ic j-ph-x" type="button" title="대화창 닫기">✕</button>`;
      ph.querySelector('.j-ph-list').onclick = () => window.toggleSpaces();
      ph.querySelector('.j-more').onclick = function (e) { openJMenu(this, id, e); };
      ph.querySelector('.j-ph-x').onclick = toggleChat;
    }

    // 입력창 — 클릭하면 데모가 다음 단계로 진행 (Space/→ 와 같음)
    const input = document.createElement('div');
    input.className = 'j-input';
    input.title = '클릭하면 다음 단계로 진행합니다';
    input.onclick = () => demoPlayers[id] && demoPlayers[id].start();
    input.innerHTML = `
      <div class="j-input-ph">Message Joule...</div>
      <div class="j-input-bar">
        <span class="j-ib">${ICON.plus}</span><span class="j-ib">${ICON.sliders}</span>
        <span class="j-chip">${ICON.folder}Default</span>
        <span class="j-chip">${ICON.ctx}No Connector</span>
        <span class="j-ib j-mic">${ICON.mic}</span>
      </div>`;
    panel.appendChild(input);
    const note = document.createElement('div');
    note.className = 'j-ai-note';
    note.innerHTML = 'Joule은 AI를 사용합니다. 결과를 확인하세요. <u>AI 가이드</u>';
    panel.appendChild(note);

    const canvas = document.createElement('div');
    canvas.className = 'j-canvas';
    [header, flow, result].forEach(el => el && canvas.appendChild(el));
    sec.innerHTML = '';
    sec.appendChild(rail('agent'));
    sec.appendChild(spacesPanel(id));
    sec.appendChild(convPanel(id));
    sec.appendChild(canvas);
    sec.appendChild(panel);
    sec.classList.add('j-shell');
  });

  if (typeof touchGuide !== 'undefined') touchGuide.syncButtons();

  /* ── 집중 모드: 에이전트 화면의 진행 단계 칩을 숨겨 대화와 결과에 집중 ── */
  function setImmersive(on) {
    document.documentElement.classList.toggle('j-immersive', on);
    try { localStorage.setItem('immersive', on ? 'on' : 'off'); } catch(e) {}
  }
  window.toggleImmersive = () => setImmersive(!document.documentElement.classList.contains('j-immersive'));
  setImmersive((() => { try { return localStorage.getItem('immersive') !== 'off'; } catch(e) { return true; } })());  /* 기본 켜짐 */

  /* ── 메시지 크롬: 시각 표시 · 사용자 수정 아이콘 · AI 액션(복사·인사이트·Sources) · Space 카드 링크 ── */
  if (typeof DemoPlayer !== 'undefined' && !DemoPlayer.prototype._jWrapped) {
    const origAddMsg = DemoPlayer.prototype.addMsg;
    const origAddCard = DemoPlayer.prototype.addResultCard;
    let srcSeed = 0;
    DemoPlayer.prototype.addMsg = function(type, html, cb) {
      const chat = this.chat();
      if (chat && type === 'user' && !chat.querySelector('.j-ts')) {
        const ts = document.createElement('div');
        ts.className = 'j-ts';
        ts.textContent = '오늘 · ' + new Date().toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' });
        chat.appendChild(ts);
      }
      const wrap = origAddMsg.call(this, type, html, cb);
      if (wrap && type === 'user') {
        const rp = this.result();
        this._jMark = rp ? rp.querySelectorAll('.result-card').length : 0;
        const e = document.createElement('span');
        e.className = 'j-edit'; e.innerHTML = ICON.edit;
        wrap.appendChild(e);
      }
      if (wrap && type === 'ai') {
        const bubble = wrap.querySelector('.bubble');
        const col = document.createElement('div');
        col.className = 'j-msg-col';
        bubble.replaceWith(col);
        col.appendChild(bubble);
        const n = 2 + (srcSeed++ % 4);
        const act = document.createElement('div');
        act.className = 'j-msg-actions';
        act.innerHTML = `${ICON.copy}${ICON.bulb}<span class="j-sources">Sources <b>${n}</b></span>`;
        col.appendChild(act);
        spaceLink(this);
        if (chat) chat.scrollTop = chat.scrollHeight;
      }
      return wrap;
    };
    // 이번 질문 뒤로 위젯이 생겼으면, 그 뒤 마지막 AI 답변에 Space 링크(카드 수)를 단다
    function spaceLink(p) {
      const panel = p.result(), chat = p.chat();
      if (!panel || !chat) return;
      const total = panel.querySelectorAll('.result-card').length;
      if (total <= (p._jMark || 0)) return;
      const msgs = chat.querySelectorAll('.chat-msg');
      const last = msgs[msgs.length - 1];
      const col = last && last.classList.contains('ai') && last.querySelector('.j-msg-col');
      if (!col) return;
      let link = col.querySelector('.j-space-link');
      if (!link) {
        link = document.createElement('button');
        link.type = 'button'; link.className = 'j-space-link';
        link.onclick = () => window.setJouleMode('spaces');
        col.insertBefore(link, col.querySelector('.j-msg-actions'));
      }
      link.innerHTML = `${ICON.layers}<b>${TITLES[p.id] || 'Space'}</b><span>· 카드 ${total}개</span>${ICON.chevR}`;
    }
    // 결과 위젯이 생기면: 위젯 아래 "방금 업데이트됨", 마지막 AI 답변에 Space 링크(카드 수)
    function afterCard(p) {
      const panel = p.result();
      if (!panel) return;
      const cards = panel.querySelectorAll('.result-card');
      const card = cards[cards.length - 1];
      if (card && !card.querySelector('.j-w-upd')) {
        const dbs = card.querySelectorAll(':scope > .db-card');
        const host = dbs.length ? dbs[dbs.length - 1] : card;
        const u = document.createElement('div'); u.className = 'j-w-upd'; u.textContent = '방금 업데이트됨';
        host.appendChild(u);
      }
      spaceLink(p);
    }
    DemoPlayer.prototype.addResultCard = function() {
      const r = origAddCard.apply(this, arguments);
      afterCard(this);
      return r;
    };
    // 시나리오별 대시보드 패치(js/app.js patch())가 인스턴스에 직접 붙인 함수도 감싼다
    if (typeof demoPlayers !== 'undefined') Object.values(demoPlayers).forEach(pl => {
      if (!Object.prototype.hasOwnProperty.call(pl, 'addResultCard')) return;
      const own = pl.addResultCard;
      pl.addResultCard = function() { const r = own.apply(this, arguments); afterCard(this); return r; };
    });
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
