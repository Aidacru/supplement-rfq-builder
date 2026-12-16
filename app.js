'use strict';
const el = id => document.getElementById(id);
const names = {
  category: 'Product category', format: 'Product format', route: 'Formula route',
  market: 'Sales market', pack: 'Retail packaging', servings: 'Servings per pack',
  count: 'First order in packs', currency: 'Currency'
};
const containers = {
  Powder: ['Pouch', 'Tub', 'Box of single-serving sticks', 'Box of single-serving sachets'],
  Gummies: ['Bottle', 'Pouch', 'Box of serving packs'],
  Tablets: ['Bottle', 'Blister pack', 'Tube'],
  Capsules: ['Bottle', 'Blister pack', 'Pouch'],
  Softgels: ['Bottle', 'Blister pack'],
  Liquid: ['Bottle', 'Dropper bottle', 'Box of single-serving shots', 'Box of single-serving sachets']
};
const formatQuestions = {
  Powder: 'Confirm fill weight per serving, flavor options and mixing directions.',
  Gummies: 'Specify pieces per serving, weight per piece and the gelling agent.',
  Capsules: 'Specify the fill per capsule, shell material and capsules per serving.',
  Tablets: 'Specify weight per tablet, coating options and tablets per serving.',
  Softgels: 'Specify the fill per softgel, shell material and softgels per serving.',
  Liquid: 'Confirm volume per serving, total fill and the dispensing method.'
};
const number = n => n.toLocaleString('en-US');
const ids = Object.keys(names);
let draft = '';
let incomplete = true;

function refreshPacks() {
  const allowed = containers[el('format').value] || [];
  const pack = el('pack');
  pack.replaceChildren(new Option(allowed.length ? 'Select packaging' : 'Select format first', ''));
  for (const item of allowed) pack.add(new Option(item, item));
  pack.disabled = !allowed.length;
}

function render() {
  const data = Object.fromEntries(ids.map(id => [id, el(id).value.trim()]));
  const invalid = [];
  const pending = [];
  el('status').textContent = '';
  for (const [id, max] of [['count',10000000], ['servings',10000]]) {
    const value = data[id];
    const bad = !!value && (!/^[0-9]+$/.test(value) || +value < 1 || +value > max);
    el(id).setAttribute('aria-invalid', String(bad));
    el(id+'-hint').textContent = bad ? 'Enter a whole number from 1 to ' + number(max) + '.' : '';
    if (bad) {
      invalid.push(names[id].toLowerCase());
      data[id] = '';
    }
  }
  if (data.category === 'Other supplement') data.category = '';
  if (data.market === 'Other market') data.market = '';
  const lines = [];
  for (const id of ids) {
    if (!data[id]) pending.push(names[id].toLowerCase());
    const value = ['count','servings'].includes(id) && data[id] ? number(+data[id]) : data[id];
    lines.push(names[id] + ' — ' + (value || '[open]'));
  }
  const total = +data.servings * +data.count;
  if (total) {
    lines.push('Total servings — ' + number(total));
    if (data.pack.includes('single-serving')) {
      lines.push('Individual ' + data.pack.split(' ').pop() + ' — ' + number(total));
    }
  }
  const asks = ['Confirm the minimum run, unit price per finished pack and price per serving. List what the price includes.',
    'Separate one-time fees, recurring costs and freight. State the delivery terms, quote validity and when the production clock starts.'];
  if (formatQuestions[data.format]) asks.push(formatQuestions[data.format]);
  if (el('sample').checked) asks.push('List sample costs, timing and approval steps.');
  if (el('testing').checked) asks.push('Itemize testing and identify which batch records you can share.');
  if (el('extra').checked) asks.push(data.count ? 'Also quote ' + number(+data.count * 2) + ' finished packs on the same basis.' : 'Also quote twice the initial volume once confirmed.');
  const notes = pending.length ? 'Please flag any assumptions about the open items before quoting.' : 'Please identify any changes needed to meet this brief.';
  const content = lines.join('\n') + '\n\nPlease include the following in your reply.\n' +
    asks.map(a => '• ' + a).join('\n') + '\n\n' + notes;
  el('paper-text').textContent = content;
  draft = 'REQUEST FOR QUOTATION\n\n' + content + '\n';
  const filled = ids.length - pending.length;
  incomplete = !!pending.length;
  el('score').textContent = filled + ' of ' + ids.length + ' fields';
  el('progress').value = filled;
  const warning = el('warning');
  warning.classList.toggle('invalid', !!invalid.length);
  warning.textContent = invalid.length ? 'Fix ' + invalid.join(' and ') + ' before exporting.' :
    incomplete ? 'Still open — ' + pending.join(', ') + '. Fill these in or export a draft.' :
    'All fields filled. Check the exact formula, serving size and delivery point before sharing.';
  el('save').disabled = el('copy').disabled = !!invalid.length;
}

function setFields(example) {
  const values = example ? {
    category:'Electrolyte blend', format:'Powder', route:'Stock formula',
    market:'United States', pack:'Box of single-serving sticks', servings:'15', count:'800'
  } : {};
  for (const id of ids) {
    if (id === 'pack') refreshPacks();
    el(id).value = values[id] || (id === 'currency' ? 'USD' : '');
  }
  el('sample').checked = el('testing').checked = true;
  el('extra').checked = example;
  render();
  el('status').textContent = example ? 'Example loaded. Replace the sample values before sharing.' : 'Draft cleared.';
}

el('format').addEventListener('change', () => { refreshPacks(); render(); });
el('inputs').addEventListener('input', render);
document.querySelector('.checks').addEventListener('change', render);
el('example').addEventListener('click', () => setFields(true));
el('clear').addEventListener('click', () => setFields(false));
el('save').addEventListener('click', () => {
  const file = new Blob([draft], {type:'text/plain;charset=utf-8'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = incomplete ? 'supplement-rfq-draft.txt' : 'supplement-rfq.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  el('status').textContent = 'TXT prepared. Look for ' + link.download + ' in your downloads.';
});
el('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(draft);
    el('status').textContent = 'Brief copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(document.querySelector('.paper'));
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    el('status').textContent = 'Brief selected. Use your device’s Copy command or download the TXT file.';
  }
});
refreshPacks();
render();

