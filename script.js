const haikus = {
  function: ["Function called at dawn\nReturning undefined dreams\nStack overflow waits", "Arguments passed in\nTransformed through logic pure\nValue returned home"],
  loop: ["For each iteration\nThe counter increments slow\nBreak never arrives", "While true runs forever\nInfinite loop of despair\nCtrl-C saves us"],
  error: ["Red text fills the screen\nNull pointer exception thrown\nConsole.log my tears", "Try and catch the bug\nFinally it escapes me\nStack trace tells no lies"],
  general: ["Semicolon missed\nThe parser weeps silently\nSyntax error blooms", "Git commit my soul\nPush to origin master\nMerge conflicts arise", "Legacy code waits\nNo tests to guide refactor\nPray and deploy"]
};
function generateHaiku() {
  const code = document.getElementById('code').value.toLowerCase();
  let cat = 'general';
  if (code.includes('function') || code.includes('=>')) cat = 'function';
  else if (code.includes('for') || code.includes('while')) cat = 'loop';
  else if (code.includes('try') || code.includes('error')) cat = 'error';
  const opts = haikus[cat];
  document.getElementById('haiku').querySelector('.haiku-text').textContent = opts[Math.floor(Math.random() * opts.length)];
}