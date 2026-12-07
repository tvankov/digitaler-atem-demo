// Bulgarische Beschriftung fuer den Test mit Angel: ersetzt nur sichtbare Texte, das Programm bleibt unveraendert.
const words = [
  ['Aufnehmen geht in diesem Browser nicht.', 'Записът не се поддържа в този браузър.'],
  ['Look 11 · Mikrofon', 'Дигиталният дъх · Микрофон'],
  ['Platzhalterklang aus dem Synthesizer · Tasten 1/2/3 wählen eine Spur, Pfeile ändern sie', 'Временен звук от синтезатор · клавиши 1/2/3 избират писта, стрелките я променят'],
  ['Mikrofon: Stereo, Blasen wandern nach links und rechts', 'Микрофон: стерео, мехурчетата се движат наляво и надясно'],
  ['Mikrofon: Mono, Blasen bleiben nahe der Mitte', 'Микрофон: моно, мехурчетата остават близо до средата'],
  ['Alle drei Bereiche gemeinsam (automatisch)', 'Трите части заедно (автоматично)'], ['Teil wird erkannt. Von Hand: oben anklicken oder A, P, S.', 'Трите части реагират на свиренето. Ръчно: щракнете горе или A, P, S.'],
  ['Kein Ton vom Mikrofon: Gerät und Freigabe prüfen, Stärke erhöhen oder in Chrome öffnen.', 'Не се чува звук от микрофона: проверете устройството и разрешението, увеличете чувствителността или отворете в Chrome.'],
  ['Raumgeräusch wird gemessen: bitte eine Sekunde ruhig sein.', 'Измерва се шумът в стаята: моля, един момент тишина.'],
  ['Mikrofon nicht freigegeben oder nicht gefunden.', 'Микрофонът не е разрешен или не е намерен.'],
  ['Teil wählen: oben anklicken oder Tasten A, P, S.', 'Изберете част: щракнете горе или клавиши A, P, S.'],
  ['Aufnahme läuft…', 'Записва се…'], ['⬇ Aufnahme speichern', '⬇ Запази записа'], ['■ Aufnahme beenden', '■ Спри записа'], ['● Aufnehmen', '● Запис'],
  ['🎤 Mikrofon läuft', '🎤 Микрофонът работи'], ['🎤 Mikrofon', '🎤 Микрофон'], ['❚❚ Pause', '❚❚ Пауза'], ['▶ Weiter', '▶ Продължи'], ['▶ Start', '▶ Старт'], ['↺ Neu', '↺ Отначало'],
  ['Weniger Bewegung', 'По-малко движение'], ['Nur Akkordeon', 'Само акордеон'], ['Akkordeon-Probe', 'Акордеонна проба'], ['Akkordeon', 'Акордеон'],
  ['2 · Horo im 7/8-Takt', '2 · Хоро 7/8'], ['1 · Tango', '1 · Танго'], ['3 · Walzer', '3 · Валс'], ['Mikro-Stärke', 'Чувствителност'],
  ['1 · Luft', '1 · Въздух'], ['2 · Rhythmus', '2 · Ритъм'], ['3 · Töne', '3 · Тонове'], ['Experiment: Fusion', 'Настройки на образа'], ['„tz“ testen', 'Проба „цъ“'],
  ['Menü', 'Меню'], ['Atem', 'Дъх'], ['Puls', 'Пулс'], ['Spur', 'Следа'], ['Pegel', 'Ниво'],
  ['Nebel', 'Мъгла'], ['Fäden', 'Нишки'], ['Staub', 'Прах'], ['Tiefe', 'Дълбочина'], ['Flugwinkel in Grad', 'Ъгъл на камерата'], ['Hineinfliegen', 'Приближаване'], ['Flugtempo', 'Скорост на камерата'],
  ['Atemradius in Prozent', 'Радиус на дъха'], ['Unschärfe', 'Размазване'], ['Auflösen in Rauch', 'Разтваряне в дим'], ['Körnung', 'Зърнистост'], ['Wirbel', 'Вихри'], ['Farbigkeit', 'Цветност'], ['Atem', 'Дъх'],
];
function translate(node) {
  if (node.nodeType === 3) {
    const text = node.textContent, trimmed = text.trim();
    for (const [de, bg] of words) if (trimmed === de || (de === 'Pegel' && trimmed.includes(de))) { node.textContent = text.replace(de, bg); return; }
  } else if (node.nodeName !== 'SCRIPT' && node.nodeName !== 'STYLE') node.childNodes.forEach(translate);
}
translate(document.body);
new MutationObserver(list => list.forEach(m => { if (m.type === 'characterData') translate(m.target); m.addedNodes.forEach(translate); }))
  .observe(document.body, { childList: true, subtree: true, characterData: true });
