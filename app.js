(() => {
  'use strict';

  // ==================== Authentic 2019-2020 Menu Data ====================
  const STUDENT_MENUS = {
    '1-15': {
      numbers: [
        { code: '1', name: '魚香茄子' },
        { code: '2', name: '節瓜粉絲肉崧' },
        { code: '3', name: '冬瓜炆火腩' },
        { code: '4', name: '番茄炒蛋' },
        { code: '5', name: '明爐燒鴨' },
        { code: '6', name: '燒汁肥牛' },
        { code: '7', name: '白汁雞皇' },
        { code: '8', name: '蠔油時菜' }
      ],
      letters: [
        { code: 'A', name: '蝦米粉絲水蛋' },
        { code: 'B', name: '馬蹄蒸肉餅' },
        { code: 'C', name: '美極豬扒' },
        { code: 'D', name: '燒汁雞扒' },
        { code: 'E', name: '豉油皇雞中翼' },
        { code: 'F', name: '黑椒汁炸雞肶' },
        { code: 'G', name: '楊州炒飯' },
        { code: 'H', name: '干炒雞絲公仔麵' }
      ]
    },
    '16-31': {
      numbers: [
        { code: '1', name: '福花炒雞柳' },
        { code: '2', name: '辣子雞球' },
        { code: '3', name: '椰菜肉片' },
        { code: '4', name: '洋蔥青椒炒蛋' },
        { code: '5', name: '豉油雞' },
        { code: '6', name: '煎蛋免治豬肉' },
        { code: '7', name: '咖喱豬扒' },
        { code: '8', name: '蠔油時菜' }
      ],
      letters: [
        { code: 'A', name: '冬菜蒸排骨' },
        { code: 'B', name: '南乳炆豬手' },
        { code: 'C', name: '煎雙蛋' },
        { code: 'D', name: '洋蔥汁雞扒' },
        { code: 'E', name: '豉油汁雞中翼' },
        { code: 'F', name: '黑椒汁炸雞脾' },
        { code: 'G', name: '五香肉丁炒飯' },
        { code: 'H', name: '干炒肉片河' }
      ]
    }
  };

  const HANZI_MENU = {
    '碟頭飯 / 意粉': [
      '美極豬扒煎蛋飯/意粉', '黑椒雞肶炸明太子飯/意粉', '燒汁雞扒炸蟹鉗飯/意粉',
      '洋蔥雞翼漢堡扒飯/意粉', '鮮茄雞肶腸仔飯/意粉', '燒汁雞扒拼鴨胸肉飯/意粉',
      '黑椒雞扒漢堡扒飯/意粉', '窩蛋免治豬肉飯/意粉', '豉椒排骨飯', '涼瓜牛肉飯',
      '叉燒蛋飯', '咖喱雞飯', '咸魚雞粒豆腐飯', '芙蓉蛋飯', '時菜魚鬆飯',
      '羅漢齋豆腐飯', '滑蛋牛肉飯'
    ],
    '炒粉麵飯': [
      'XO豬扒炒烏冬', '干炒牛河', '星洲炒米', '楊州炒飯', '福建炒飯',
      '貴刁', '西式炒飯', '客家炒飯', '廈門炒米', '豉椒牛河',
      '生炒牛肉飯', '生炒雞絲飯', '干炒三絲米', '菜遠排骨河', '西式炒意粉',
      '豉油王雞絲炒麵', '干炒叉燒意粉', '干炒豬扒意粉', '泰式蝦醬炒飯',
      '咸魚肉碎炒飯', '鮑魚叉燒粒炒飯', '雪菜肉絲炆米', '炸菜肉絲炒米', '干炒豬扒公仔麵'
    ]
  };

  const STIRFRY_MENU = {
    '特式焗飯': [
      '焗鮮茄豬扒飯/意粉', '焗白汁海皇飯/意粉', '焗吞拿魚腸仔飯/意粉',
      '焗粟米班腩飯/意粉', '焗葡汁雞皇飯/意粉'
    ],
    '豬骨湯泡飯': [
      '公司湯飯', '時菜鮑片肉片湯飯', '芥菜豆腐肉片湯飯',
      '翠玉瓜咸蛋肉片湯飯', '鮮茄魚鬆湯飯'
    ],
    '原盅皇牌蒸飯': [
      '冬菇/梅菜/土尤蒸肉餅', '咸蛋/咸魚蒸肉餅', '鳳爪骨/梅菜蒸排骨',
      '雲耳/北菇蒸滑雞', '草菇腐乳蒸滑雞', '鯇魚(梅菜/豉汁/姜蔥/古法蒸)'
    ],
    '真誠小炒皇': [
      '啫啫雞煲', '香茅豬扒', '梅菜扣肉', '沙拉肉排', '栗米豬扒', '京都肉排',
      '椒鹽豬扒', '西檸雞扒', '麻辣牛肉', '南乳什菜煲', '西芹炒班腩',
      '菠蘿生炒骨', '涼瓜炒牛肉', '西芹炒雞柳', '涼瓜炒排骨', '川椒爆雞球',
      '三色蒸水蛋', '時菜炒肉片', 'XO醬炒斑球', '雙菇扒時蔬', '宮保雞丁',
      '五柳脆斑塊', '羅定豆豉雞煲', '八珍豆腐煲', '枝竹火腩煲', '魚香茄子煲',
      '四川回鍋肉', '椰汁芋頭炆雞', '金銀蛋浸時蔬', '沙嗲粉絲牛肉',
      '西蘭花炒班球', '滑蛋蝦仁炒蛋', '咖喱薯仔雞煲', '北菇鮑片炆豆腐',
      '豆豉鯪魚油麥菜', '欖菜肉鬆四季豆', '紅燒豆腐班腩煲', '雪菜肉絲扒玉子豆腐'
    ]
  };

  // Exact pricing & 90% cost model from Sheet2 formulas
  const PRICING = {
    '單拼': { price: 30, cost: 28.8 },
    '雙拼': { price: 36, cost: 34.2 },
    '漢字餐': { price: 36, cost: 32.4 },
    '真誠小炒': { price: 41, cost: 40.5 }
  };

  // Authentic historical responses exported read-only from "羅記外賣 (Responses)"
  const HISTORICAL_ORDERS = [
    {
      id: 'hist-1',
      source: 'archive',
      date: '2020-01-17',
      name: 'Samuel',
      category: '單拼',
      dish: 'H',
      dishDetail: 'H（干炒肉片河）',
      drink: 'hot coffee',
      received: 30,
      paid: 28.8
    },
    {
      id: 'hist-2',
      source: 'archive',
      date: '2020-01-03',
      name: 'Elliott',
      category: '漢字餐',
      dish: 'XO Udon',
      dishDetail: 'XO Udon',
      drink: '',
      received: 36,
      paid: 32.4
    },
    {
      id: 'hist-3',
      source: 'archive',
      date: '2020-01-06',
      name: 'Elliott Au',
      category: '雙拼',
      dish: '7G',
      dishDetail: '7G（白汁雞皇 + 楊州炒飯）',
      drink: '',
      received: 36,
      paid: 34.2
    },
    {
      id: 'hist-4',
      source: 'archive',
      date: '2020-01-07',
      name: 'Elliott',
      category: '漢字餐',
      dish: 'XO Udon',
      dishDetail: 'XO Udon',
      drink: '',
      received: 36,
      paid: 32.4
    },
    {
      id: 'hist-5',
      source: 'archive',
      date: '2020-01-10',
      name: 'Elliott',
      category: '漢字餐',
      dish: 'XO Udon',
      dishDetail: 'XO Udon',
      drink: '',
      received: 36,
      paid: 32.4
    },
    {
      id: 'hist-6',
      source: 'archive',
      date: '2020-01-16',
      name: 'Elliott',
      category: '漢字餐',
      dish: 'XO Udon',
      dishDetail: 'XO Udon',
      drink: '',
      received: 36,
      paid: 32.4
    }
  ];

  const STORAGE_KEY = 'law_kee_takeaway_local_orders_v1';

  // ==================== State ====================
  const state = {
    name: '',
    date: '',
    category: '單拼',
    period: '1-15',
    selectedCodes: [],
    customDish: '',
    activeSubcat: '全部',
    drink: '',
    historyFilter: 'all',
    localOrders: []
  };

  // ==================== Helpers ====================
  function isColdDrink(drinkStr) {
    if (!drinkStr) return false;
    return /凍|cold|iced|汽水|可樂|雪碧|芬達|忌廉/i.test(drinkStr);
  }

  function formatHKDate(dateObj) {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Hong_Kong',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(dateObj);
    const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
    return `${map.year}-${map.month}-${map.day}`;
  }

  function detectPeriodFromDate(dateStr) {
    if (!dateStr) return '1-15';
    const day = parseInt(dateStr.split('-')[2], 10);
    return day >= 16 ? '16-31' : '1-15';
  }

  function getStudentDishName(period, code) {
    const all = [...STUDENT_MENUS[period].numbers, ...STUDENT_MENUS[period].letters];
    const found = all.find(d => d.code === code);
    return found ? found.name : '';
  }

  function sortStudentCodes(codes) {
    const order = '12345678ABCDEFGH';
    return [...codes].sort((a, b) => order.indexOf(a) - order.indexOf(b));
  }

  function loadLocalOrders() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      state.localOrders = raw ? JSON.parse(raw) : [];
    } catch {
      state.localOrders = [];
    }
  }

  function saveLocalOrders() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.localOrders));
    } catch {
      // ignore storage errors
    }
  }

  // ==================== Live HK Clock & 10:27:00 Cutoff ====================
  function updateCutoffClock() {
    const now = new Date();
    const hkFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Hong_Kong',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
    const timeStr = hkFormatter.format(now);
    const [hh, mm, ss] = timeStr.split(':').map(Number);

    const clockEl = document.getElementById('hk-clock');
    const statusEl = document.getElementById('cutoff-status');
    clockEl.textContent = `${timeStr} HKT`;

    const nowSec = hh * 3600 + mm * 60 + ss;
    const cutoffSec = 10 * 3600 + 27 * 60; // 10:27:00

    if (nowSec < cutoffSec) {
      const diff = cutoffSec - nowSec;
      const dh = String(Math.floor(diff / 3600)).padStart(2, '0');
      const dm = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
      const ds = String(diff % 60).padStart(2, '0');
      statusEl.textContent = `距離今日截單仲有 ${dh}:${dm}:${ds}`;
      statusEl.classList.remove('past-cutoff');
    } else {
      statusEl.textContent = '今日 10:27:00 已截單（可預訂明日飯盒）';
      statusEl.classList.add('past-cutoff');
    }
  }

  // ==================== Rendering ====================
  function renderStudentGrid() {
    const menu = STUDENT_MENUS[state.period];
    const gridNum = document.getElementById('grid-numbers');
    const gridLet = document.getElementById('grid-letters');
    const counterEl = document.getElementById('student-counter');

    const needed = state.category === '雙拼' ? 2 : 1;
    const count = state.selectedCodes.length;
    if (count === needed) {
      const codeStr = sortStudentCodes(state.selectedCodes).join('');
      counterEl.textContent = `已選：${codeStr}`;
    } else {
      counterEl.textContent = `請選擇 ${needed} 款菜式（已選 ${count}/${needed}）`;
    }

    const renderList = (container, items) => {
      container.innerHTML = '';
      items.forEach(item => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dish-btn' + (state.selectedCodes.includes(item.code) ? ' selected' : '');
        btn.innerHTML = `<span class="dish-code">${item.code}</span><span>${item.name}</span>`;
        btn.addEventListener('click', () => handleStudentSelect(item.code));
        container.appendChild(btn);
      });
    };

    renderList(gridNum, menu.numbers);
    renderList(gridLet, menu.letters);

    document.getElementById('period-1').classList.toggle('active', state.period === '1-15');
    document.getElementById('period-2').classList.toggle('active', state.period === '16-31');
  }

  function handleStudentSelect(code) {
    const idx = state.selectedCodes.indexOf(code);
    if (state.category === '單拼') {
      state.selectedCodes = idx >= 0 ? [] : [code];
    } else {
      if (idx >= 0) {
        state.selectedCodes.splice(idx, 1);
      } else if (state.selectedCodes.length < 2) {
        state.selectedCodes.push(code);
      } else {
        state.selectedCodes = [state.selectedCodes[1], code];
      }
    }
    renderStudentGrid();
    renderTicket();
  }

  function renderTextMenu() {
    const source = state.category === '漢字餐' ? HANZI_MENU : STIRFRY_MENU;
    const subcats = ['全部', ...Object.keys(source)];
    if (!subcats.includes(state.activeSubcat)) {
      state.activeSubcat = '全部';
    }

    const filterBar = document.getElementById('subcat-filters');
    filterBar.innerHTML = '';
    subcats.forEach(sc => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'subcat-pill' + (state.activeSubcat === sc ? ' active' : '');
      btn.textContent = sc;
      btn.addEventListener('click', () => {
        state.activeSubcat = sc;
        renderTextMenu();
      });
      filterBar.appendChild(btn);
    });

    const query = state.customDish.trim().toLowerCase();
    let dishes = [];
    if (state.activeSubcat === '全部') {
      Object.values(source).forEach(arr => dishes.push(...arr));
    } else {
      dishes = [...source[state.activeSubcat]];
    }

    const filtered = query
      ? dishes.filter(d => d.toLowerCase().includes(query))
      : dishes;

    const listEl = document.getElementById('text-dish-list');
    listEl.innerHTML = '';
    const displayList = filtered.length > 0 ? filtered : dishes;

    displayList.forEach(dish => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'text-dish-item' + (state.customDish.trim() === dish ? ' selected' : '');
      btn.textContent = dish;
      btn.addEventListener('click', () => {
        state.customDish = dish;
        document.getElementById('custom-dish-input').value = dish;
        renderTextMenu();
        renderTicket();
      });
      listEl.appendChild(btn);
    });
  }

  function getSelectedDishSummary() {
    if (state.category === '單拼' || state.category === '雙拼') {
      const needed = state.category === '雙拼' ? 2 : 1;
      if (state.selectedCodes.length < needed) {
        return { ready: false, code: '', display: `尚欠 ${needed - state.selectedCodes.length} 款菜式` };
      }
      const sorted = sortStudentCodes(state.selectedCodes);
      const code = sorted.join('');
      const names = sorted.map(c => getStudentDishName(state.period, c)).join(' + ');
      return { ready: true, code, display: `${code}（${names}）` };
    }
    const text = state.customDish.trim();
    if (!text) {
      return { ready: false, code: '', display: '尚未選擇或輸入菜式' };
    }
    return { ready: true, code: text, display: text };
  }

  function renderTicket() {
    const nameEl = document.getElementById('t-name');
    const dateEl = document.getElementById('t-date');
    const catEl = document.getElementById('t-cat');
    const dishEl = document.getElementById('t-dish');
    const drinkEl = document.getElementById('t-drink');
    const baseEl = document.getElementById('t-base-price');
    const feeEl = document.getElementById('t-drink-fee');
    const totalEl = document.getElementById('t-total');
    const costEl = document.getElementById('t-cost');

    if (state.name.trim()) {
      nameEl.textContent = state.name.trim();
      nameEl.classList.remove('muted');
    } else {
      nameEl.textContent = '未填寫';
      nameEl.classList.add('muted');
    }

    dateEl.textContent = state.date || '—';
    catEl.textContent = state.category;

    const dishInfo = getSelectedDishSummary();
    dishEl.textContent = dishInfo.display;
    dishEl.classList.toggle('muted', !dishInfo.ready);

    const drinkText = state.drink.trim();
    drinkEl.textContent = drinkText || '紙包檸茶（默認）';

    const { price, cost } = PRICING[state.category];
    const drinkFee = isColdDrink(drinkText) ? 3 : 0;

    baseEl.textContent = `$${price}`;
    feeEl.textContent = drinkFee ? `+$${drinkFee}` : '$0';
    totalEl.textContent = `$${price + drinkFee}`;
    costEl.textContent = `$${(cost + drinkFee).toFixed(1)}`;
  }

  function renderLedger() {
    const tbody = document.getElementById('ledger-tbody');
    const allOrders = [...state.localOrders, ...HISTORICAL_ORDERS];
    const visible = allOrders.filter(o => {
      if (state.historyFilter === 'archive') return o.source === 'archive';
      if (state.historyFilter === 'local') return o.source === 'local';
      return true;
    });

    document.getElementById('filter-local-btn').textContent = `本機模擬落單 (${state.localOrders.length})`;
    document.getElementById('clear-local-orders-btn').classList.toggle('hidden', state.localOrders.length === 0);

    const totalReceived = visible.reduce((sum, o) => sum + o.received, 0);
    const totalPaid = visible.reduce((sum, o) => sum + o.paid, 0);
    const margin = totalReceived - totalPaid;

    document.getElementById('stat-count').textContent = String(visible.length);
    document.getElementById('stat-received').textContent = `$${totalReceived.toFixed(1)}`;
    document.getElementById('stat-paid').textContent = `$${totalPaid.toFixed(1)}`;
    document.getElementById('stat-margin').textContent = `+$${margin.toFixed(1)}`;

    tbody.innerHTML = '';
    if (visible.length === 0) {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td colspan="8" style="text-align:center;color:var(--ink-soft);padding:1.75rem;">暫時未有相關訂單紀錄。</td>`;
      tbody.appendChild(tr);
      return;
    }

    visible.forEach(order => {
      const tr = document.createElement('tr');
      const badge = order.source === 'archive'
        ? '<span class="badge-archive">2020 原檔</span>'
        : '<span class="badge-local">本機模擬</span>';
      tr.innerHTML = `
        <td>${badge}</td>
        <td class="mono">${escapeHtml(order.date)}</td>
        <td><strong>${escapeHtml(order.name)}</strong></td>
        <td>${escapeHtml(order.category)}</td>
        <td>${escapeHtml(order.dishDetail || order.dish)}</td>
        <td>${escapeHtml(order.drink || '紙包檸茶（默認）')}</td>
        <td class="num">$${order.received.toFixed(1)}</td>
        <td class="num">$${order.paid.toFixed(1)}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showFeedback(msg, isError = false) {
    const el = document.getElementById('ticket-feedback');
    el.textContent = msg;
    el.classList.toggle('error', isError);
    if (!isError) {
      clearTimeout(showFeedback._timer);
      showFeedback._timer = setTimeout(() => {
        el.textContent = '';
      }, 3600);
    }
  }

  function buildWhatsAppText() {
    const dishInfo = getSelectedDishSummary();
    const drinkText = state.drink.trim() || '紙包檸茶';
    const { price } = PRICING[state.category];
    const drinkFee = isColdDrink(state.drink) ? 3 : 0;
    const total = price + drinkFee;
    return [
      `【羅記外賣】`,
      `姓名：${state.name.trim() || '(未填)'}`,
      `日期：${state.date}`,
      `類別：${state.category}`,
      `菜式：${dishInfo.display}`,
      `飲品：${drinkText}`,
      `合共：$${total}`
    ].join('\n');
  }

  // ==================== Event Wiring ====================
  function init() {
    loadLocalOrders();

    // Default date to today in Hong Kong
    const todayHK = formatHKDate(new Date());
    state.date = todayHK;
    state.period = detectPeriodFromDate(todayHK);

    const dateInput = document.getElementById('order-date');
    dateInput.value = todayHK;
    document.getElementById('period-auto-hint').textContent =
      `已按日期自動切換至「${state.period === '1-15' ? '1日 – 15日' : '16日 – 31日'}」餐單`;

    // Notice toggle
    const toggleNoticeBtn = document.getElementById('toggle-notice-btn');
    const noticeBody = document.getElementById('notice-body');
    toggleNoticeBtn.addEventListener('click', () => {
      const hidden = noticeBody.classList.toggle('hidden');
      toggleNoticeBtn.setAttribute('aria-expanded', String(!hidden));
      toggleNoticeBtn.textContent = hidden ? '展開通告' : '收起通告';
    });

    // Name & Date inputs
    document.getElementById('customer-name').addEventListener('input', e => {
      state.name = e.target.value;
      renderTicket();
    });

    dateInput.addEventListener('change', e => {
      state.date = e.target.value;
      state.period = detectPeriodFromDate(state.date);
      document.getElementById('period-auto-hint').textContent =
        `已按日期自動切換至「${state.period === '1-15' ? '1日 – 15日' : '16日 – 31日'}」餐單`;
      renderStudentGrid();
      renderTicket();
    });

    // Category tabs
    document.querySelectorAll('.cat-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const cat = tab.dataset.cat;
        if (state.category === cat) return;
        state.category = cat;
        if (cat === '單拼' && state.selectedCodes.length > 1) {
          state.selectedCodes = [state.selectedCodes[0]];
        }
        state.activeSubcat = '全部';

        document.querySelectorAll('.cat-tab').forEach(t => {
          const active = t.dataset.cat === cat;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });

        const isStudent = cat === '單拼' || cat === '雙拼';
        document.getElementById('panel-student').classList.toggle('hidden', !isStudent);
        document.getElementById('panel-text-menu').classList.toggle('hidden', isStudent);

        if (isStudent) {
          renderStudentGrid();
        } else {
          renderTextMenu();
        }
        renderTicket();
      });
    });

    // Period manual toggle
    document.querySelectorAll('.period-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.period = btn.dataset.period;
        renderStudentGrid();
        renderTicket();
      });
    });

    // Custom dish input
    const customInput = document.getElementById('custom-dish-input');
    customInput.addEventListener('input', e => {
      state.customDish = e.target.value;
      renderTextMenu();
      renderTicket();
    });

    document.getElementById('clear-dish-input').addEventListener('click', () => {
      state.customDish = '';
      customInput.value = '';
      renderTextMenu();
      renderTicket();
    });

    // Drink chips & custom input
    const drinkInput = document.getElementById('drink-input');
    document.querySelectorAll('#drink-chips .chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#drink-chips .chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.drink = chip.dataset.drink;
        drinkInput.value = state.drink;
        renderTicket();
      });
    });

    drinkInput.addEventListener('input', e => {
      state.drink = e.target.value;
      document.querySelectorAll('#drink-chips .chip').forEach(c => {
        c.classList.toggle('active', c.dataset.drink === state.drink);
      });
      renderTicket();
    });

    // Submit local simulation order
    document.getElementById('submit-local-btn').addEventListener('click', () => {
      const name = state.name.trim();
      const dishInfo = getSelectedDishSummary();
      if (!name) {
        showFeedback('請先填寫你的姓名或別名！', true);
        document.getElementById('customer-name').focus();
        return;
      }
      if (!dishInfo.ready) {
        showFeedback(dishInfo.display, true);
        return;
      }

      const { price, cost } = PRICING[state.category];
      const drinkFee = isColdDrink(state.drink) ? 3 : 0;

      const newOrder = {
        id: `local-${Date.now()}`,
        source: 'local',
        date: state.date || todayHK,
        name,
        category: state.category,
        dish: dishInfo.code,
        dishDetail: dishInfo.display,
        drink: state.drink.trim(),
        received: price + drinkFee,
        paid: Number((cost + drinkFee).toFixed(1))
      };

      state.localOrders.unshift(newOrder);
      saveLocalOrders();
      renderLedger();
      showFeedback('已記錄到本機模擬訂單！（原版 Google Form 未受影響）');
    });

    // Copy WhatsApp text
    document.getElementById('copy-whatsapp-btn').addEventListener('click', async () => {
      const dishInfo = getSelectedDishSummary();
      if (!dishInfo.ready) {
        showFeedback('請先選擇飯盒菜式再複製落單文字。', true);
        return;
      }
      const text = buildWhatsAppText();
      try {
        await navigator.clipboard.writeText(text);
        showFeedback('已複製 WhatsApp 落單文字！');
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showFeedback('已複製 WhatsApp 落單文字！');
      }
    });

    // History filters
    document.querySelectorAll('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        state.historyFilter = pill.dataset.filter;
        document.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p === pill));
        renderLedger();
      });
    });

    document.getElementById('clear-local-orders-btn').addEventListener('click', () => {
      state.localOrders = [];
      saveLocalOrders();
      renderLedger();
    });

    // Lightbox for original menu photos
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbCap = document.getElementById('lightbox-caption');

    function closeLightbox() {
      lightbox.classList.add('hidden');
      lbImg.src = '';
    }

    document.querySelectorAll('.menu-zoom-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        lbImg.src = btn.dataset.img;
        lbImg.alt = btn.dataset.caption;
        lbCap.textContent = btn.dataset.caption;
        lightbox.classList.remove('hidden');
      });
    });

    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('lightbox-backdrop').addEventListener('click', closeLightbox);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
        closeLightbox();
      }
    });

    // Nav active highlight on click
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });

    // Initial renders
    updateCutoffClock();
    setInterval(updateCutoffClock, 1000);
    renderStudentGrid();
    renderTicket();
    renderLedger();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
