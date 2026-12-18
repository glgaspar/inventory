'use strict';

const strings = {
  en: {
    app: 'Inventory', inventory: 'Inventory', movement: 'Stock movement', users: 'Users', activity: 'Activity',
    password: 'Password', logout: 'Log out', login: 'Log in', username: 'Username', save: 'Save', cancel: 'Cancel',
    wrongLogin: 'Wrong username or password', sessionExpired: 'Your session expired, log in again',
    kitchen: 'Kitchen', cleaning: 'Cleaning', bathroom: 'Bathroom', other: 'Other', allCategories: 'All categories',
    search: 'Search', name: 'Name', category: 'Category', packages: 'Packages', amount: 'Amount', updated: 'Updated',
    inventoryEmpty: 'Nothing in stock yet', noMatch: 'Nothing matches', back: '← Inventory',
    barcode: 'Barcode', unit: 'Unit', packageSize: 'Amount per package', stock: 'In stock', history: 'History',
    historyEmpty: 'No movements yet', when: 'When', type: 'Type', user: 'User', in: 'Entry', out: 'Usage',
    scanHint: 'Scan or type a barcode and press Enter', sessionEmpty: 'Scan a product to add it',
    newProduct: 'New product', unknownBarcode: 'Barcode %1 is not registered yet', send: 'Send',
    searching: 'Searching product databases…', foundIn: 'Found in %1, check before saving', notFoundOnline: 'Not found online, fill it in',
    discard: 'Discard', discardConfirm: 'Discard the items in this movement?', sent: 'Movement sent',
    remove: 'Remove', fewer: 'Fewer packages', more: 'More packages',
    newUser: 'New user', admin: 'Admin', active: 'Active', created: 'Created', resetPassword: 'Reset password',
    newPasswordFor: 'New password for %1 (8 to 72 characters)', userCreated: 'User %1 created', saved: 'Saved',
    action: 'Action', details: 'Details', ip: 'IP', loadMore: 'Load more',
    currentPassword: 'Current password', newPassword: 'New password', confirmPassword: 'Repeat the new password',
    passwordMismatch: 'The new passwords are different', passwordChanged: 'Password changed. Other devices were logged out.',
    loadFailed: 'Could not load: %1',
    showAllProducts: 'Show products without stock', edit: 'Edit', delete: 'Delete', deleted: 'Product deleted',
    deleteConfirm: 'Delete %1? This cannot be undone.', addPhoto: 'Add photo', changePhoto: 'Change photo', removePhoto: 'Remove photo',
    badImage: 'Could not read that image', undo: 'Undo', undone: 'Undone',
    undoConfirm: 'Undo the whole session this came from (every item sent with it)? It stops counting in the stock.',
    recipes: 'Recipes', recipeHint: 'Anything in mind? e.g. quick lunch, no oven', suggest: 'Suggest recipes', again: 'Suggest others',
    thinking: 'Thinking… this can take up to a minute', minutes: '%1 min', servings: '%1 servings', ingredients: 'Ingredients',
    steps: 'Steps', missingItems: 'To buy: %1', fromStock: 'in stock', recipesOff: 'Recipe suggestions are not configured on the server.',
    noKitchenStock: 'There is nothing from the kitchen in stock to cook with.', suggestedBy: 'Suggested by %1 · %2', cachedNote: ' (saved)',
    shopping: 'Shopping list', shoppingAdd: 'Add', shoppingAddHint: 'Product or something new', quantity: 'Qty',
    shoppingEmpty: 'The list is empty', notRegistered: 'new', checkout: 'Add bought items to stock (%1)',
    checkoutConfirm: 'Record an entry for the bought items that are registered (%1) and take them off the list?',
    scanNewHint: 'Bought but not registered yet: %1. On the scanner, use “From shopping list” to scan their barcodes.',
  },
  pt: {
    app: 'Inventário', inventory: 'Estoque', movement: 'Movimentação', users: 'Usuários', activity: 'Atividade',
    password: 'Senha', logout: 'Sair', login: 'Entrar', username: 'Usuário', save: 'Salvar', cancel: 'Cancelar',
    wrongLogin: 'Usuário ou senha incorretos', sessionExpired: 'Sua sessão expirou, entre novamente',
    kitchen: 'Cozinha', cleaning: 'Limpeza', bathroom: 'Banheiro', other: 'Outros', allCategories: 'Todas as categorias',
    search: 'Buscar', name: 'Nome', category: 'Categoria', packages: 'Pacotes', amount: 'Total', updated: 'Atualizado',
    inventoryEmpty: 'Nada no estoque ainda', noMatch: 'Nada encontrado', back: '← Estoque',
    barcode: 'Código', unit: 'Unidade', packageSize: 'Quantidade por pacote', stock: 'Em estoque', history: 'Histórico',
    historyEmpty: 'Nenhuma movimentação ainda', when: 'Quando', type: 'Tipo', user: 'Usuário', in: 'Entrada', out: 'Consumo',
    scanHint: 'Leia ou digite um código e aperte Enter', sessionEmpty: 'Leia um produto para adicioná-lo',
    newProduct: 'Novo produto', unknownBarcode: 'O código %1 ainda não está cadastrado', send: 'Enviar',
    searching: 'Buscando nas bases de produtos…', foundIn: 'Encontrado em %1, confira antes de salvar', notFoundOnline: 'Não encontrado na internet, preencha os dados',
    discard: 'Descartar', discardConfirm: 'Descartar os itens desta movimentação?', sent: 'Movimentação enviada',
    remove: 'Remover', fewer: 'Menos pacotes', more: 'Mais pacotes',
    newUser: 'Novo usuário', admin: 'Admin', active: 'Ativo', created: 'Criado', resetPassword: 'Redefinir senha',
    newPasswordFor: 'Nova senha para %1 (8 a 72 caracteres)', userCreated: 'Usuário %1 criado', saved: 'Salvo',
    action: 'Ação', details: 'Detalhes', ip: 'IP', loadMore: 'Carregar mais',
    currentPassword: 'Senha atual', newPassword: 'Nova senha', confirmPassword: 'Repita a nova senha',
    passwordMismatch: 'As novas senhas são diferentes', passwordChanged: 'Senha alterada. Os outros aparelhos foram desconectados.',
    loadFailed: 'Não foi possível carregar: %1',
    showAllProducts: 'Mostrar produtos sem estoque', edit: 'Editar', delete: 'Excluir', deleted: 'Produto excluído',
    deleteConfirm: 'Excluir %1? Não dá para desfazer.', addPhoto: 'Adicionar foto', changePhoto: 'Trocar foto', removePhoto: 'Remover foto',
    badImage: 'Não foi possível ler essa imagem', undo: 'Desfazer', undone: 'Desfeito',
    undoConfirm: 'Desfazer a movimentação inteira de onde isto veio (todos os itens enviados junto)? Ela deixa de contar no estoque.',
    recipes: 'Receitas', recipeHint: 'Alguma ideia? ex.: almoço rápido, sem forno', suggest: 'Sugerir receitas', again: 'Sugerir outras',
    thinking: 'Pensando… pode levar até um minuto', minutes: '%1 min', servings: '%1 porções', ingredients: 'Ingredientes',
    steps: 'Modo de preparo', missingItems: 'Falta comprar: %1', fromStock: 'no estoque', recipesOff: 'As sugestões de receitas não estão configuradas no servidor.',
    noKitchenStock: 'Não há nada da cozinha no estoque para cozinhar.', suggestedBy: 'Sugerido por %1 · %2', cachedNote: ' (salvo)',
    shopping: 'Lista de compras', shoppingAdd: 'Adicionar', shoppingAddHint: 'Produto ou algo novo', quantity: 'Qtd.',
    shoppingEmpty: 'A lista está vazia', notRegistered: 'novo', checkout: 'Dar entrada nos comprados (%1)',
    checkoutConfirm: 'Registrar a entrada dos itens comprados que têm cadastro (%1) e tirá-los da lista?',
    scanNewHint: 'Comprados sem cadastro: %1. No coletor, use “Da lista de compras” para ler os códigos.',
  },
};

const lang = navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
const locale = lang === 'pt' ? 'pt-BR' : 'en';
const categories = ['kitchen', 'cleaning', 'bathroom', 'other'];
const units = ['un', 'kg', 'g', 'L', 'mL'];
document.documentElement.lang = locale;
document.title = t('app');

function t(key, ...args) {
  return args.reduce((s, a, i) => s.replace('%' + (i + 1), a), strings[lang][key] ?? key);
}

const num = n => n.toLocaleString(locale, { maximumFractionDigits: 3 });
const amount = (n, unit) => num(n) + ' ' + unit;
const when = iso => new Date(iso).toLocaleString(locale, { dateStyle: 'short', timeStyle: 'short' });

function h(tag, attrs, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'value' || k === 'checked') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) {
    if (c != null && c !== false) el.append(c instanceof Node ? c : String(c));
  }
  return el;
}

function store(key, value) {
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function load(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

let toastTimer;
function toast(message, bad) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.className = bad ? 'bad' : '';
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 4000);
}

let token = load('token');
let me = null;

async function api(method, path, body) {
  const headers = {};
  if (token) headers.Authorization = 'Bearer ' + token;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const res = await fetch(path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (res.status === 401 && path !== '/login') {
    signOut();
    toast(t('sessionExpired'), true);
  }
  if (!res.ok) {
    const err = new Error((data && data.message) || res.statusText);
    err.status = res.status;
    throw err;
  }
  return data;
}

function signOut() {
  token = null;
  me = null;
  store('token', null);
  render();
}

const routes = {
  inventory: viewInventory,
  product: viewProduct,
  movement: viewMovement,
  shopping: viewShopping,
  recipes: viewRecipes,
  users: viewUsers,
  activity: viewActivity,
  password: viewPassword,
};
const adminRoutes = ['users', 'activity'];

async function render() {
  const app = document.getElementById('app');
  if (!token) {
    app.replaceChildren(viewLogin());
    return;
  }
  if (!me) {
    try {
      me = await api('GET', '/me');
    } catch (e) {
      if (e.status !== 401) app.replaceChildren(h('p', { class: 'content error' }, t('loadFailed', e.message)));
      return;
    }
  }
  let [name, arg] = location.hash.replace(/^#\/?/, '').split('/');
  if (!routes[name] || (adminRoutes.includes(name) && !me.admin)) name = 'inventory';
  const content = h('section', { class: 'content' });
  app.replaceChildren(nav(name), content);
  try {
    await routes[name](content, arg);
  } catch (e) {
    if (e.status !== 401) content.replaceChildren(h('p', { class: 'error' }, t('loadFailed', e.message)));
  }
}

function nav(current) {
  const link = (name, label) => h('a', { href: '#/' + name, class: current === name ? 'active' : null }, label);
  return h('nav', null,
    h('span', { class: 'brand' }, t('app')),
    link('inventory', t('inventory')),
    link('movement', t('movement')),
    link('shopping', t('shopping')),
    link('recipes', t('recipes')),
    me.admin && link('users', t('users')),
    me.admin && link('activity', t('activity')),
    h('span', { class: 'spacer' }),
    h('span', { class: 'user hide-sm' }, me.username),
    link('password', t('password')),
    h('button', { class: 'link', onclick: logout }, t('logout')),
  );
}

async function logout() {
  try { await api('POST', '/logout'); } catch {}
  signOut();
}

function viewLogin() {
  const username = h('input', { autocomplete: 'username', required: true, autofocus: true });
  const password = h('input', { type: 'password', autocomplete: 'current-password', required: true });
  const error = h('p', { class: 'error', hidden: true });
  const button = h('button', null, t('login'));
  const form = h('form', {
    onsubmit: async e => {
      e.preventDefault();
      button.disabled = true;
      try {
        const res = await api('POST', '/login', { username: username.value, password: password.value });
        token = res.token;
        me = res.user;
        store('token', token);
        render();
      } catch (err) {
        error.textContent = err.status === 401 ? t('wrongLogin') : err.message;
        error.hidden = false;
        button.disabled = false;
      }
    },
  },
    h('label', null, t('username'), username),
    h('label', null, t('password'), password),
    error,
    button,
  );
  return h('div', { class: 'login card' }, h('h1', null, t('app')), form);
}

function table(headers, rows, emptyText) {
  if (!rows.length) return h('div', { class: 'panel empty' }, emptyText);
  return h('div', { class: 'panel scroll' }, h('table', null,
    h('thead', null, h('tr', null, headers.map(([label, cls]) => h('th', { class: cls }, label)))),
    h('tbody', null, rows),
  ));
}

async function viewInventory(el) {
  const items = await api('GET', '/inventory');
  let allProducts = null;
  const search = h('input', { class: 'grow', placeholder: t('search'), type: 'search' });
  const category = h('select', null,
    h('option', { value: '' }, t('allCategories')),
    categories.map(c => h('option', { value: c }, t(c))));
  const showAll = h('input', { type: 'checkbox', checked: load('showAllProducts') === true });
  const list = h('div');
  const draw = async () => {
    store('showAllProducts', showAll.checked);
    let rowsData = items;
    if (showAll.checked) {
      if (!allProducts) allProducts = await api('GET', '/products');
      const stocked = new Set(items.map(i => i.product.id));
      rowsData = items.concat(allProducts.filter(p => !stocked.has(p.id)).map(p => ({ product: p, amount: null })));
    }
    const q = search.value.trim().toLowerCase();
    const shown = rowsData.filter(i =>
      (!category.value || i.product.category === category.value) &&
      (!q || i.product.name.toLowerCase().includes(q) || i.product.barcode.includes(q)));
    const rows = shown.map(i => h('tr', { class: 'click', onclick: () => { location.hash = '#/product/' + i.product.id; } },
      h('td', null, h('a', { href: '#/product/' + i.product.id }, i.product.name)),
      h('td', { class: 'category hide-sm' }, t(i.product.category)),
      h('td', { class: 'num' }, i.amount == null ? '—' : num(i.packages)),
      h('td', { class: 'num' }, i.amount == null ? '—' : amount(i.amount, i.product.unit)),
      h('td', { class: 'num muted hide-sm' }, i.amount == null ? '' : when(i.updatedAt)),
    ));
    list.replaceChildren(table(
      [[t('name'), 'wide'], [t('category'), 'hide-sm'], [t('packages'), 'num'], [t('amount'), 'num'], [t('updated'), 'num hide-sm']],
      rows, rowsData.length ? t('noMatch') : t('inventoryEmpty')));
  };
  const redraw = () => draw().catch(e => { if (e.status !== 401) toast(e.message, true); });
  search.addEventListener('input', redraw);
  category.addEventListener('change', redraw);
  showAll.addEventListener('change', redraw);
  await draw();
  el.replaceChildren(h('h1', null, t('inventory')),
    h('div', { class: 'row' }, search, category, h('label', { class: 'inline' }, showAll, t('showAllProducts'))), list);
}

async function viewProduct(el, id) {
  const [product, history] = await Promise.all([api('GET', '/products/' + id), api('GET', '/products/' + id + '/movements')]);
  const stock = history.reduce((sum, m) => sum + (m.type === 'in' ? m.amount : -m.amount), 0);
  const fail = e => { if (e.status !== 401) toast(e.message, true); };

  const undo = async m => {
    if (!confirm(t('undoConfirm'))) return;
    try {
      await api('DELETE', '/batches/' + m.batchId);
      toast(t('undone'));
      render();
    } catch (e) { fail(e); }
  };
  const rows = history.map(m => h('tr', null,
    h('td', null, when(m.at)),
    h('td', null, h('span', { class: 'pill ' + m.type }, t(m.type))),
    h('td', { class: 'num' }, num(m.packages)),
    h('td', { class: 'num' }, amount(m.amount, product.unit)),
    h('td', null, m.username),
    h('td', { class: 'num' }, (me.admin || m.userId === me.id) &&
      h('button', { class: 'link', onclick: () => undo(m) }, t('undo'))),
  ));

  const photoInput = h('input', { type: 'file', accept: 'image/*', hidden: true });
  photoInput.addEventListener('change', async () => {
    const file = photoInput.files[0];
    if (!file) return;
    try {
      await uploadImage('/products/' + id + '/image', await shrinkImage(file));
      toast(t('saved'));
      render();
    } catch (e) { fail(e); }
  });
  const removePhoto = async () => {
    try {
      await api('DELETE', '/products/' + id + '/image');
      render();
    } catch (e) { fail(e); }
  };
  const remove = async () => {
    if (!confirm(t('deleteConfirm', product.name))) return;
    try {
      await api('DELETE', '/products/' + id);
      toast(t('deleted'));
      location.hash = '#/inventory';
    } catch (e) { fail(e); }
  };

  const facts = h('div', null,
    h('h1', null, product.name),
    h('dl', { class: 'facts' },
      h('dt', null, t('barcode')), h('dd', null, product.barcode),
      h('dt', null, t('category')), h('dd', null, t(product.category)),
      h('dt', null, t('packageSize')), h('dd', null, amount(product.packageSize, product.unit)),
      h('dt', null, t('stock')), h('dd', null, amount(stock, product.unit)),
    ),
    h('div', { class: 'row spaced' },
      h('button', { class: 'outline', onclick: () => card.replaceChildren(editForm()) }, t('edit')),
      h('button', { class: 'outline', onclick: () => photoInput.click() }, product.imageUrl ? t('changePhoto') : t('addPhoto')),
      product.imageUrl && h('button', { class: 'link', onclick: removePhoto }, t('removePhoto')),
      history.length === 0 && h('button', { class: 'link danger', onclick: remove }, t('delete')),
      photoInput,
    ),
  );
  const card = h('div', { class: 'card product' }, product.imageUrl && h('img', { src: product.imageUrl, alt: '' }), facts);

  function editForm() {
    const name = h('input', { required: true, maxlength: '200', value: product.name });
    const barcode = h('input', { required: true, maxlength: '100', value: product.barcode });
    const category = h('select', null, categories.map(c => h('option', { value: c }, t(c))));
    const unit = h('select', null, units.map(u => h('option', { value: u }, u)));
    const size = h('input', { class: 'small', type: 'number', min: '0', step: 'any', required: true, value: product.packageSize });
    category.value = product.category;
    unit.value = product.unit;
    return h('form', {
      class: 'line grow',
      onsubmit: async e => {
        e.preventDefault();
        try {
          await api('PATCH', '/products/' + id, {
            name: name.value.trim(), barcode: barcode.value.trim(), category: category.value,
            unit: unit.value, packageSize: Number(size.value),
          });
          toast(t('saved'));
          render();
        } catch (err) { fail(err); }
      },
    },
      h('label', { class: 'grow' }, t('name'), name),
      h('label', null, t('barcode'), barcode),
      h('label', null, t('category'), category),
      h('label', null, t('unit'), unit),
      h('label', null, t('packageSize'), size),
      h('button', null, t('save')),
      h('button', { type: 'button', class: 'outline', onclick: () => render() }, t('cancel')),
    );
  }

  el.replaceChildren(
    h('p', null, h('a', { href: '#/inventory' }, t('back'))),
    card,
    h('h2', null, t('history')),
    table([[t('when')], [t('type')], [t('packages'), 'num'], [t('amount'), 'num'], [t('user')], ['', 'num']], rows, t('historyEmpty')),
  );
}

function shrinkImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(t('badImage')));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error(t('badImage')));
      img.onload = () => {
        const scale = Math.min(1, 800 / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(b => b ? resolve(b) : reject(new Error(t('badImage'))), 'image/jpeg', 0.85);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function uploadImage(path, blob) {
  const res = await fetch(path, { method: 'PUT', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'image/jpeg' }, body: blob });
  if (res.status === 401) {
    signOut();
    toast(t('sessionExpired'), true);
  }
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    const err = new Error((data && data.message) || res.statusText);
    err.status = res.status;
    throw err;
  }
}

function viewMovement(el) {
  const session = load('session') || { type: 'in', items: [] };
  const save = () => store('session', session);
  const itemAmount = i => i.amount ?? i.packages * i.product.packageSize;

  const barcode = h('input', { class: 'grow', placeholder: t('scanHint'), autofocus: true });
  const typeToggle = h('div', { class: 'toggle' });
  const pending = h('div');
  const list = h('div');
  const sendButton = h('button', { onclick: send }, t('send'));
  const discardButton = h('button', { class: 'outline', onclick: discard }, t('discard'));
  let busy = false;

  function drawType() {
    typeToggle.replaceChildren(...['in', 'out'].map(type => h('button', {
      class: 'outline' + (session.type === type ? ' on' : ''),
      onclick: () => { session.type = type; save(); drawType(); },
    }, t(type))));
  }

  function add(product) {
    const existing = session.items.find(i => i.product.id === product.id);
    if (existing) {
      existing.packages++;
      existing.amount = null;
    } else {
      session.items.unshift({ product, packages: 1, amount: null });
    }
    save();
    drawList();
  }

  function drawList() {
    const rows = session.items.map(item => {
      const amountInput = h('input', {
        class: 'small', type: 'number', min: '0', step: 'any', value: itemAmount(item),
        onchange: () => { item.amount = Number(amountInput.value) || 0; save(); },
      });
      const setPackages = n => { item.packages = Math.max(1, n); item.amount = null; save(); drawList(); };
      return h('tr', null,
        h('td', null, item.product.name, h('div', { class: 'faint' }, item.product.barcode)),
        h('td', { class: 'num' },
          h('button', { class: 'outline icon', title: t('fewer'), onclick: () => setPackages(item.packages - 1) }, '−'),
          ' ', num(item.packages), ' ',
          h('button', { class: 'outline icon', title: t('more'), onclick: () => setPackages(item.packages + 1) }, '+')),
        h('td', { class: 'num' }, amountInput, ' ', item.product.unit),
        h('td', { class: 'num' }, h('button', {
          class: 'link', onclick: () => { session.items.splice(session.items.indexOf(item), 1); save(); drawList(); },
        }, t('remove'))),
      );
    });
    list.replaceChildren(table([[t('name'), 'wide'], [t('packages'), 'num'], [t('amount'), 'num'], ['', 'num']], rows, t('sessionEmpty')));
    sendButton.disabled = discardButton.disabled = !session.items.length;
  }

  async function lookup(code) {
    if (!code || busy) return;
    busy = true;
    try {
      add(await api('GET', '/products/by-barcode/' + encodeURIComponent(code)));
    } catch (e) {
      if (e.status === 404) pending.replaceChildren(newProductForm(code));
      else if (e.status !== 401) toast(e.message, true);
    } finally {
      busy = false;
    }
  }

  function newProductForm(code) {
    const name = h('input', { required: true, autofocus: true, maxlength: '200' });
    const category = h('select', null, categories.map(c => h('option', { value: c }, t(c))));
    const unit = h('select', null, units.map(u => h('option', { value: u }, u)));
    const size = h('input', { class: 'small', type: 'number', min: '0', step: 'any', required: true, value: '1' });
    const status = h('p', { class: 'faint' }, t('searching'));
    const preview = h('div');
    let imageUrl = null;
    const close = () => { pending.replaceChildren(); barcode.focus(); };
    const sourceNames = { openfoodfacts: 'Open Food Facts', openbeautyfacts: 'Open Beauty Facts', openproductsfacts: 'Open Products Facts' };
    api('GET', '/lookup/' + encodeURIComponent(code)).then(s => {
      if (!name.value) name.value = s.name;
      category.value = s.category;
      unit.value = s.unit;
      size.value = s.packageSize;
      imageUrl = s.imageUrl;
      if (imageUrl) preview.replaceChildren(h('img', { src: imageUrl, alt: '', class: 'thumb' }));
      status.textContent = t('foundIn', sourceNames[s.source] || s.source);
    }).catch(e => {
      status.textContent = e.status === 404 ? t('notFoundOnline') : e.message;
    });
    const form = h('form', {
      class: 'line',
      onsubmit: async e => {
        e.preventDefault();
        try {
          add(await api('POST', '/products', {
            barcode: code, name: name.value.trim(), category: category.value, unit: unit.value,
            packageSize: Number(size.value), imageUrl,
          }));
          close();
        } catch (err) {
          if (err.status !== 401) toast(err.message, true);
        }
      },
    },
      h('label', { class: 'grow' }, t('name'), name),
      h('label', null, t('category'), category),
      h('label', null, t('unit'), unit),
      h('label', null, t('packageSize'), size),
      h('button', null, t('save')),
      h('button', { type: 'button', class: 'outline', onclick: close }, t('cancel')),
    );
    setTimeout(() => name.focus());
    return h('div', { class: 'card' }, h('h3', null, t('newProduct')), h('p', { class: 'muted' }, t('unknownBarcode', code)), status, preview, form);
  }

  async function send() {
    sendButton.disabled = true;
    try {
      await api('POST', '/movements', {
        type: session.type,
        at: new Date().toISOString(),
        items: session.items.map(i => ({ productId: i.product.id, packages: i.packages, amount: itemAmount(i) })),
      });
      session.items = [];
      save();
      drawList();
      toast(t('sent'));
    } catch (e) {
      if (e.status !== 401) toast(e.message, true);
      sendButton.disabled = false;
    }
  }

  function discard() {
    if (!confirm(t('discardConfirm'))) return;
    session.items = [];
    save();
    drawList();
  }

  barcode.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const code = barcode.value.trim();
    barcode.value = '';
    lookup(code);
  });

  drawType();
  drawList();
  el.replaceChildren(
    h('h1', null, t('movement')),
    h('div', { class: 'row' }, typeToggle, barcode),
    pending,
    list,
    h('div', { class: 'row end' }, discardButton, sendButton),
  );
  barcode.focus();
}

async function viewShopping(el) {
  let [items, products] = await Promise.all([api('GET', '/shopping'), api('GET', '/products')]);
  const fail = e => { if (e.status !== 401) toast(e.message, true); };
  const what = h('input', { class: 'grow', list: 'product-names', required: true, maxlength: '200', placeholder: t('shoppingAddHint') });
  const qty = h('input', { class: 'tiny', type: 'number', min: '1', max: '9999', step: '1', value: '1', required: true, title: t('quantity') });
  const list = h('div');
  const footer = h('div');

  const replace = item => {
    items = items.map(i => i.id === item.id ? item : i);
    draw();
  };
  const patch = (item, change) => api('PATCH', '/shopping/' + item.id, change).then(replace, e => { fail(e); draw(); });
  const remove = item => api('DELETE', '/shopping/' + item.id).then(() => {
    items = items.filter(i => i !== item);
    draw();
  }, fail);

  function draw() {
    items.sort((a, b) => a.checked - b.checked || a.id - b.id);
    const rows = items.map(i => h('tr', { class: i.checked ? 'done' : null },
      h('td', null, h('label', { class: 'inline' },
        h('input', { type: 'checkbox', checked: i.checked, onchange: e => patch(i, { checked: e.target.checked }) }),
        h('span', { class: 'name' }, i.name),
        !i.product && h('span', { class: 'pill new' }, t('notRegistered')))),
      h('td', { class: 'num' },
        h('button', { class: 'outline icon', title: t('fewer'), disabled: i.quantity <= 1, onclick: () => patch(i, { quantity: i.quantity - 1 }) }, '−'),
        ' ', num(i.quantity), ' ',
        h('button', { class: 'outline icon', title: t('more'), onclick: () => patch(i, { quantity: i.quantity + 1 }) }, '+')),
      h('td', { class: 'num' }, h('button', { class: 'link', title: t('remove'), onclick: () => remove(i) }, '✕')),
    ));
    list.replaceChildren(table([[t('name'), 'wide'], [t('quantity'), 'num'], ['', 'num']], rows, t('shoppingEmpty')));

    const bought = items.filter(i => i.checked && i.product);
    const boughtNew = items.filter(i => i.checked && !i.product).length;
    footer.replaceChildren(
      boughtNew > 0 && h('p', { class: 'muted' }, t('scanNewHint', boughtNew)),
      h('div', { class: 'row end' }, h('button', { disabled: !bought.length, onclick: () => checkout(bought) }, t('checkout', bought.length))),
    );
  }

  async function checkout(bought) {
    if (!confirm(t('checkoutConfirm', bought.length))) return;
    try {
      await api('POST', '/movements', {
        type: 'in',
        at: new Date().toISOString(),
        items: bought.map(i => ({ productId: i.product.id, packages: i.quantity, amount: i.quantity * i.product.packageSize })),
        shoppingItemIds: bought.map(i => i.id),
      });
      items = items.filter(i => !bought.includes(i));
      draw();
      toast(t('sent'));
    } catch (e) { fail(e); }
  }

  const form = h('form', {
    class: 'row',
    onsubmit: async e => {
      e.preventDefault();
      const text = what.value.trim();
      const product = products.find(p => p.name.toLowerCase() === text.toLowerCase());
      try {
        const item = await api('POST', '/shopping', product
          ? { productId: product.id, quantity: Number(qty.value) }
          : { name: text, quantity: Number(qty.value) });
        items = items.filter(i => i.id !== item.id).concat(item);
        what.value = '';
        qty.value = '1';
        draw();
        what.focus();
      } catch (err) { fail(err); }
    },
  }, what, qty, h('button', null, t('shoppingAdd')));

  draw();
  el.replaceChildren(
    h('h1', null, t('shopping')),
    h('datalist', { id: 'product-names' }, products.map(p => h('option', { value: p.name }))),
    form, list, footer,
  );
}

function viewRecipes(el) {
  const hint = h('input', { class: 'grow', maxlength: '200', placeholder: t('recipeHint'), value: load('recipeHint') || '' });
  const button = h('button', null, t('suggest'));
  const result = h('div');
  let shown = false;

  async function suggest(refresh) {
    store('recipeHint', hint.value);
    button.disabled = true;
    result.replaceChildren(h('p', { class: 'muted' }, t('thinking')));
    try {
      const r = await api('POST', '/recipes/suggest', { hint: hint.value, lang, refresh });
      result.replaceChildren(
        h('p', { class: 'faint' }, t('suggestedBy', r.model, when(r.generatedAt)) + (r.cached ? t('cachedNote') : '')),
        ...r.recipes.map(recipeCard));
      shown = true;
      button.textContent = t('again');
    } catch (e) {
      if (e.status === 401) return;
      const text = e.status === 503 ? t('recipesOff') : e.status === 409 ? t('noKitchenStock') : e.message;
      result.replaceChildren(h('p', { class: 'error' }, text));
    } finally {
      button.disabled = false;
    }
  }

  button.addEventListener('click', () => suggest(shown));
  hint.addEventListener('keydown', e => { if (e.key === 'Enter') suggest(false); });
  hint.addEventListener('input', () => { shown = false; button.textContent = t('suggest'); });
  el.replaceChildren(h('h1', null, t('recipes')), h('div', { class: 'row' }, hint, button), result);
}

function recipeCard(r) {
  return h('div', { class: 'card recipe' },
    h('h2', null, r.title),
    r.summary && h('p', { class: 'muted' }, r.summary),
    h('p', { class: 'faint' }, [r.minutes && t('minutes', r.minutes), r.servings && t('servings', r.servings)].filter(Boolean).join(' · ')),
    h('h3', null, t('ingredients')),
    h('ul', null, r.ingredients.map(i => h('li', null,
      [i.amount, i.name].filter(Boolean).join(' '),
      i.fromStock && h('span', { class: 'pill in' }, t('fromStock'))))),
    r.missing.length > 0 && h('p', { class: 'error' }, t('missingItems', r.missing.join(', '))),
    h('h3', null, t('steps')),
    h('ol', null, r.steps.map(s => h('li', null, s))),
  );
}

async function viewUsers(el) {
  const users = await api('GET', '/users');
  const update = async (user, change) => {
    try {
      await api('PATCH', '/users/' + user.id, change);
      toast(t('saved'));
    } catch (e) {
      if (e.status !== 401) toast(e.message, true);
    }
    render();
  };
  const rows = users.map(u => h('tr', null,
    h('td', null, u.username),
    h('td', null, h('input', { type: 'checkbox', checked: u.admin, disabled: u.id === me.id, onchange: e => update(u, { admin: e.target.checked }) })),
    h('td', null, h('input', { type: 'checkbox', checked: u.active, disabled: u.id === me.id, onchange: e => update(u, { active: e.target.checked }) })),
    h('td', { class: 'muted hide-sm' }, when(u.createdAt)),
    h('td', { class: 'num' }, h('button', {
      class: 'link',
      onclick: () => {
        const password = prompt(t('newPasswordFor', u.username));
        if (password) update(u, { password });
      },
    }, t('resetPassword'))),
  ));

  const username = h('input', { required: true, maxlength: '50', autocomplete: 'off' });
  const password = h('input', { type: 'password', required: true, minlength: '8', maxlength: '72', autocomplete: 'new-password' });
  const admin = h('input', { type: 'checkbox' });
  const form = h('form', {
    class: 'line',
    onsubmit: async e => {
      e.preventDefault();
      try {
        const created = await api('POST', '/users', { username: username.value, password: password.value, admin: admin.checked });
        toast(t('userCreated', created.username));
        render();
      } catch (err) {
        if (err.status !== 401) toast(err.message, true);
      }
    },
  },
    h('label', null, t('username'), username),
    h('label', null, t('password'), password),
    h('label', { class: 'inline' }, admin, t('admin')),
    h('button', null, t('save')),
  );

  el.replaceChildren(
    h('h1', null, t('users')),
    table([[t('username')], [t('admin')], [t('active')], [t('created'), 'hide-sm'], ['', 'num']], rows, ''),
    h('div', { class: 'card spaced' }, h('h2', null, t('newUser')), form),
  );
}

async function viewActivity(el) {
  const tbody = h('tbody');
  const more = h('button', { class: 'outline' }, t('loadMore'));
  let before = 0;
  const page = async () => {
    more.disabled = true;
    const entries = await api('GET', '/activity?limit=100' + (before ? '&before=' + before : ''));
    tbody.append(...entries.map(e => h('tr', null,
      h('td', { class: 'muted' }, when(e.at)),
      h('td', null, e.username ?? '—'),
      h('td', null, e.action),
      h('td', { class: 'details' }, e.details == null ? '' : JSON.stringify(e.details)),
      h('td', { class: 'muted hide-sm' }, e.ip),
    )));
    if (entries.length) before = entries[entries.length - 1].id;
    more.hidden = entries.length < 100;
    more.disabled = false;
  };
  more.addEventListener('click', () => page().catch(e => toast(e.message, true)));
  await page();
  el.replaceChildren(
    h('h1', null, t('activity')),
    h('div', { class: 'panel scroll' }, h('table', null,
      h('thead', null, h('tr', null,
        [t('when'), t('user'), t('action'), t('details')].map(l => h('th', null, l)), h('th', { class: 'hide-sm' }, t('ip')))),
      tbody)),
    h('div', { class: 'row end spaced' }, more),
  );
}

function viewPassword(el) {
  const current = h('input', { type: 'password', required: true, autocomplete: 'current-password' });
  const next = h('input', { type: 'password', required: true, minlength: '8', maxlength: '72', autocomplete: 'new-password' });
  const confirmation = h('input', { type: 'password', required: true, autocomplete: 'new-password' });
  const form = h('form', {
    class: 'stack',
    onsubmit: async e => {
      e.preventDefault();
      if (next.value !== confirmation.value) return toast(t('passwordMismatch'), true);
      try {
        await api('PUT', '/me/password', { current: current.value, new: next.value });
        form.reset();
        toast(t('passwordChanged'));
      } catch (err) {
        if (err.status !== 401) toast(err.message, true);
      }
    },
  },
    h('label', null, t('currentPassword'), current),
    h('label', null, t('newPassword'), next),
    h('label', null, t('confirmPassword'), confirmation),
    h('button', null, t('save')),
  );
  el.replaceChildren(h('div', { class: 'login card' }, h('h1', null, t('password')), form));
}

addEventListener('hashchange', render);
render();
