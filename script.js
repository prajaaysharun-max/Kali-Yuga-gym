const S = [
 ['Monday',[['Pilates','7:00 - 8:00 am','pilates'],['Yoga','8:00 - 9:00 am','yoga'],['Muay Thai Kids','4:30 - 5:30 pm','muay'],['Thai Fit','5:30 - 6:30 pm','thaifit'],['Muay Thai','6:30 - 7:30 pm','muay']]],
 ['Tuesday',[['Kalari','7:00 - 8:00 am','kalari'],['Muay Thai','8:00 - 9:00 am','muay'],['Boxing','5:30 - 6:30 pm','boxing'],['Muay Thai Girls','6:30 - 7:30 pm','muay']]],
 ['Wednesday',[['Restorative Movement','8:00 - 9:00 am','restorative'],['Muay Thai Kids','4:30 - 5:30 pm','muay'],['Muay Thai','6:30 - 7:30 pm','muay']]],
 ['Thursday',[['Kalari','7:00 - 8:00 am','kalari'],['Yoga','8:00 - 9:00 am','yoga'],['Thai Fit','5:30 - 6:30 pm','thaifit']]],
 ['Friday',[['Pilates','7:00 - 8:00 am','pilates'],['Boxing','8:00 - 9:00 am','boxing'],['Muay Thai','6:30 - 7:30 pm','muay']]]
];
const F = [['all','All classes'],['muay','Muay Thai'],['thaifit','Thai Fit'],['boxing','Boxing'],['kalari','Kalari'],['yoga','Yoga'],['pilates','Pilates'],['restorative','Restorative']];
const fl = document.getElementById('filters'), days = document.getElementById('days');
function draw(f) {
  fl.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.f === f));
  days.innerHTML = S.map(([d, list]) => {
    const rows = list.filter(r => f === 'all' || r[2] === f);
    return rows.length ? `<article class="card day"><h4>${d}<small>${list.length} SESSIONS</small></h4>${rows.map(r => `<div><p style="margin:0;color:#fff"><b>${r[0]}</b><em>${r[1]}</em></p><span>${r[0].toUpperCase()}</span></div>`).join('')}</article>` : '';
  }).join('');
}
fl.innerHTML = F.map(([k, n]) => `<button data-f="${k}">${n}</button>`).join('');
fl.onclick = e => { if (e.target.dataset.f) draw(e.target.dataset.f); };
draw('all');
document.getElementById('count').textContent = S.reduce((n, d) => n + d[1].length, 0);
const dlg = document.getElementById('book');
document.querySelectorAll('[data-book]').forEach(b => b.onclick = () => { document.body.classList.remove('nav'); dlg.showModal(); });
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
document.querySelectorAll('nav a').forEach(a => a.onclick = () => document.body.classList.remove('nav'));
