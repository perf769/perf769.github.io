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
    },
    'custom': {
      title:'Свободная планировка', subtitle:'Добавляй объекты и расставляй их прямо на участке',
      objects: [], paths: [], trees: [],
      gates: [{x:1.5,w:8.5,label:'въезд'},{x:10.6,w:1,label:'калитка'}],
      firepit: null
    }
  };

  const STORAGE_KEY = 'uchastok-12-sotok-planner-v1';
  const aerialPhotos = {
    'open-lawn':'./aerial-open-lawn.webp',
    'courtyard':'./aerial-courtyard.webp',
    'deep-house':'./aerial-deep-house.webp'
  };
  const accessoryOwners = { terrace:'house', 'bath-deck':'bath', 'service-yard':'shed' };
  const customDefaults = {
    house:   { id:'house', detail:'house', type:'object-house', label:'Сезонный дом', dims:'9 × 7 м', x:11, y:3, w:9, h:7, placed:false },
    bath:    { id:'bath', detail:'bath', type:'object-bath', label:'Баня', dims:'6 × 5 м', x:31, y:22, w:6, h:5, placed:false },
    gazebo:  { id:'gazebo', detail:'gazebo', type:'object-gazebo', label:'Беседка', dims:'5 × 4 м', x:19, y:13, w:5, h:4, placed:false },
    shed:    { id:'shed', detail:'shed', type:'object-shed', label:'Бытовка', dims:'4 × 3 м', x:34, y:3, w:4, h:3, placed:false },
    parking: { id:'parking', detail:'parking', type:'zone-parking', label:'Парковка', dims:'7,5 × 5 м', x:3, y:1, w:7.5, h:5, placed:false },
    lawn:    { id:'lawn', detail:'lawn', type:'zone-lawn', label:'Поляна', dims:'14 × 10 м', x:13, y:8, w:14, h:10, placed:false },
    garden:  { id:'garden', detail:'garden', type:'zone-garden', label:'Огород / теплица', dims:'7 × 8 м', x:31, y:10, w:7, h:8, placed:false },
    orchard: { id:'orchard', detail:'orchard', type:'zone-orchard', label:'Плодовый сад', dims:'10 × 6 м', x:4, y:21, w:10, h:6, placed:false },
    firepit: { id:'firepit', detail:'firepit', type:'firepit', shape:'circle', label:'Костровая', dims:'Ø 4,2 м', x:23, y:18, w:4.2, h:4.2, placed:false }
  };
  const customSizeLimits = {
    house:[4,15], bath:[3,10], gazebo:[2.5,10], shed:[2,8], parking:[2.5,15],
    lawn:[3,30], garden:[2,20], orchard:[3,30], firepit:[2,8]
  };

  const state = {
    variant:'open-lawn', active:null, customSelected:null, scale:1, x:0, y:0, drag:null,
    viewMode:'plan', viewModeRequest:0, measureMode:false, measurePoints:[], suppressClick:false,
    seenByVariant: Object.fromEntries(Object.keys(variants).map(id => [id, new Set()])),
    hiddenByVariant: Object.fromEntries(Object.keys(variants).map(id => [id, new Set()])),
    customLayout: Object.fromEntries(Object.entries(customDefaults).map(([id, object]) => [id, { ...object }]))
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
  const overview = document.querySelector('.inspector-overview');
  const customBuilder = document.querySelector('[data-custom-builder]');
  const customCatalog = document.querySelector('[data-custom-catalog]');
  const customEditor = document.querySelector('[data-custom-editor]');
  const customPanelToggle = document.querySelector('[data-action="custom-panel-toggle"]');

  const pctX = value => `${value / SITE.width * 100}%`;
  const pctY = value => `${value / SITE.height * 100}%`;
  const objectStyle = object => `left:${pctX(object.x)};top:${pctY(SITE.height - object.y - object.h)};width:${pctX(object.w)};height:${pctY(object.h)}`;
  const buttonClass = object => object.type.startsWith('zone-') ? 'map-zone' : 'map-object';
  const visibilityIcon = visible => `<svg class="visibility-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.8"/>${visible ? '' : '<path class="visibility-slash" d="m4 4 16 16"/>'}</svg>`;

  const normalizeVariantId = id => id === 'free-layout' ? 'custom' : id;
  const isCustomVariant = () => state.variant === 'custom';
  const hiddenObjects = (variantId = state.variant) => state.hiddenByVariant[variantId] || new Set();
  const isObjectVisible = id => isCustomVariant()
    ? Boolean(state.customLayout[id]?.placed)
    : !hiddenObjects().has(id);

  function getVariantObjects() {
    if (isCustomVariant()) return Object.values(state.customLayout).filter(object => object.placed);
    return variants[state.variant].objects;
  }

  function getObjectRecord(id) {
    if (isCustomVariant()) return state.customLayout[id]?.placed ? state.customLayout[id] : null;
    const object = variants[state.variant].objects.find(item => item.detail === id);
    if (object) return object;
    const fire = id === 'firepit' ? variants[state.variant].firepit : null;
    if (!fire) return null;
    return {
      id:'firepit', detail:'firepit', type:'firepit', shape:'circle', label:'Костровая',
      dims:`Ø ${String(fire.r * 2).replace('.', ',')} м`,
      x:fire.x - fire.r, y:fire.y - fire.r, w:fire.r * 2, h:fire.r * 2, r:fire.r
    };
  }

  function clampCustomObject(object) {
    object.x = Math.max(0, Math.min(SITE.width - object.w, Number(object.x) || 0));
    object.y = Math.max(0, Math.min(SITE.height - object.h, Number(object.y) || 0));
    return object;
  }

  function restorePlannerState() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!stored || typeof stored !== 'object') return;
      Object.entries(stored.hidden || {}).forEach(([variantId, ids]) => {
        if (!state.hiddenByVariant[variantId] || !Array.isArray(ids)) return;
        state.hiddenByVariant[variantId] = new Set(ids.filter(id => details[id]));
      });
      Object.entries(stored.custom || {}).forEach(([id, saved]) => {
        if (!customDefaults[id] || !saved || typeof saved !== 'object') return;
        const [min,max] = customSizeLimits[id] || [1,20];
        const w = Math.max(min, Math.min(Math.min(max, SITE.width), Number(saved.w) || customDefaults[id].w));
        const h = Math.max(min, Math.min(Math.min(max, SITE.height), Number(saved.h) || customDefaults[id].h));
        const object = { ...customDefaults[id], x:Number(saved.x), y:Number(saved.y), w, h, placed:Boolean(saved.placed) };
        state.customLayout[id] = clampCustomObject(object);
      });
    } catch {
      // Private browsing and stale local data must not break the planner.
    }
  }

  function savePlannerState() {
    try {
      const hidden = Object.fromEntries(Object.entries(state.hiddenByVariant).map(([id, values]) => [id, [...values]]));
      const custom = Object.fromEntries(Object.entries(state.customLayout).map(([id, object]) => [id, {
        x:object.x, y:object.y, w:object.w, h:object.h, placed:Boolean(object.placed)
      }]));
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ version:1, hidden, custom }));
    } catch {
      showToast('Не удалось сохранить раскладку в этом браузере');
    }
  }

  function getVisibleObjectIds() {
    if (isCustomVariant()) return Object.keys(details).filter(id => state.customLayout[id]?.placed);
    const present = new Set(variants[state.variant].objects.map(item => item.detail).filter(Boolean));
    if (variants[state.variant].firepit) present.add('firepit');
    return Object.keys(details).filter(id => present.has(id) && !hiddenObjects().has(id));
  }

  function renderMap() {
    const variant = variants[state.variant];
    document.querySelector('[data-variant-title]').textContent = variant.title;
    document.querySelector('[data-variant-subtitle]').textContent = variant.subtitle;
    const visibleLayers = [...document.querySelectorAll('[data-layer]')]
      .filter(input => input.checked)
      .map(input => `show-${input.dataset.layer}`);
    dashboard.classList.toggle('is-custom-variant', isCustomVariant());
    plot.className = `plot ${visibleLayers.join(' ')}${state.viewMode === 'aerial' ? ' is-aerial' : ''}${isCustomVariant() ? ' is-custom is-custom-layout' : ''}`;
    const aerialPhoto = aerialPhotos[state.variant];
    plot.innerHTML = `${aerialPhoto ? `<img class="aerial-photo" src="${aerialPhoto}" alt="" aria-hidden="true" draggable="false">` : ''}<div class="setback-layer" aria-hidden="true"><i class="setback-house"></i><i class="setback-outbuildings"></i></div>`;
    const overviewImage = document.querySelector('[data-overview-image]');
    const overviewTitle = document.querySelector('[data-overview-title]');
    if (overviewImage && aerialPhoto) overviewImage.src = aerialPhoto;
    if (overviewTitle && aerialPhoto) overviewTitle.textContent = `Вид с высоты · ${variant.title}`;

    variant.paths.forEach(points => renderPath(points));
    getVariantObjects().forEach(object => {
      const owner = accessoryOwners[object.id];
      if (owner && hiddenObjects().has(owner)) return;
      if (object.detail && !isObjectVisible(object.detail)) return;
      const interactive = Boolean(object.detail);
      const el = document.createElement(interactive ? 'button' : 'div');
      const mapClass = object.shape === 'circle' ? 'firepit' : buttonClass(object);
      el.className = `${mapClass} ${object.type}${isCustomVariant() ? ' is-draggable' : ''}`;
      el.style.cssText = objectStyle(object);
      el.dataset.object = object.detail || '';
      if (isCustomVariant() && interactive) el.dataset.customObject = object.detail;
      if (interactive) {
        el.type = 'button';
        el.setAttribute('aria-label', isCustomVariant()
          ? `${object.label}. Открыть описание; удерживайте и перетаскивайте для перемещения`
          : `${object.label}. Открыть описание`);
        const dimensions = isCustomVariant() ? `${formatDecimal(object.w)} × ${formatDecimal(object.h)} м` : object.dims;
        el.innerHTML = `${isCustomVariant() ? '<span class="drag-handle" aria-hidden="true">⠿</span>' : ''}<span class="hotspot-number">${details[object.detail].number}</span><span class="object-label">${object.label}${dimensions ? `<small>${dimensions}</small>` : ''}</span>`;
        el.addEventListener('click', () => isCustomVariant() ? selectCustomObject(object.detail) : openDetail(object.detail));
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

    if (variant.firepit && !hiddenObjects().has('firepit')) {
      const fire = getObjectRecord('firepit');
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'firepit';
      el.dataset.object = 'firepit';
      el.setAttribute('aria-label', 'Костровая. Открыть описание');
      el.style.cssText = objectStyle(fire);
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
    const custom = isCustomVariant();
    if (overview) overview.hidden = custom;
    if (customBuilder) customBuilder.hidden = !custom;
    rail.innerHTML = '';
    rail.classList.remove('is-custom-toolbox');
    if (custom) {
      renderCustomBuilder();
      const totalOutput = document.querySelector('[data-object-total]');
      if (totalOutput) totalOutput.textContent = String(getVisibleObjectIds().length);
      updateCounter();
      return;
    }
    const present = new Set(variants[state.variant].objects.map(item => item.detail).filter(Boolean));
    if (variants[state.variant].firepit) present.add('firepit');
    Object.entries(details).filter(([id]) => present.has(id)).forEach(([id, detail]) => {
      const visible = !hiddenObjects().has(id);
      const row = document.createElement('div');
      row.className = `rail-row ${visible ? 'is-visible is-placed' : 'is-hidden'}`;
      row.dataset.objectId = id;
      const button = document.createElement('button');
      button.className = `rail-item${visible ? '' : ' is-hidden-on-map'}`;
      button.type = 'button';
      button.dataset.object = id;
      button.innerHTML = `<span>${detail.number}</span><strong>${detail.short}</strong>`;
      button.disabled = !visible;
      button.setAttribute('aria-disabled', String(!visible));
      button.addEventListener('click', () => openDetail(id));
      const toggle = document.createElement('button');
      toggle.className = `rail-visibility-toggle visibility-toggle${visible ? '' : ' is-off'}`;
      toggle.type = 'button';
      toggle.dataset.toggleObject = id;
      toggle.setAttribute('aria-pressed', String(visible));
      toggle.setAttribute('aria-label', `${visible ? 'Скрыть' : 'Вернуть'} объект «${detail.title}» на карте`);
      toggle.title = visible ? 'Скрыть на карте' : 'Вернуть на карту';
      toggle.innerHTML = visibilityIcon(visible);
      toggle.addEventListener('click', () => toggleObjectVisibility(id));
      row.append(button, toggle);
      rail.append(row);
    });
    const totalOutput = document.querySelector('[data-object-total]');
    if (totalOutput) totalOutput.textContent = String(getVisibleObjectIds().length);
    updateCounter();
  }

  function renderCustomBuilder() {
    if (!customCatalog || !customEditor) return;
    const placedIds = Object.keys(details).filter(id => state.customLayout[id]?.placed);
    if (!state.customSelected || !state.customLayout[state.customSelected]?.placed) {
      state.customSelected = placedIds[0] || null;
    }
    customCatalog.innerHTML = '';
    Object.entries(details).forEach(([id, detail]) => {
      const placed = Boolean(state.customLayout[id]?.placed);
      const row = document.createElement('div');
      row.className = `custom-catalog-row ${placed ? 'is-placed' : 'is-available'}${state.customSelected === id ? ' is-selected' : ''}`;
      row.dataset.objectId = id;
      const select = document.createElement('button');
      select.type = 'button';
      select.className = `custom-catalog-item custom-catalog-select${state.customSelected === id ? ' is-selected' : ''}`;
      select.dataset.object = id;
      select.disabled = !placed;
      select.setAttribute('aria-disabled', String(!placed));
      select.setAttribute('aria-pressed', String(placed));
      select.innerHTML = `<span>${detail.number}</span><strong>${detail.short}</strong>`;
      select.addEventListener('click', () => selectCustomObject(id));
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = `custom-catalog-toggle visibility-toggle${placed ? '' : ' is-off'}`;
      toggle.dataset.customToggle = id;
      toggle.setAttribute('aria-pressed', String(placed));
      toggle.setAttribute('aria-label', `${placed ? 'Убрать' : 'Добавить'} объект «${detail.title}»`);
      toggle.innerHTML = `<span aria-hidden="true">${placed ? '−' : '+'}</span>`;
      toggle.addEventListener('click', () => toggleObjectVisibility(id));
      row.append(select, toggle);
      customCatalog.append(row);
    });
    renderCustomEditor();
  }

  function renderCustomEditor() {
    if (!customEditor) return;
    const object = state.customSelected ? state.customLayout[state.customSelected] : null;
    customEditor.innerHTML = '';
    if (!object?.placed) {
      customEditor.className = 'custom-editor custom-empty is-empty';
      customEditor.innerHTML = '<p><strong>Пустой участок</strong><span>Добавь объекты кнопками выше. Положение и размеры сохранятся автоматически.</span></p>';
      const reset = document.createElement('button');
      reset.type = 'button';
      reset.className = 'custom-layout-reset';
      reset.dataset.action = 'reset-custom';
      reset.textContent = 'Очистить сохранённую схему';
      reset.disabled = !getVisibleObjectIds().length;
      reset.addEventListener('click', resetCustomLayout);
      customEditor.append(reset);
      return;
    }
    const detail = details[object.detail];
    const limits = customSizeLimits[object.detail] || [1,20];
    customEditor.className = 'custom-editor has-selection';
    customEditor.innerHTML = `
      <div class="custom-editor-title"><span>${detail.number}</span><strong>${detail.title}</strong></div>
      <div class="custom-editor-fields custom-size-controls">
        <label><span>Ширина, м</span><input type="number" inputmode="decimal" data-size-axis="w" min="${limits[0]}" max="${Math.min(limits[1], SITE.width)}" step="0.5" value="${object.w}"></label>
        <label><span>Длина, м</span><input type="number" inputmode="decimal" data-size-axis="h" min="${limits[0]}" max="${Math.min(limits[1], SITE.height)}" step="0.5" value="${object.h}"></label>
      </div>
      <small>X ${formatDecimal(object.x)} · Y ${formatDecimal(object.y)} м · изменения сохраняются автоматически</small>`;
    customEditor.querySelectorAll('[data-size-axis]').forEach(input => {
      input.addEventListener('input', () => updateCustomSize(object.detail, input, false));
      input.addEventListener('change', () => updateCustomSize(object.detail, input, true));
    });
  }

  function selectCustomObject(id) {
    const object = state.customLayout[id];
    if (!isCustomVariant() || !object?.placed) return;
    state.active = null;
    state.customSelected = id;
    drawer.classList.remove('is-open');
    renderCustomBuilder();
    applySelection();
    mapStatus.textContent = `${details[id].short}: перетащи объект на карте или задай его размер справа`;
    history.replaceState(null, '', '#custom');
  }

  function toggleObjectVisibility(id) {
    if (!details[id]) return;
    const custom = isCustomVariant();
    let nowVisible;
    if (custom) {
      const object = state.customLayout[id];
      object.placed = !object.placed;
      nowVisible = object.placed;
      state.active = null;
      state.customSelected = nowVisible ? id : (state.customSelected === id ? null : state.customSelected);
      drawer.classList.remove('is-open');
    } else {
      const hidden = hiddenObjects();
      if (hidden.has(id)) {
        hidden.delete(id);
        nowVisible = true;
      } else {
        hidden.add(id);
        nowVisible = false;
      }
    }
    if (!nowVisible && state.active === id) closeDetail(false);
    const returnedToPlan = !custom && !nowVisible && state.viewMode === 'aerial';
    if (returnedToPlan) {
      state.viewMode = 'plan';
      syncViewModeButtons();
    }
    savePlannerState();
    renderMap();
    syncViewModeButtons();
    if (custom) {
      history.replaceState(null, '', '#custom');
      if (nowVisible) mapStatus.textContent = `${details[id].short}: перетащи объект на карте или задай его размер справа`;
    } else if (!nowVisible) {
      history.replaceState(null, '', `#${state.variant}`);
    }
    showToast(returnedToPlan
      ? `${details[id].short} скрыт · включена схема без фоторендера`
      : nowVisible
      ? `${details[id].short} ${custom ? 'добавлен на схему' : 'снова показан'}`
      : `${details[id].short} ${custom ? 'убран со схемы' : 'скрыт на карте'}`);
  }

  function resetCustomLayout() {
    if (!window.confirm('Очистить свободную планировку? Объекты можно будет добавить заново.')) return;
    Object.values(state.customLayout).forEach(object => { object.placed = false; });
    state.active = null;
    state.customSelected = null;
    state.measurePoints = [];
    closeDetail(false);
    savePlannerState();
    renderMap();
    fitMap();
    history.replaceState(null, '', '#custom');
    showToast('Свободная планировка очищена');
  }

  function openDetail(id, updateHash = true) {
    const detail = details[id];
    if (!detail) return;
    const object = getObjectRecord(id);
    if (isCustomVariant() && !object) {
      showToast('Сначала добавь объект на свободную схему');
      return;
    }
    state.active = id;
    if (isCustomVariant()) state.customSelected = id;
    state.seenByVariant[state.variant].add(id);
    drawer.querySelector('[data-detail-number]').textContent = detail.number;
    drawer.querySelector('[data-detail-kicker]').textContent = detail.kicker;
    drawer.querySelector('[data-detail-title]').textContent = detail.title;
    drawer.querySelector('[data-detail-lead]').textContent = detail.lead;
    renderDetailMetrics(id, object);
    renderCustomSizeEditor(id, object);
    drawer.querySelector('[data-detail-why]').innerHTML = detail.why.map(item => `<li>${item}</li>`).join('');
    drawer.querySelector('[data-detail-3d]').innerHTML = detail.in3d.map(item => `<li>${item}</li>`).join('');
    drawer.querySelector('[data-detail-materials]').innerHTML = detail.materials.map(([name,color]) => `<div class="material" style="--swatch:${color}"><span>${name}</span></div>`).join('');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden','false');
    if (isCustomVariant()) renderCustomEditor();
    applySelection();
    updateCounter();
    if (updateHash) history.replaceState(null, '', `#${state.variant}/${id}`);
  }

  const formatDecimal = value => Number(value).toFixed(1).replace(/,0$|\.0$/, '').replace('.', ',');

  function renderDetailMetrics(id, object = getObjectRecord(id)) {
    if (!object) return;
    const circleArea = object.shape === 'circle' ? Math.PI * object.w * object.h / 4 : null;
    const area = Math.round((circleArea ?? object.w * object.h) * 10) / 10;
    const primarySize = isCustomVariant()
      ? `${formatDecimal(object.w)} × ${formatDecimal(object.h)} м`
      : object.dims || (object.shape === 'circle' ? `Ø ${formatDecimal(object.w)} м` : `${formatDecimal(object.w)} × ${formatDecimal(object.h)} м`);
    const centerX = object.x + object.w / 2;
    const centerY = object.y + object.h / 2;
    drawer.querySelector('[data-detail-metrics]').innerHTML = [
      [primarySize, 'габарит'],
      [`${formatDecimal(area)} м²`, 'площадь зоны'],
      [`X ${formatDecimal(centerX)} · Y ${formatDecimal(centerY)}`, 'центр привязки']
    ].map(([value,label]) => `<div class="metric"><strong>${value}</strong><span>${label}</span></div>`).join('');
  }

  function renderCustomSizeEditor(id, object) {
    drawer.querySelector('.custom-size-editor')?.remove();
    if (!isCustomVariant() || !object) return;
    const limits = customSizeLimits[id] || [1,20];
    const editor = document.createElement('fieldset');
    editor.className = 'custom-size-editor';
    editor.innerHTML = `
      <legend>Размер объекта</legend>
      <div class="custom-size-controls">
        <label><span>Ширина, м</span><input type="number" inputmode="decimal" data-size-axis="w" min="${limits[0]}" max="${Math.min(limits[1], SITE.width)}" step="0.5" value="${object.w}"></label>
        <label><span>Длина, м</span><input type="number" inputmode="decimal" data-size-axis="h" min="${limits[0]}" max="${Math.min(limits[1], SITE.height)}" step="0.5" value="${object.h}"></label>
      </div>
      <small>Размер и координаты сохраняются в этом браузере.</small>`;
    const metrics = drawer.querySelector('[data-detail-metrics]');
    metrics.insertAdjacentElement('afterend', editor);
    editor.querySelectorAll('[data-size-axis]').forEach(input => {
      input.addEventListener('input', () => updateCustomSize(id, input, false));
      input.addEventListener('change', () => updateCustomSize(id, input, true));
    });
  }

  function updateCustomSize(id, input, commit) {
    const object = state.customLayout[id];
    if (!isCustomVariant() || !object?.placed) return;
    const value = Number(String(input.value).replace(',', '.'));
    if (!Number.isFinite(value)) return;
    const min = Number(input.min);
    const max = Number(input.max);
    const next = Math.max(min, Math.min(max, value));
    const previousX = object.x;
    const previousY = object.y;
    object[input.dataset.sizeAxis] = next;
    clampCustomObject(object);
    const shiftedInside = previousX !== object.x || previousY !== object.y;
    if (shiftedInside) input.dataset.shiftedInside = 'true';
    const mapObject = plot.querySelector(`[data-custom-object="${id}"]`);
    if (mapObject) {
      mapObject.style.cssText = objectStyle(object);
      const dims = mapObject.querySelector('.object-label small');
      if (dims) dims.textContent = `${formatDecimal(object.w)} × ${formatDecimal(object.h)} м`;
    }
    renderDetailMetrics(id, object);
    savePlannerState();
    if (commit) {
      input.value = String(next);
      drawer.querySelectorAll(`[data-size-axis="${input.dataset.sizeAxis}"]`).forEach(peer => {
        if (peer !== input) peer.value = String(next);
      });
      renderCustomEditor();
      showToast(input.dataset.shiftedInside === 'true' ? 'Размер сохранён · объект сдвинут внутрь участка' : 'Размер объекта сохранён');
    }
  }

  function closeDetail(updateHash = true) {
    state.active = null;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden','false');
    if (isCustomVariant()) renderCustomEditor();
    applySelection();
    if (updateHash) history.replaceState(null, '', `#${state.variant}`);
  }

  function setCustomPanel(open) {
    const expanded = Boolean(open) && isCustomVariant();
    dashboard.classList.toggle('is-custom-panel-open', expanded);
    if (!customPanelToggle) return;
    customPanelToggle.setAttribute('aria-expanded', String(expanded));
    customPanelToggle.textContent = expanded ? 'Свернуть панель ↓' : 'Объекты и размеры ↑';
  }

  function applySelection() {
    const selected = isCustomVariant() ? state.customSelected : state.active;
    document.querySelectorAll('[data-object]').forEach(el => el.classList.toggle('is-active', Boolean(selected) && el.dataset.object === selected));
  }

  function updateCounter() {
    const visibleIds = getVisibleObjectIds();
    const total = visibleIds.length;
    const seenPresent = visibleIds.filter(id => state.seenByVariant[state.variant].has(id)).length;
    document.querySelector('[data-open-count]').textContent = `${String(seenPresent).padStart(2,'0')} / ${String(total).padStart(2,'0')}`;
  }

  function setVariant(id, updateHash = true) {
    id = normalizeVariantId(id);
    if (!variants[id]) return;
    state.variant = id;
    setCustomPanel(false);
    state.viewModeRequest += 1;
    state.active = null;
    document.querySelectorAll('[data-variant]').forEach(button => {
      const active = normalizeVariantId(button.dataset.variant) === id;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });
    closeDetail(false);
    state.measurePoints = [];
    if (isCustomVariant() && state.viewMode === 'aerial') {
      state.viewMode = 'plan';
    }
    syncViewModeButtons();
    renderMap();
    fitMap();
    if (isCustomVariant()) {
      mapStatus.textContent = 'Свободная схема: добавь объект справа и перетаскивай его по участку';
    }
    if (updateHash) history.replaceState(null, '', `#${id}`);
  }

  function renderTransform() {
    stage.style.transform = `translate(calc(-50% + ${state.x}px), calc(-48% + ${state.y}px)) scale(${state.scale})`;
    zoomOutput.value = `${Math.round(state.scale * 100)}%`;
  }

  function setScale(next) {
    const maxScale = state.viewMode === 'aerial' ? 1.7 : 2.8;
    state.scale = Math.min(maxScale, Math.max(.5, next));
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
    const ids = getVisibleObjectIds();
    if (!ids.length) {
      showToast('На схеме пока нет объектов');
      return;
    }
    const current = ids.indexOf(state.active);
    const next = ids[(current + 1 + ids.length) % ids.length];
    openAndFocus(next, { message:'Следующий объект показан на карте' });
  }

  async function setViewMode(mode) {
    const requestId = ++state.viewModeRequest;
    if (isCustomVariant() && mode === 'aerial') {
      state.viewMode = 'plan';
      syncViewModeButtons();
      showToast('Для свободной расстановки доступна точная схема');
      return;
    }
    if (!isCustomVariant() && mode === 'aerial' && hiddenObjects().size) {
      state.viewMode = 'plan';
      syncViewModeButtons();
      showToast('Верни скрытые объекты, чтобы открыть исходный фоторендер');
      return;
    }
    if (mode === 'aerial') {
      const image = plot.querySelector('.aerial-photo');
      if (image && !image.complete) {
        const requestedVariant = state.variant;
        showToast('Загружаем фоторендер…');
        try { await image.decode(); } catch { /* Browser may still display a decoded fallback. */ }
        if (state.variant !== requestedVariant || requestId !== state.viewModeRequest) return;
      }
    }
    state.viewMode = mode === 'aerial' ? 'aerial' : 'plan';
    syncViewModeButtons();
    plot.classList.toggle('is-aerial', state.viewMode === 'aerial');
    if (state.viewMode === 'aerial' && state.scale > 1.7) setScale(1.7);
    showToast(state.viewMode === 'aerial' ? 'Включён вид с высоты' : 'Включена точная схема');
  }

  function syncViewModeButtons() {
    document.querySelectorAll('[data-view-mode]').forEach(button => {
      const active = button.dataset.viewMode === state.viewMode;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
      const aerialButton = button.dataset.viewMode === 'aerial';
      const unavailable = aerialButton && (isCustomVariant() || hiddenObjects().size > 0);
      button.classList.toggle('is-unavailable', unavailable);
      button.setAttribute('aria-disabled', String(unavailable));
      button.title = unavailable
        ? isCustomVariant()
          ? 'В свободном режиме используется точная схема'
          : 'Верните скрытые объекты, чтобы открыть исходный фоторендер'
        : '';
    });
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
      : isCustomVariant()
        ? 'Свободная схема: выбери объект справа и перетаскивай его по участку'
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
    focusObject(state.active);
  }

  function focusObject(id, message = 'Объект показан крупнее') {
    if (!id || !isObjectVisible(id)) {
      showToast('Объект сейчас скрыт на карте');
      return;
    }
    const object = getObjectRecord(id);
    if (!object) return;
    const cx = object.x + object.w / 2;
    const cy = object.y + object.h / 2;
    clearTimeout(focusObject.timer);
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    stage.style.transition = reduceMotion ? 'none' : 'transform 460ms cubic-bezier(.22,.78,.28,1)';
    state.scale = 1.65;
    const unit = stage.offsetWidth / SITE.width;
    state.x = -(cx - SITE.width / 2) * unit * state.scale;
    state.y = (cy - SITE.height / 2) * unit * state.scale;
    requestAnimationFrame(renderTransform);
    focusObject.timer = setTimeout(() => { stage.style.transition = ''; }, reduceMotion ? 0 : 500);
    showToast(message);
  }

  function startTour() {
    openAndFocus('house', { reveal:true, message:'Начинаем с сезонного дома' });
  }

  function openAndFocus(id, { reveal = false, message = 'Объект показан крупнее' } = {}) {
    if (!details[id]) return;
    if (!isObjectVisible(id)) {
      if (!reveal) {
        showToast('Объект сейчас скрыт на карте');
        return;
      }
      if (isCustomVariant()) state.customLayout[id].placed = true;
      else hiddenObjects().delete(id);
      savePlannerState();
      renderMap();
    }
    openDetail(id);
    focusObject(id, message);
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
    const normalized = normalizeVariantId(variantId);
    const chosen = variants[normalized] ? normalized : 'open-lawn';
    setVariant(chosen, false);
    if (objectId && details[objectId] && isObjectVisible(objectId)) {
      if (chosen === 'custom') selectCustomObject(objectId);
      else openDetail(objectId, false);
    }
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
  document.querySelector('[data-action="tour"]')?.addEventListener('click', startTour);
  customPanelToggle?.addEventListener('click', () => {
    setCustomPanel(!dashboard.classList.contains('is-custom-panel-open'));
  });
  customBuilder?.addEventListener('keydown', event => {
    if (event.key === 'Escape' && dashboard.classList.contains('is-custom-panel-open')) {
      event.stopPropagation();
      setCustomPanel(false);
      customPanelToggle?.focus();
    }
  });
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
    if (!state.measureMode && !state.drag) mapStatus.textContent = isCustomVariant()
      ? 'Свободная схема: добавь объект справа и перетаскивай его по участку'
      : 'Зажми ЛКМ и двигай · колесо меняет масштаб';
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
    stage.style.transition = '';
    const customTarget = isCustomVariant() ? event.target.closest('[data-custom-object]') : null;
    if (customTarget) {
      const object = state.customLayout[customTarget.dataset.customObject];
      if (!object?.placed) return;
      selectCustomObject(object.detail);
      event.preventDefault();
      state.drag = {
        kind:'object', targetId:object.detail, targetElement:customTarget,
        pointerId:event.pointerId, clientX:event.clientX, clientY:event.clientY,
        objectX:object.x, objectY:object.y, moved:false
      };
      return;
    }
    state.drag = {
      kind:'map',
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
    if (state.drag.kind === 'object') {
      const object = state.customLayout[state.drag.targetId];
      const rect = plot.getBoundingClientRect();
      object.x = state.drag.objectX + deltaX / rect.width * SITE.width;
      object.y = state.drag.objectY - deltaY / rect.height * SITE.height;
      clampCustomObject(object);
      state.drag.targetElement.style.cssText = objectStyle(object);
      mapStatus.textContent = `${details[object.detail].short}: X ${formatDecimal(object.x)} · Y ${formatDecimal(object.y)} м`;
    } else {
      state.x = state.drag.x + deltaX;
      state.y = state.drag.y + deltaY;
      renderTransform();
    }
  });
  viewport.addEventListener('pointerup', event => {
    if (!state.drag || event.pointerId !== state.drag.pointerId) return;
    const finishedDrag = state.drag;
    state.suppressClick = Boolean(finishedDrag.moved);
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    state.drag = null;
    if (finishedDrag.kind === 'object' && finishedDrag.moved) {
      savePlannerState();
      if (state.customSelected === finishedDrag.targetId) {
        renderDetailMetrics(finishedDrag.targetId);
        renderCustomEditor();
      }
      showToast('Новое положение сохранено');
    }
    setTimeout(() => { state.suppressClick = false; }, 0);
  });
  viewport.addEventListener('pointercancel', event => {
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    if (state.drag?.kind === 'object' && state.drag.moved) {
      savePlannerState();
      if (state.customSelected === state.drag.targetId) renderCustomEditor();
    }
    state.drag = null;
  });
  viewport.addEventListener('dragstart', event => event.preventDefault());
  viewport.addEventListener('keydown', event => {
    if (event.key === '+' || event.key === '=') setScale(state.scale + .15);
    if (event.key === '-') setScale(state.scale - .15);
    if (event.key === '0') fitMap();
    if (event.key === 'Escape') {
      if (dashboard.classList.contains('is-custom-panel-open')) {
        setCustomPanel(false);
      } else if (viewport.classList.contains('is-expanded')) {
        setExpanded(false);
      } else if (state.measureMode) toggleMeasure();
      else closeDetail();
    }
  });
  window.addEventListener('hashchange', applyHash);
  window.addEventListener('resize', () => renderMap());

  restorePlannerState();
  applyHash();
})();
