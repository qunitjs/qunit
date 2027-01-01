/* eslint-env browser */
QUnit.module('QUnit.config [preconfigured]');

QUnit.test('config', function (assert) {
  assert.strictEqual(QUnit.config.maxDepth, 5, 'maxDepth default');
  assert.false(QUnit.config.autostart, 'autostart');
  assert.strictEqual(QUnit.config.seed, 'd84af39036', 'seed');

  // readFlatPreconfigBoolean
  assert.true(QUnit.config.altertitle, 'altertitle "true"');
  assert.true(QUnit.config.noglobals, 'noglobals "1"');
  assert.false(QUnit.config.notrycatch, 'notrycatch "false"');
});

window.addEventListener('load', function () {
  setTimeout(function () {
    QUnit.start();
  }, 1);
});
