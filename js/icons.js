/* أيقونات SVG داخلية (بدون مكتبات خارجية) */
(function () {
  const P = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    chevDown: '<path d="M6 9l6 6 6-6"/>',
    chevLeft: '<path d="M15 6l-6 6 6 6"/>',
    chevRight: '<path d="M9 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
    circle: '<circle cx="12" cy="12" r="9"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16zM4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>',
    code: '<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5" />',
    boxes: '<path d="M3 8l5-3 5 3v6l-5 3-5-3V8zM8 11v6M3 8l5 3 5-3M14 11l4-2.5 4 2.5v5l-4 2.5-4-2.5v-5z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M3 3l18 18M10.6 6.2A9.8 9.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.2 7.6C3.6 9.4 2 12 2 12s3.6 7 10 7c1.6 0 3-.4 4.3-1"/>',
    gitBranch: '<circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="9" r="2.2"/><path d="M6 7.2v9.6M18 11.2c0 4-6 3.5-12 6.5"/>',
    shapes: '<path d="M7.5 3l4.5 7.5h-9L7.5 3z"/><circle cx="17" cy="7" r="4"/><rect x="4" y="14" width="7" height="7" rx="1.5"/><path d="M15 14l5 7h-10"/>',
    repeat: '<path d="M17 2l3 3-3 3M3 11V9a4 4 0 0 1 4-4h13M7 22l-3-3 3-3M21 13v2a4 4 0 0 1-4 4H4"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    bookmark: '<path d="M6 3h12v18l-6-4.5L6 21V3z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/>',
    flame: '<path d="M12 22c4 0 7-2.8 7-7 0-3-1.8-5-3.5-7-.4 1.8-1.4 3-2.5 3 .5-3-.8-6.500-3.500-9-.5 3.500-3 5-4.500 7.500C4 12 4 13.500 4 15c0 4.200 3 7 8 7z"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 21h8M9 18h6"/>',
    play: '<path d="M7 4.5v15l12-7.500-12-7.500z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/>',
    zoom: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.500-3.500M11 8v6M8 11h6"/>',
    puzzle: '<path d="M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4h2a2 2 0 1 0 0-4H6V6h4V4z"/>',
    wrench: '<path d="M14.500 6.500a4 4 0 0 0 5 5L21 13l-3 3-1.500-1.500-8 8a2 2 0 0 1-3-3l8-8L12 10l3-3 -.5-.5z"/>',
    rocket: '<path d="M5 15c-1.500 1.200-2 4-2 6 2 0 4.800-.5 6-2M12 15L9 12c1-4 4-8 11-9 0 7-5 10-9 11l-1-1zM14.500 9.500h.01"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 4.500A3 3 0 0 0 12 18V6a2 2 0 0 0-3-2zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 4.500A3 3 0 0 1 12 18"/>',
    users: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.5-3.500 3-5.500 6.500-5.500s6 2 6.500 5.500M16 4.500a3.500 3.500 0 0 1 0 7M18 15c2 .6 3.200 2.300 3.500 5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.7-4 4-6 8-6s7.300 2 8 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.500 14L7 22l5-3 5 3-1.500-8"/>',
    refresh: '<path d="M20 11A8 8 0 0 0 5.600 6.500L4 8M4 4v4h4M4 13a8 8 0 0 0 14.400 4.500L20 16M20 20v-4h-4"/>',
    home: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
    grad: '<path d="M2 9l10-5 10 5-10 5L2 9zM6 11.500V16c0 1.500 3 3 6 3s6-1.500 6-3v-4.500M22 9v6"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3.500 6h.01M3.500 12h.01M3.500 18h.01"/>',
    tree: '<rect x="9" y="3" width="6" height="5" rx="1.200"/><rect x="2.500" y="16" width="6" height="5" rx="1.200"/><rect x="15.500" y="16" width="6" height="5" rx="1.200"/><path d="M12 8v4M5.500 16v-4h13v4"/>',
    server: '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01"/>',
    database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3"/>',
    network: '<circle cx="12" cy="5" r="2.500"/><circle cx="5" cy="18" r="2.500"/><circle cx="19" cy="18" r="2.500"/><path d="M11 7.200L6 15.800M13 7.200l5 8.600M7.500 18h9"/>',
    bank: '<path d="M3 10l9-6 9 6M5 10v8M9.500 10v8M14.500 10v8M19 10v8M3 21h18"/>',
    cart: '<circle cx="9" cy="20" r="1.500"/><circle cx="18" cy="20" r="1.500"/><path d="M2 3h3l2.600 12.500h11L21 7H6"/>',
    hotel: '<path d="M3 20V6M3 12h18v8M21 12V9a3 3 0 0 0-3-3h-7v6M7 9.500h.01"/>',
    heart: '<path d="M12 20s-8-4.800-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6.200-8 11-8 11z"/>',
    car: '<path d="M5 16l1.500-6a2 2 0 0 1 2-1.500h7a2 2 0 0 1 2 1.500L19 16M3 16h18v3h-3v-1.500H6V19H3v-3zM7.500 13h.01M16.500 13h.01"/>',
    school: '<path d="M2 9l10-5 10 5-10 5L2 9zM6 11.500V17M18 11.500V17M4 21h16M12 14v7"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    pin: '<path d="M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>',
    sparkles: '<path d="M12 3l1.800 4.700L18.500 9.500l-4.700 1.800L12 16l-1.800-4.700L5.500 9.500l4.700-1.800L12 3zM19 15l.8 2.200L22 18l-2.200.8L19 21l-.8-2.200L16 18l2.200-.8L19 15z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500h.01"/>',
    warn: '<path d="M12 3l10 18H2L12 3zM12 10v5M12 18h.01"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0 0 12 3z"/>',
    sidebar: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    toc: '<path d="M4 6h16M4 12h10M4 18h13"/>',
    send: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.800 3 2.800 15 0 18M12 3c-2.800 3-2.800 15 0 18"/>',
    pencil: '<path d="M4 20l1-4L17 4l3 3L8 19l-4 1zM14.500 6.500l3 3"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',
    inheritance: '<rect x="8.500" y="3" width="7" height="5" rx="1.200"/><rect x="2.500" y="16" width="7" height="5" rx="1.200"/><rect x="14.500" y="16" width="7" height="5" rx="1.200"/><path d="M12 8v4M6 16v-4h12v4"/>'
  };
  const SOCIAL = {
    telegram: '<path d="M21.500 3.500 2.800 10.700c-.9.400-.9 1.200-.2 1.400l4.800 1.500 1.800 5.500c.2.600.4.800.9.800.4 0 .6-.2.9-.5l2.300-2.300 4.700 3.500c.9.500 1.500.2 1.700-.8L22.800 4.900c.3-1.300-.5-1.800-1.300-1.400zM8.500 13l9.700-6-7.300 7.400-.3 3.300L8.500 13z"/>',
    whatsapp: '<path d="M12 2.500A9.500 9.500 0 0 0 3.800 16.800L2.500 21.500l4.800-1.300A9.500 9.500 0 1 0 12 2.500zm0 17.400c-1.500 0-3-.4-4.200-1.200l-.3-.2-2.800.8.800-2.700-.2-.3A7.900 7.900 0 1 1 12 19.900zm4.400-5.900c-.2-.1-1.400-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100-1.300-.6-2.200-1.300-3-2.700-.2-.3.200-.3.600-1 .1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.100-.7.300-.7.700-1 1.500-1 2.400.1 1.100.6 2.200 1.300 3.100 1.600 2 3.600 3.200 6 3.800.8.200 1.400.2 1.900.1.600-.1 1.500-.7 1.700-1.300.2-.5.2-1 .1-1.100l-.5-.3z"/>',
    facebook: '<path d="M13.500 21v-7.500h2.600l.4-3h-3V8.700c0-.9.300-1.500 1.500-1.500h1.600V4.500c-.3 0-1.200-.1-2.300-.1-2.300 0-3.800 1.400-3.800 3.900v2.200H7.900v3h2.600V21h3z"/>'
  };
  function icon(name, cls) {
    const body = P[name] || P.info;
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + body + '</svg>';
  }
  function social(name) {
    return '<svg class="icon fill" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (SOCIAL[name] || '') + '</svg>';
  }
  window.NGIcons = { icon: icon, social: social, has: n => !!P[n] };
})();
