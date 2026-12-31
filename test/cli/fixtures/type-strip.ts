const util = require('util');

function id(arg: string) {
  return arg;
}

QUnit.module('Extension TS', function () {
  QUnit.test('foo', function (assert) {
    assert.strictEqual('x', id('x'));
    assert.true(util.types.isDate(new Date));
  });
});
