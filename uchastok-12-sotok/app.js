(() => {
  const SITE = { width: 40, height: 30 };

  const details = {
    house: {
      number: '01', symbol: 'Д', short: 'Дом', kicker: 'Жилая зона / основной объём', title: 'Сезонный дом',
      lead: 'Компактный дом ставим ближе к въезду, чтобы не тянуть коммуникации через весь участок и сохранить приватную глубину сада.',
      why: ['Короткий путь от парковки до входа.', 'Терраса смотрит в сад, а не на дорогу.', 'Из дома просматриваются газон и главная зона отдыха.'],
      in3d: ['Простая двускатная крыша 30–35°.', 'Терраса в уровень чистого пола.', 'Панорамное окно со стороны общего газона.'],
      materials: [['лиственница','#8f603e'],['графит','#343936'],['тёплый серый','#9c9b90']]
    },
    bath: {
      number: '02', symbol: 'Б', short: 'Баня', kicker: 'Тихая зона / дальний угол', title: 'Баня',
      lead: 'Баня уходит в спокойную часть участка. Перед входом остаётся место для настила, купели и скамьи под навесом.',
      why: ['Дым, шум и вечерний свет дальше от дома.', 'Рядом беседка, но между зданиями остаётся воздух.', 'Есть отдельный маршрут без прохода через газон.'],
      in3d: ['Фасад и кровля в одной системе с домом.', 'Настил не меньше 2,5 м глубиной.', 'Предусмотреть дровник и скрытый техблок.'],
      materials: [['термодерево','#795541'],['графит','#2f3532'],['камень','#77776e']]
    },
    gazebo: {
      number: '03', symbol: 'Бс', short: 'Беседка', kicker: 'Отдых / летняя столовая', title: 'Беседка',
      lead: 'Открытая летняя комната связывает дом, газон и баню. Здесь удобно собираться, не занимая террасу дома.',
      why: ['В центре маршрутов, но не посреди газона.', 'Хороший обзор участка.', 'Можно закрыть одну стену от ветра и соседей.'],
      in3d: ['Размер стола на 8–10 человек.', 'Вывод электричества и мягкий свет.', 'Место под гриль — с учётом безопасных расстояний.'],
      materials: [['дуб','#a67b4f'],['песочный','#c9b58c'],['чёрный металл','#292d2a']]
    },
    shed: {
      number: '04', symbol: 'Х', short: 'Бытовка', kicker: 'Хозяйство / хранение', title: 'Бытовка',
      lead: 'Небольшой хозяйственный блок прячем в зелени и связываем с отдельным служебным проходом.',
      why: ['Инвентарь не нужно носить через зону отдыха.', 'Есть подъезд или короткий путь от ворот.', 'Фасад можно экранировать рейкой и кустарником.'],
      in3d: ['Дверь шириной от 900 мм.', 'Навес для тачки и дров.', 'Серый фасад без визуального акцента.'],
      materials: [['серое дерево','#757a72'],['рейка','#8c6a49'],['цинк','#9a9c98']]
    },
    parking: {
      number: '05', symbol: 'Р', short: 'Парковка', kicker: 'Въезд / 2 автомобиля', title: 'Парковка',
      lead: 'Два места у ворот без длинного проезда через участок. Покрытие оставляем водопроницаемым.',
      why: ['Минимум дорогого мощения.', 'Машины не попадают в центр участка.', 'Рядом короткая дорожка к дому.'],
      in3d: ['Габарит не меньше 7,5 × 5 м.', 'Решётка со щебнем или отсевом.', 'Заложить уклон и линейный водоотвод.'],
      materials: [['щебень','#9a958a'],['газонная решётка','#64775b'],['сталь','#4f5551']]
    },
    lawn: {
      number: '06', symbol: 'Г', short: 'Поляна', kicker: 'Общий двор / свободная зона', title: 'Большая поляна',
      lead: 'Главная свободная площадь остаётся гибкой: игры, шезлонги, детский бассейн или просто чистый вид из дома.',
      why: ['Не блокирует будущие изменения.', 'Собирает все главные виды участка.', 'Создаёт ощущение пространства на 12 сотках.'],
      in3d: ['Не делать газон идеально прямоугольным.', 'Оставить теневую группу деревьев по краю.', 'Свет — низкими садовыми столбиками.'],
      materials: [['газон','#78945f'],['луговые травы','#a9aa71'],['берёза','#d9d5c5']]
    },
    garden: {
      number: '07', symbol: 'О', short: 'Огород', kicker: 'Сад / полезная зона', title: 'Огород и теплица',
      lead: 'Солнечную хозяйственную зону собираем компактно: грядки, ягодник, компост и небольшая теплица.',
      why: ['Достаточно солнца и короткий путь к бытовке.', 'Хозяйство не дробит центральный газон.', 'Легко скрыть живой изгородью.'],
      in3d: ['Теплица 3 × 6 м как опция.', 'Проходы не уже 700 мм.', 'Бочка или накопитель для полива рядом.'],
      materials: [['лиственница','#926942'],['земля','#725139'],['оцинковка','#a5aaa5']]
    },
    orchard: {
      number: '08', symbol: 'С', short: 'Сад', kicker: 'Зелёный фон / север', title: 'Плодовый сад',
      lead: 'Яблони, груши и ягодные кусты формируют зелёный задник, прикрывают бытовку и дают спокойную прогулочную часть.',
      why: ['Высокая зелень не затеняет южную часть участка.', 'Сад отделяет приватную глубину.', 'Посадки можно делать поэтапно.'],
      in3d: ['Деревья шагом примерно 3,5–4,5 м.', 'Добавить рябину, сирень и смородину.', 'Оставить проход для ухода и тачки.'],
      materials: [['яблоня','#537945'],['кора','#6f4b32'],['отсев','#a6967e']]
    },
    firepit: {
      number: '09', symbol: 'К', short: 'Костровая', kicker: 'Вечерняя зона / открытый огонь', title: 'Костровая',
      lead: 'Небольшая круглая площадка работает как отдельная садовая комната. Её положение — только композиционный ориентир: безопасность зависит от типа очага и окружающих материалов.',
      why: ['Не стоит на главном проходе.', 'Из дома и беседки видно, что происходит у огня.', 'По краю можно поставить 5–6 свободных кресел.'],
      in3d: ['Чаша переносная или заводская закрытая.', 'Негорючее основание шире зоны искр.', 'Отдельно перепроверить паспорт очага и местные ограничения.'],
      materials: [['гравий','#938a7a'],['кортен','#934f35'],['камень','#77766d']]
    }
  };

  const variants = {
    'open-lawn': {
      title: 'Большая поляна', subtitle: 'Простор и самое простое зонирование',
      objects: [
        { id:'parking', detail:'parking', type:'zone-parking', label:'Парковка', x:2, y:1, w:7.5, h:5 },
        { id:'house', detail:'house', type:'object-house', label:'Сезонный дом', dims:'9 × 7 м', x:4, y:7.5, w:9, h:7 },
        { id:'terrace', type:'object-deck', label:'Терраса', x:13, y:9, w:3.5, h:4 },
        { id:'shed', detail:'shed', type:'object-shed', label:'Бытовка', dims:'4 × 3 м', x:3, y:21.5, w:4, h:3 },
        { id:'bath', detail:'bath', type:'object-bath', label:'Баня', dims:'6 × 5 м', x:31, y:21, w:6, h:5 },
        { id:'bath-deck', type:'object-deck', label:'Настил', x:27.5, y:22.5, w:3.5, h:2.5 },
        { id:'gazebo', detail:'gazebo', type:'object-gazebo', label:'Беседка', dims:'5 × 4 м', x:25.5, y:14.5, w:5, h:4 },
        { id:'lawn', detail:'lawn', type:'zone-lawn', label:'Большая поляна', x:15.5, y:5.5, w:14.5, h:16.5 },
        { id:'garden', detail:'garden', type:'zone-garden', label:'Огород / теплица', x:32, y:8, w:6, h:10 },
        { id:'orchard', detail:'orchard', type:'zone-orchard', label:'Плодовый сад', x:9, y:24, w:19, h:4.5 }
      ],
      paths: [[[11,0],[11,6.5],[8.5,6.5],[8.5,7.5]], [[16.5,11],[24,11],[24,16.5],[30.5,16.5],[30.5,23.5],[31,23.5]]],
      trees: [[11,26],[15,26],[19,26],[23,26],[27,26]],
      gates: [{x:1.5,w:8.5,label:'въезд'},{x:10.6,w:1,label:'калитка'}],
      firepit: { x:20.5, y:17.3, r:2.1 }
    },
    'courtyard': {
      title:'Камерный двор', subtitle:'Уютный внутренний сад и скрытое хозяйство',
      objects: [
        { id:'parking', detail:'parking', type:'zone-parking', label:'Парковка', x:30.5, y:1, w:7.5, h:5.5 },
        { id:'house', detail:'house', type:'object-house', label:'Сезонный дом', dims:'10 × 8 м', x:4, y:6.5, w:10, h:8 },
        { id:'terrace', type:'object-deck', label:'Терраса', x:14, y:8.5, w:4, h:4 },
        { id:'bath', detail:'bath', type:'object-bath', label:'Баня', dims:'7 × 5,5 м', x:29, y:19, w:7, h:5.5 },
        { id:'bath-deck', type:'object-deck', label:'Настил', x:25.5, y:20.5, w:3.5, h:3 },
        { id:'gazebo', detail:'gazebo', type:'object-gazebo', label:'Беседка', dims:'5 × 4 м', x:19, y:14.5, w:5, h:4 },
        { id:'service-yard', type:'zone-service', label:'Хозяйственный двор', x:31.5, y:7, w:7, h:6 },
        { id:'shed', detail:'shed', type:'object-shed', label:'Бытовка', dims:'4 × 3,5 м', x:33, y:8, w:4, h:3.5 },
        { id:'lawn', detail:'lawn', type:'zone-lawn', label:'Закрытый газон', x:14.5, y:6.5, w:14, h:13.5 },
        { id:'orchard', detail:'orchard', type:'zone-orchard', label:'Тихий плодовый сад', x:3, y:17, w:13.5, h:11 },
        { id:'garden', detail:'garden', type:'zone-garden', label:'Грядки / ягодник', x:26, y:25, w:11.5, h:3.5 }
      ],
      paths: [
        [[27,0],[27,7],[27,16.75],[24,16.75]],
        [[27,10.5],[18,10.5],[14,10.5]],
        [[27,16.75],[27,22],[29,22]],
        [[17,13],[17,19.5],[27,19.5],[27,13]],
        [[17,19.5],[16,22.5]]
      ],
      trees: [[5,20],[9,20],[13,20],[5,24],[9,24],[13,24],[5,27],[9,27],[13,27]],
      gates: [{x:29.5,w:9.5,label:'въезд'},{x:26.5,w:1,label:'калитка'}],
      firepit: { x:22, y:8.2, r:1.8 }
    },
    'deep-house': {
      title:'Дом в глубине', subtitle:'Красивая перспектива и больше приватности',
      objects: [
        { id:'parking', detail:'parking', type:'zone-parking', label:'Парковка', x:31, y:1, w:7.5, h:5.5 },
        { id:'service-yard', type:'zone-service', label:'Хозяйственный двор', x:32, y:7, w:7, h:5.5 },
        { id:'shed', detail:'shed', type:'object-shed', label:'Бытовка', dims:'4 × 3 м', x:34, y:8, w:4, h:3 },
        { id:'house', detail:'house', type:'object-house', label:'Сезонный дом', dims:'10 × 7 м', x:17, y:20, w:10, h:7 },
        { id:'terrace', type:'object-deck', label:'Терраса', x:19, y:17.5, w:6, h:2.5 },
        { id:'bath', detail:'bath', type:'object-bath', label:'Баня', dims:'6 × 5,5 м', x:3, y:19.5, w:6, h:5.5 },
        { id:'bath-deck', type:'object-deck', label:'Настил', x:9, y:21, w:3, h:3 },
        { id:'gazebo', detail:'gazebo', type:'object-gazebo', label:'Беседка', dims:'5 × 4 м', x:18.5, y:10.5, w:5, h:4 },
        { id:'lawn', detail:'lawn', type:'zone-lawn', label:'Газон / луговой сад', x:11, y:4.5, w:18.5, h:13 },
        { id:'orchard', detail:'orchard', type:'zone-orchard', label:'Плодовая роща', x:3, y:6, w:7, h:11 },
        { id:'garden', detail:'garden', type:'zone-garden', label:'Огород / теплица', x:30, y:13, w:8, h:6 }
      ],
      paths: [
        [[20.5,0],[20.5,10.5]],
        [[21,14.5],[21,17.5],[22,17.5],[22,20]],
        [[21,17.5],[12,17.5],[12,22.25],[9,22.25]],
        [[23.5,12.5],[30,12.5],[30,16]],
        [[20.5,8],[16.5,8],[16.5,12],[16.2,12]]
      ],
      trees: [[5,8],[8,9],[5,12],[8,14],[5,16]],
      gates: [{x:30,w:9,label:'въезд'},{x:20,w:1,label:'калитка'}],
      firepit: { x:14, y:12, r:2.2 }
    }
  };

  const state = {
    variant:'open-lawn', active:null, scale:1, x:0, y:0, drag:null,
    viewMode:'plan', measureMode:false, measurePoints:[], suppressClick:false, seen:new Set()
  };
  const dashboard = document.querySelector('[data-dashboard]');
  const viewport = document.querySelector('[data-map-viewport]');
  const stage = document.querySelector('[data-plan-stage]');
  const plot = document.querySelector('[data-plot]');
  const rail = document.querySelector('[data-object-rail]');
  const drawer = document.querySelector('[data-detail-drawer]');
  const zoomOutput = document.querySelector('[data-zoom-output]');
  const toast = document.querySelector('[data-toast]');
  const mapStatus = document.querySelector('[data-map-status]');

  const pctX = value => `${value / SITE.width * 100}%`;
  const pctY = value => `${value / SITE.height * 100}%`;
  const objectStyle = object => `left:${pctX(object.x)};top:${pctY(SITE.height - object.y - object.h)};width:${pctX(object.w)};height:${pctY(object.h)}`;
  const buttonClass = object => object.type.startsWith('zone-') ? 'map-zone' : 'map-object';

  function renderMap() {
    const variant = variants[state.variant];
    document.querySelector('[data-variant-title]').textContent = variant.title;
    document.querySelector('[data-variant-subtitle]').textContent = variant.subtitle;
    const visibleLayers = [...document.querySelectorAll('[data-layer]')]
      .filter(input => input.checked)
      .map(input => `show-${input.dataset.layer}`);
    plot.className = `plot ${visibleLayers.join(' ')}${state.viewMode === 'aerial' ? ' is-aerial' : ''}`;
    plot.innerHTML = '<div class="setback-layer" aria-hidden="true"><i class="setback-house"></i><i class="setback-outbuildings"></i></div>';

    variant.paths.forEach(points => renderPath(points));
    variant.objects.forEach(object => {
      const el = document.createElement(object.detail ? 'button' : 'div');
      el.className = `${buttonClass(object)} ${object.type}`;
      el.style.cssText = objectStyle(object);
      el.dataset.object = object.detail || '';
      if (object.detail) {
        el.type = 'button';
        el.setAttribute('aria-label', `${object.label}. Открыть описание`);
        el.innerHTML = `<span class="hotspot-number">${details[object.detail].number}</span><span class="object-label">${object.label}${object.dims ? `<small>${object.dims}</small>` : ''}</span>`;
        el.addEventListener('click', () => openDetail(object.detail));
      } else {
        el.innerHTML = `<span class="object-label">${object.label}</span>`;
      }
      plot.append(el);
    });

    variant.trees.forEach(([x,y]) => {
      const tree = document.createElement('i');
      tree.className = 'tree-dot';
      tree.style.left = pctX(x);
      tree.style.bottom = pctY(y);
      plot.append(tree);
    });

    variant.gates.forEach(gateData => {
      const gate = document.createElement('i');
      gate.className = 'gate';
      gate.style.left = pctX(gateData.x);
      gate.style.width = pctX(gateData.w);
      gate.dataset.label = gateData.label;
      plot.append(gate);
    });

    if (variant.firepit) {
      const fire = variant.firepit;
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'firepit';
      el.dataset.object = 'firepit';
      el.setAttribute('aria-label', 'Костровая. Открыть описание');
      el.style.left = pctX(fire.x - fire.r);
      el.style.top = pctY(SITE.height - fire.y - fire.r);
      el.style.width = pctX(fire.r * 2);
      el.style.height = pctY(fire.r * 2);
      el.innerHTML = `<span class="hotspot-number">${details.firepit.number}</span><span class="object-label">Костровая</span>`;
      el.addEventListener('click', () => openDetail('firepit'));
      plot.append(el);
    }

    renderMeasure();
    renderRail();
    applySelection();
  }

  function renderPath(points) {
    for (let index = 0; index < points.length - 1; index += 1) {
      const [x1,y1] = points[index];
      const [x2,y2] = points[index + 1];
      const dx = (x2 - x1) / SITE.width * 100;
      const dy = (y2 - y1) / SITE.height * 100;
      const ratio = plot.clientWidth ? plot.clientHeight / plot.clientWidth : .75;
      const angle = Math.atan2(-dy * ratio, dx) * 180 / Math.PI;
      const length = Math.hypot(dx, dy * ratio) / Math.max(1, Math.cos(Math.atan2(dy * ratio, dx)) || 1);
      const segment = document.createElement('i');
      segment.className = 'path-segment';
      segment.style.left = `${x1 / SITE.width * 100}%`;
      segment.style.top = `${(SITE.height - y1) / SITE.height * 100}%`;
      segment.style.width = `${Math.hypot(dx, dy * ratio)}%`;
      segment.style.transform = `rotate(${angle}deg)`;
      plot.append(segment);
    }
  }

  function renderRail() {
    const present = new Set(variants[state.variant].objects.map(item => item.detail).filter(Boolean));
    if (variants[state.variant].firepit) present.add('firepit');
    rail.innerHTML = '';
    Object.entries(details).filter(([id]) => present.has(id)).forEach(([id, detail]) => {
      const button = document.createElement('button');
      button.className = 'rail-item';
      button.type = 'button';
      button.dataset.object = id;
      button.innerHTML = `<span>${detail.number}</span><strong>${detail.short}</strong>`;
      button.addEventListener('click', () => openDetail(id));
      rail.append(button);
    });
    const totalOutput = document.querySelector('[data-object-total]');
    if (totalOutput) totalOutput.textContent = String(rail.children.length);
    updateCounter();
  }

  function openDetail(id, updateHash = true) {
    const detail = details[id];
    if (!detail) return;
    state.active = id;
    state.seen.add(id);
    drawer.querySelector('[data-detail-number]').textContent = detail.number;
    drawer.querySelector('[data-detail-kicker]').textContent = detail.kicker;
    drawer.querySelector('[data-detail-title]').textContent = detail.title;
    drawer.querySelector('[data-detail-lead]').textContent = detail.lead;
    const object = variants[state.variant].objects.find(item => item.detail === id);
    const fire = id === 'firepit' ? variants[state.variant].firepit : null;
    const area = object ? Math.round(object.w * object.h * 10) / 10 : fire ? Math.round(Math.PI * fire.r * fire.r * 10) / 10 : '—';
    const primarySize = object?.dims || (object ? `${object.w} × ${object.h} м` : fire ? `Ø ${fire.r * 2} м` : '—');
    const centerX = object ? object.x + object.w / 2 : fire?.x;
    const centerY = object ? object.y + object.h / 2 : fire?.y;
    drawer.querySelector('[data-detail-metrics]').innerHTML = [
      [primarySize, 'габарит'],
      [`${area} м²`, 'площадь зоны'],
      [`X ${centerX?.toFixed(1).replace('.', ',')} · Y ${centerY?.toFixed(1).replace('.', ',')}`, 'центр привязки']
    ].map(([value,label]) => `<div class="metric"><strong>${value}</strong><span>${label}</span></div>`).join('');
    drawer.querySelector('[data-detail-why]').innerHTML = detail.why.map(item => `<li>${item}</li>`).join('');
    drawer.querySelector('[data-detail-3d]').innerHTML = detail.in3d.map(item => `<li>${item}</li>`).join('');
    drawer.querySelector('[data-detail-materials]').innerHTML = detail.materials.map(([name,color]) => `<div class="material" style="--swatch:${color}"><span>${name}</span></div>`).join('');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden','false');
    applySelection();
    updateCounter();
    if (updateHash) history.replaceState(null, '', `#${state.variant}/${id}`);
  }

  function closeDetail(updateHash = true) {
    state.active = null;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden','false');
    applySelection();
    if (updateHash) history.replaceState(null, '', `#${state.variant}`);
  }

  function applySelection() {
    document.querySelectorAll('[data-object]').forEach(el => el.classList.toggle('is-active', Boolean(state.active) && el.dataset.object === state.active));
  }

  function updateCounter() {
    const total = rail.children.length;
    const seenPresent = [...state.seen].filter(id => [...rail.children].some(el => el.dataset.object === id)).length;
    document.querySelector('[data-open-count]').textContent = `${String(seenPresent).padStart(2,'0')} / ${String(total).padStart(2,'0')}`;
  }

  function setVariant(id, updateHash = true) {
    if (!variants[id]) return;
    state.variant = id;
    state.active = null;
    document.querySelectorAll('[data-variant]').forEach(button => {
      const active = button.dataset.variant === id;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });
    closeDetail(false);
    state.measurePoints = [];
    renderMap();
    fitMap();
    if (updateHash) history.replaceState(null, '', `#${id}`);
  }

  function renderTransform() {
    stage.style.transform = `translate(calc(-50% + ${state.x}px), calc(-48% + ${state.y}px)) scale(${state.scale})`;
    zoomOutput.value = `${Math.round(state.scale * 100)}%`;
  }

  function setScale(next) {
    state.scale = Math.min(2.8, Math.max(.5, next));
    renderTransform();
  }

  function fitMap() {
    state.scale = 1;
    state.x = 0;
    state.y = 0;
    renderTransform();
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('is-visible'), 1800);
  }

  function nextObject() {
    const ids = [...rail.children].map(el => el.dataset.object);
    const current = Math.max(0, ids.indexOf(state.active));
    openDetail(ids[(current + 1) % ids.length]);
  }

  function setViewMode(mode) {
    state.viewMode = mode === 'aerial' ? 'aerial' : 'plan';
    document.querySelectorAll('[data-view-mode]').forEach(button => {
      const active = button.dataset.viewMode === state.viewMode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    plot.classList.toggle('is-aerial', state.viewMode === 'aerial');
    showToast(state.viewMode === 'aerial' ? 'Включён вид с высоты' : 'Включена точная схема');
  }

  function toggleMeasure() {
    state.measureMode = !state.measureMode;
    if (!state.measureMode) state.measurePoints = [];
    const measureButton = document.querySelector('[data-action="measure"]');
    measureButton.classList.toggle('is-active', state.measureMode);
    measureButton.setAttribute('aria-pressed', String(state.measureMode));
    viewport.classList.toggle('is-measuring', state.measureMode);
    mapStatus.textContent = state.measureMode
      ? 'Линейка: поставь две точки на участке'
      : 'Зажми ЛКМ и двигай · колесо меняет масштаб';
    renderMeasure();
  }

  function handleMeasureClick(event) {
    if (state.suppressClick) {
      event.preventDefault();
      event.stopImmediatePropagation();
      state.suppressClick = false;
      return;
    }
    if (!state.measureMode) return;
    event.preventDefault();
    event.stopPropagation();
    const rect = plot.getBoundingClientRect();
    const point = {
      x: Math.max(0, Math.min(SITE.width, (event.clientX - rect.left) / rect.width * SITE.width)),
      y: Math.max(0, Math.min(SITE.height, SITE.height - (event.clientY - rect.top) / rect.height * SITE.height))
    };
    if (state.measurePoints.length >= 2) state.measurePoints = [];
    state.measurePoints.push(point);
    renderMeasure();
    if (state.measurePoints.length === 2) {
      const [a,b] = state.measurePoints;
      const distance = Math.hypot(b.x - a.x, b.y - a.y);
      mapStatus.textContent = `Расстояние: ${distance.toFixed(1).replace('.', ',')} м · кликни ещё раз для новой линейки`;
    } else {
      mapStatus.textContent = 'Первая точка стоит · выбери вторую';
    }
  }

  function renderMeasure() {
    plot.querySelectorAll('.measure-point, .measure-line, .measure-label').forEach(el => el.remove());
    state.measurePoints.forEach(point => {
      const dot = document.createElement('i');
      dot.className = 'measure-point';
      dot.style.left = pctX(point.x);
      dot.style.top = pctY(SITE.height - point.y);
      plot.append(dot);
    });
    if (state.measurePoints.length !== 2) return;
    const [a,b] = state.measurePoints;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const distance = Math.hypot(dx,dy);
    const line = document.createElement('i');
    line.className = 'measure-line';
    line.style.left = pctX(a.x);
    line.style.top = pctY(SITE.height - a.y);
    line.style.width = pctX(distance);
    line.style.transform = `rotate(${Math.atan2(-dy,dx) * 180 / Math.PI}deg)`;
    const label = document.createElement('span');
    label.className = 'measure-label';
    label.style.left = pctX((a.x + b.x) / 2);
    label.style.top = pctY(SITE.height - (a.y + b.y) / 2);
    label.textContent = `${distance.toFixed(1).replace('.', ',')} м`;
    plot.append(line,label);
  }

  function focusSelected() {
    if (!state.active) return;
    const object = variants[state.variant].objects.find(item => item.detail === state.active);
    const fire = state.active === 'firepit' ? variants[state.variant].firepit : null;
    const cx = object ? object.x + object.w / 2 : fire?.x;
    const cy = object ? object.y + object.h / 2 : fire?.y;
    if (cx == null || cy == null) return;
    state.scale = 1.65;
    const unit = stage.offsetWidth / SITE.width;
    state.x = -(cx - SITE.width / 2) * unit * state.scale;
    state.y = (cy - SITE.height / 2) * unit * state.scale;
    renderTransform();
    showToast('Объект показан крупнее');
  }

  async function copyCurrentLink() {
    try {
      await navigator.clipboard.writeText(location.href);
      showToast('Ссылка на объект скопирована');
    } catch {
      showToast('Не удалось скопировать — адрес уже в строке браузера');
    }
  }

  function applyHash() {
    const [variantId, objectId] = location.hash.replace(/^#/,'').split('/');
    const chosen = variants[variantId] ? variantId : 'open-lawn';
    setVariant(chosen, false);
    if (objectId && details[objectId]) openDetail(objectId, false);
  }

  document.querySelectorAll('[data-variant]').forEach(button => button.addEventListener('click', () => setVariant(button.dataset.variant)));
  document.querySelector('[data-action="zoom-in"]').addEventListener('click', () => setScale(state.scale + .15));
  document.querySelector('[data-action="zoom-out"]').addEventListener('click', () => setScale(state.scale - .15));
  document.querySelector('[data-action="fit"]').addEventListener('click', fitMap);
  const setExpanded = expanded => {
    const fullscreenButton = document.querySelector('[data-action="fullscreen"]');
    viewport.classList.toggle('is-expanded', expanded);
    fullscreenButton.textContent = expanded ? 'Закрыть' : 'На весь экран';
    fullscreenButton.setAttribute('aria-expanded', String(expanded));
    fullscreenButton.setAttribute('aria-label', expanded ? 'Закрыть карту на весь экран' : 'Открыть карту на весь экран');
    if (expanded) fitMap();
  };
  document.querySelector('[data-action="fullscreen"]').addEventListener('click', () => {
    setExpanded(!viewport.classList.contains('is-expanded'));
  });
  document.querySelector('[data-action="print"]').addEventListener('click', () => window.print());
  document.querySelector('[data-action="measure"]').addEventListener('click', toggleMeasure);
  document.querySelector('[data-action="close-detail"]').addEventListener('click', () => closeDetail());
  document.querySelector('[data-action="next-object"]').addEventListener('click', nextObject);
  document.querySelector('[data-action="focus-selected"]').addEventListener('click', focusSelected);
  document.querySelector('[data-action="copy-link"]').addEventListener('click', copyCurrentLink);
  document.querySelector('[data-action="assumptions"]').addEventListener('click', () => document.querySelector('[data-info-dialog]').showModal());
  document.querySelectorAll('[data-action="close-assumptions"]').forEach(button => button.addEventListener('click', () => document.querySelector('[data-info-dialog]').close()));
  document.querySelectorAll('[data-layer]').forEach(input => input.addEventListener('change', () => {
    plot.classList.toggle(`show-${input.dataset.layer}`, input.checked);
  }));
  document.querySelectorAll('[data-view-mode]').forEach(button => button.addEventListener('click', () => setViewMode(button.dataset.viewMode)));
  plot.addEventListener('click', handleMeasureClick, true);
  plot.addEventListener('pointermove', event => {
    if (state.measureMode || state.drag) return;
    const rect = plot.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * SITE.width;
    const y = SITE.height - (event.clientY - rect.top) / rect.height * SITE.height;
    mapStatus.textContent = `Координаты: X ${x.toFixed(1).replace('.', ',')} · Y ${y.toFixed(1).replace('.', ',')} м`;
  });
  plot.addEventListener('pointerleave', () => {
    if (!state.measureMode && !state.drag) mapStatus.textContent = 'Зажми ЛКМ и двигай · колесо меняет масштаб';
  });

  viewport.addEventListener('wheel', event => {
    event.preventDefault();
    setScale(state.scale + (event.deltaY < 0 ? .1 : -.1));
  }, { passive:false });
  viewport.addEventListener('dblclick', event => { if (!event.target.closest('[data-object]')) fitMap(); });
  viewport.addEventListener('pointerdown', event => {
    if (state.measureMode) return;
    if (event.target.closest('.map-controls, label, input')) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    state.drag = {
      pointerId:event.pointerId,
      clientX:event.clientX,
      clientY:event.clientY,
      x:state.x,
      y:state.y,
      moved:false
    };
  });
  viewport.addEventListener('pointermove', event => {
    if (!state.drag || event.pointerId !== state.drag.pointerId) return;
    const deltaX = event.clientX - state.drag.clientX;
    const deltaY = event.clientY - state.drag.clientY;
    if (!state.drag.moved && Math.hypot(deltaX,deltaY) > 5) {
      state.drag.moved = true;
      viewport.setPointerCapture(event.pointerId);
    }
    if (!state.drag.moved) return;
    event.preventDefault();
    state.x = state.drag.x + deltaX;
    state.y = state.drag.y + deltaY;
    renderTransform();
  });
  viewport.addEventListener('pointerup', event => {
    if (!state.drag || event.pointerId !== state.drag.pointerId) return;
    state.suppressClick = Boolean(state.drag?.moved);
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    state.drag = null;
    setTimeout(() => { state.suppressClick = false; }, 0);
  });
  viewport.addEventListener('pointercancel', event => {
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    state.drag = null;
  });
  viewport.addEventListener('dragstart', event => event.preventDefault());
  viewport.addEventListener('keydown', event => {
    if (event.key === '+' || event.key === '=') setScale(state.scale + .15);
    if (event.key === '-') setScale(state.scale - .15);
    if (event.key === '0') fitMap();
    if (event.key === 'Escape') {
      if (viewport.classList.contains('is-expanded')) {
        setExpanded(false);
      } else if (state.measureMode) toggleMeasure();
      else closeDetail();
    }
  });
  window.addEventListener('hashchange', applyHash);
  window.addEventListener('resize', () => renderMap());

  applyHash();
})();
