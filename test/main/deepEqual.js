QUnit.module('equiv');

QUnit.test('Primitive types and constants', function (assert) {
  assert.true(QUnit.equiv(null, null), 'null');
  assert.false(QUnit.equiv(null, {}), 'null');
  assert.false(QUnit.equiv(null, undefined), 'null');
  assert.false(QUnit.equiv(null, 0), 'null');
  assert.false(QUnit.equiv(null, false), 'null');
  assert.false(QUnit.equiv(null, ''), 'null');
  assert.false(QUnit.equiv(null, []), 'null');

  assert.true(QUnit.equiv(undefined, undefined), 'undefined');
  assert.false(QUnit.equiv(undefined, null), 'undefined');
  assert.false(QUnit.equiv(undefined, 0), 'undefined');
  assert.false(QUnit.equiv(undefined, false), 'undefined');
  assert.false(QUnit.equiv(undefined, {}), 'undefined');
  assert.false(QUnit.equiv(undefined, []), 'undefined');
  assert.false(QUnit.equiv(undefined, ''), 'undefined');

  // Nan usually doest not equal to Nan using the '==' operator.
  // Only isNaN() is able to do it.
  assert.true(QUnit.equiv(0 / 0, 0 / 0), 'NaN');
  assert.true(QUnit.equiv(1 / 0, 2 / 0), 'Infinity');
  assert.false(QUnit.equiv(-1 / 0, 2 / 0), '-Infinity vs Infinity');
  assert.true(QUnit.equiv(-1 / 0, -2 / 0), '-Infinity vs -Infinity');
  assert.false(QUnit.equiv(0 / 0, 1 / 0), 'NaN vs Infinity');
  assert.false(QUnit.equiv(1 / 0, 0 / 0), 'NaN vs Infinity');
  assert.false(QUnit.equiv(0 / 0, null), 'NaN');
  assert.false(QUnit.equiv(0 / 0, undefined), 'NaN');
  assert.false(QUnit.equiv(0 / 0, 0), 'NaN');
  assert.false(QUnit.equiv(0 / 0, false), 'NaN');
  assert.false(QUnit.equiv(0 / 0, function () {}), 'NaN');
  assert.false(QUnit.equiv(1 / 0, null), 'NaN, Infinity');
  assert.false(QUnit.equiv(1 / 0, undefined), 'NaN, Infinity');
  assert.false(QUnit.equiv(1 / 0, 0), 'NaN, Infinity');
  assert.false(QUnit.equiv(1 / 0, 1), 'NaN, Infinity');
  assert.false(QUnit.equiv(1 / 0, false), 'NaN, Infinity');
  assert.false(QUnit.equiv(1 / 0, true), 'NaN, Infinity');
  assert.false(QUnit.equiv(1 / 0, function () {}), 'NaN, Infinity');

  assert.true(QUnit.equiv(0, 0), 'number');
  assert.false(QUnit.equiv(0, 1), 'number');
  assert.false(QUnit.equiv(1, 0), 'number');
  assert.true(QUnit.equiv(1, 1), 'number');
  assert.true(QUnit.equiv(1.1, 1.1), 'number');
  assert.true(QUnit.equiv(0.0000005, 0.0000005), 'number');
  assert.false(QUnit.equiv(0, ''), 'number');
  assert.false(QUnit.equiv(0, '0'), 'number');
  assert.false(QUnit.equiv(1, '1'), 'number');
  assert.false(QUnit.equiv(0, false), 'number');
  assert.false(QUnit.equiv(1, true), 'number');

  assert.true(QUnit.equiv(true, true), 'boolean');
  assert.false(QUnit.equiv(true, false), 'boolean');
  assert.false(QUnit.equiv(false, true), 'boolean');
  assert.false(QUnit.equiv(false, 0), 'boolean');
  assert.false(QUnit.equiv(false, null), 'boolean');
  assert.false(QUnit.equiv(false, undefined), 'boolean');
  assert.false(QUnit.equiv(true, 1), 'boolean');
  assert.false(QUnit.equiv(true, null), 'boolean');
  assert.false(QUnit.equiv(true, undefined), 'boolean');

  assert.true(QUnit.equiv('', ''), 'string');
  assert.true(QUnit.equiv('a', 'a'), 'string');
  assert.true(QUnit.equiv('foobar', 'foobar'), 'string');
  assert.false(QUnit.equiv('foobar', 'foo'), 'string');
  assert.false(QUnit.equiv('', 0), 'string');
  assert.false(QUnit.equiv('', false), 'string');
  assert.false(QUnit.equiv('', null), 'string');
  assert.false(QUnit.equiv('', undefined), 'string');

  // Rename for lint validation.
  // We know this is bad, we are asserting whether we can coop with bad code like this.
  var SafeNumber = Number;
  var SafeString = String;
  var SafeBoolean = Boolean;
  var SafeObject = Object;

  // primitives vs. objects

  assert.true(QUnit.equiv(0, new SafeNumber()), 'number 0 primitive vs. object');
  assert.true(QUnit.equiv(new SafeNumber(), 0), 'number 0 object vs. primitive');
  assert.true(QUnit.equiv(new SafeNumber(), new SafeNumber()), 'empty number objects');
  assert.true(QUnit.equiv(1, new SafeNumber(1)), 'number 1 primitive vs. object');
  assert.true(QUnit.equiv(new SafeNumber(1), 1), 'number 1 object vs. primitive');
  assert.true(QUnit.equiv(new SafeNumber(1), new SafeNumber(1)), 'number 1 objects');
  assert.true(QUnit.equiv(NaN, new SafeNumber(NaN)), 'number NaN primitive vs. object');
  assert.true(QUnit.equiv(new SafeNumber(NaN), NaN), 'number NaN object vs. primitive');
  assert.true(QUnit.equiv(new SafeNumber(NaN), new SafeNumber(NaN)), 'number NaN objects');
  assert.false(QUnit.equiv(0, new SafeNumber(1)), 'differing number primitive vs. object');
  assert.false(QUnit.equiv(new SafeNumber(0), 1), 'differing number object vs. primitive');

  assert.true(QUnit.equiv('', new SafeString()), 'empty string primitive vs. object');
  assert.true(QUnit.equiv(new SafeString(), ''), 'empty string object vs. primitive');
  assert.true(QUnit.equiv(new SafeString(), new SafeString()), 'empty string objects');
  assert.true(QUnit.equiv('My String', new SafeString('My String')), 'nonempty string primitive vs. object');
  assert.true(QUnit.equiv(new SafeString('My String'), 'My String'), 'nonempty string object vs. primitive');
  assert.true(QUnit.equiv(new SafeString('My String'), new SafeString('My String')), 'nonempty string objects');
  assert.false(QUnit.equiv('Bad String', new SafeString('My String')), 'differing string primitive vs. object');
  assert.false(QUnit.equiv(new SafeString('Bad String'), 'My String'), 'differing string object vs. primitive');

  assert.true(QUnit.equiv(false, new SafeBoolean()), 'boolean false primitive vs. object');
  assert.true(QUnit.equiv(new SafeBoolean(), false), 'boolean empty object vs. primitive');
  assert.true(QUnit.equiv(new SafeBoolean(), new SafeBoolean()), 'empty boolean objects');
  assert.true(QUnit.equiv(true, new SafeBoolean(true)), 'boolean true primitive vs. object');
  assert.true(QUnit.equiv(new SafeBoolean(true), true), 'boolean true object vs. primitive');
  assert.true(QUnit.equiv(new SafeBoolean(true), new SafeBoolean(true)), 'boolean true objects');
  assert.true(QUnit.equiv(true, new SafeBoolean(1)), 'boolean true primitive vs. truthy object');
  assert.true(QUnit.equiv(false, new SafeBoolean(false)), 'boolean false primitive vs. false object');
  assert.true(QUnit.equiv(new SafeBoolean(false), false), 'boolean false object vs. primitive');
  assert.true(QUnit.equiv(new SafeBoolean(false), new SafeBoolean(false)), 'boolean false objects');
  assert.true(QUnit.equiv(false, new SafeBoolean(0)), 'boolean false primitive vs. 0 object');
  assert.false(QUnit.equiv(true, new SafeBoolean(false)), 'differing boolean primitive vs. object');
  assert.false(QUnit.equiv(new SafeBoolean(false), true), 'differing boolean object vs. primitive');

  assert.true(QUnit.equiv(new SafeObject(), {}), 'empty object instantiation vs. literal');
  assert.true(QUnit.equiv({}, new SafeObject()), 'empty object literal vs. instantiation');
  assert.false(QUnit.equiv(new SafeObject(), { a: 1 }), 'empty object instantiation vs. nonempty literal');
  assert.false(QUnit.equiv({ a: 1 }, new SafeObject()), 'nonempty object literal vs. empty instantiation');
  assert.false(QUnit.equiv({ a: undefined }, new SafeObject()), 'other nonempty object literal vs. empty instantiation');
  assert.false(QUnit.equiv(new SafeObject(), { a: undefined }), 'empty object instantiation vs. other nonempty literal');
});

QUnit.test('Consecutive argument pairs', function (assert) {
  // degenerate cases with <2 inputs
  assert.true(QUnit.equiv());
  assert.true(QUnit.equiv(1));

  // otherwise every "consecutive pair" must be equivalent
  assert.true(QUnit.equiv(1, 1, 1));
  assert.false(QUnit.equiv(1, 1, 2));
  assert.true(QUnit.equiv(1, 1, 1, 1));
  assert.false(QUnit.equiv(1, 1, 1, 2));
  assert.true(QUnit.equiv(1, 1, 1, 1, 1));
});

QUnit.test('Objects basics', function (assert) {
  assert.true(QUnit.equiv({}, {}));
  assert.false(QUnit.equiv({}, null));
  assert.false(QUnit.equiv({}, undefined));
  assert.false(QUnit.equiv({}, 0));
  assert.false(QUnit.equiv({}, false));

  // This test is a hard one, it is very important
  // REASONS:
  // 1) They are of the same type "object"
  // 2) [] instanceof Object is true
  // 3) Their properties are the same (doesn't exists)
  assert.false(QUnit.equiv({}, []));

  assert.true(QUnit.equiv({ a: 1 }, { a: 1 }));
  assert.false(QUnit.equiv({ a: 1 }, { a: '1' }));
  assert.true(QUnit.equiv({ a: [] }, { a: [] }));
  assert.false(QUnit.equiv({ a: {} }, { a: null }));
  assert.false(QUnit.equiv({ a: 1 }, {}));
  assert.false(QUnit.equiv({}, { a: 1 }));

  // Hard ones
  assert.false(QUnit.equiv({ a: undefined }, {}));
  assert.false(QUnit.equiv({}, { a: undefined }));
  assert.false(QUnit.equiv(
    {
      a: [{ bar: undefined }]
    },
    {
      a: [{ bat: undefined }]
    }
  ));
});

QUnit.test('Objects with null prototypes', function (assert) {
  var nonEmptyWithNoProto;

  // Objects with no prototype, created via Object.create(null), are used
  // e.g. as dictionaries.
  // Being able to test equivalence against object literals is quite useful.
  assert.true(
    QUnit.equiv(Object.create(null), {}),
    'empty object without prototype VS empty object'
  );

  assert.true(
    QUnit.equiv({}, Object.create(null)),
    'empty object VS empty object without prototype'
  );

  nonEmptyWithNoProto = Object.create(null);
  nonEmptyWithNoProto.foo = 'bar';

  assert.true(
    QUnit.equiv(nonEmptyWithNoProto, { foo: 'bar' }),
    'object without prototype VS object'
  );

  assert.true(
    QUnit.equiv({ foo: 'bar' }, nonEmptyWithNoProto),
    'object VS object without prototype'
  );
});

QUnit.test('Object prototype constructor is null', function (assert) {
  // Ref https://github.com/qunitjs/qunit/issues/851
  // Instances of this custom class have similar characteristics to null-objects.
  function NullObject () {}
  NullObject.prototype = Object.create(null, {
    constructor: {
      value: null
    }
  });

  var a = new NullObject();
  a.foo = 1;
  var b = { foo: 1 };

  assert.true(QUnit.equiv(a, b));
  assert.true(QUnit.equiv(b, a));
});

QUnit.test('Arrays basics', function (assert) {
  assert.true(QUnit.equiv([], []));

  // May be a hard one, can invoke a crash at execution.
  // because their types are both "object" but null isn't
  // like a true object, it doesn't have any property at all.
  assert.false(QUnit.equiv([], null));

  assert.false(QUnit.equiv([], undefined));
  assert.false(QUnit.equiv([], false));
  assert.false(QUnit.equiv([], 0));
  assert.false(QUnit.equiv([], ''));

  // May be a hard one, but less hard
  // than {} with [] (note the order)
  assert.false(QUnit.equiv([], {}));

  assert.false(QUnit.equiv([null], []));
  assert.false(QUnit.equiv([undefined], []));
  assert.false(QUnit.equiv([], [null]));
  assert.false(QUnit.equiv([], [undefined]));
  assert.false(QUnit.equiv([null], [undefined]));
  assert.true(QUnit.equiv([[]], [[]]));
  assert.true(QUnit.equiv([[], [], []], [[], [], []]));

  assert.true(
    QUnit.equiv(
      [[], [], [[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]],
      [[], [], [[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
    )
  );

  assert.false(
    QUnit.equiv(
      [[], [], [[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]],
      [[], [], [[[[[[[[[[[[[[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
    ),
    'shorter'
  );

  assert.false(
    QUnit.equiv(
      [[], [], [[[[[[[[[[[[[[[[[[[[[[[[[[[[[[{}]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]],
      [[], [], [[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
    ),
    'deepest element not an array'
  );

  // https://github.com/qunitjs/qunit/issues/1846
  /* eslint-disable no-sparse-arrays */
  assert.true(QUnit.equiv([, 1], [, 1]), 'matching hole via literal');
  assert.true(QUnit.equiv(Array(1), Array(1)), 'matching hole via new Array');
  assert.true(QUnit.equiv(Array(1), [,]), 'equivalent sparse via new Array and literal');
  assert.false(QUnit.equiv([0, , 2], [0, undefined, 2]), 'missing index');
  assert.false(QUnit.equiv([undefined, 1], [, 1]), 'extra index');
  /* eslint-enable */

  // same multidimensional
  assert.true(QUnit.equiv(
    [1, 2, 3, 4, 5, 6, 7, 8, 9, [
      1, 2, 3, 4, 5, 6, 7, 8, 9, [
        1, 2, 3, 4, 5, [
          [6, 7, 8, 9, [
            [
              1, 2, 3, 4, [
                2, 3, 4, [
                  1, 2, [
                    1, 2, 3, 4, [
                      1, 2, 3, 4, 5, 6, 7, 8, 9, [
                        0
                      ], 1, 2, 3, 4, 5, 6, 7, 8, 9
                    ], 5, 6, 7, 8, 9
                  ], 4, 5, 6, 7, 8, 9
                ], 5, 6, 7, 8, 9
              ], 5, 6, 7
            ]
          ]
          ]
        ]
      ]]],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, [
      1, 2, 3, 4, 5, 6, 7, 8, 9, [
        1, 2, 3, 4, 5, [
          [6, 7, 8, 9, [
            [
              1, 2, 3, 4, [
                2, 3, 4, [
                  1, 2, [
                    1, 2, 3, 4, [
                      1, 2, 3, 4, 5, 6, 7, 8, 9, [
                        0
                      ], 1, 2, 3, 4, 5, 6, 7, 8, 9
                    ], 5, 6, 7, 8, 9
                  ], 4, 5, 6, 7, 8, 9
                ], 5, 6, 7, 8, 9
              ], 5, 6, 7
            ]
          ]
          ]
        ]
      ]]]
  ), 'Multidimensional');

  // different multidimensional
  assert.false(QUnit.equiv(
    [1, 2, 3, 4, 5, 6, 7, 8, 9, [
      1, 2, 3, 4, 5, 6, 7, 8, 9, [
        1, 2, 3, 4, 5, [
          [6, 7, 8, 9, [
            [
              1, 2, 3, 4, [
                2, 3, 4, [
                  1, 2, [
                    1, 2, 3, 4, [
                      1, 2, 3, 4, 5, 6, 7, 8, 9, [
                        0
                      ], 1, 2, 3, 4, 5, 6, 7, 8, 9
                    ], 5, 6, 7, 8, 9
                  ], 4, 5, 6, 7, 8, 9
                ], 5, 6, 7, 8, 9
              ], 5, 6, 7
            ]
          ]
          ]
        ]
      ]]],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, [
      1, 2, 3, 4, 5, 6, 7, 8, 9, [
        1, 2, 3, 4, 5, [
          [6, 7, 8, 9, [
            [
              1, 2, 3, 4, [
                2, 3, 4, [
                  1, 2, [
                    '1', 2, 3, 4, [ // string instead of number
                      1, 2, 3, 4, 5, 6, 7, 8, 9, [
                        0
                      ], 1, 2, 3, 4, 5, 6, 7, 8, 9
                    ], 5, 6, 7, 8, 9
                  ], 4, 5, 6, 7, 8, 9
                ], 5, 6, 7, 8, 9
              ], 5, 6, 7
            ]
          ]
          ]
        ]
      ]]]
  ), 'Multidimensional');

  // different multidimensional
  assert.false(QUnit.equiv(
    [1, 2, 3, 4, 5, 6, 7, 8, 9, [
      1, 2, 3, 4, 5, 6, 7, 8, 9, [
        1, 2, 3, 4, 5, [
          [6, 7, 8, 9, [
            [
              1, 2, 3, 4, [
                2, 3, 4, [
                  1, 2, [
                    1, 2, 3, 4, [
                      1, 2, 3, 4, 5, 6, 7, 8, 9, [
                        0
                      ], 1, 2, 3, 4, 5, 6, 7, 8, 9
                    ], 5, 6, 7, 8, 9
                  ], 4, 5, 6, 7, 8, 9
                ], 5, 6, 7, 8, 9
              ], 5, 6, 7
            ]
          ]
          ]
        ]
      ]]],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, [
      1, 2, 3, 4, 5, 6, 7, 8, 9, [
        1, 2, 3, 4, 5, [
          [6, 7, 8, 9, [
            [
              1, 2, 3, 4, [
                2, 3, [ // missing an element (4)
                  1, 2, [
                    1, 2, 3, 4, [
                      1, 2, 3, 4, 5, 6, 7, 8, 9, [
                        0
                      ], 1, 2, 3, 4, 5, 6, 7, 8, 9
                    ], 5, 6, 7, 8, 9
                  ], 4, 5, 6, 7, 8, 9
                ], 5, 6, 7, 8, 9
              ], 5, 6, 7
            ]
          ]
          ]
        ]
      ]]]
  ), 'Multidimensional');
});

QUnit.test('Functions', function (assert) {
  var f0 = function () {};
  var f1 = function () {};

  // f2 and f3 have the same code, formatted differently
  var f2 = function () { return 0; };
  var f3 = function () {
    // eslint-disable-next-line semi
    return 0 // this comment and no semicoma as difference
  };

  assert.false(QUnit.equiv(function () {}, function () {}), 'Anonymous functions with exact source code');
  assert.false(QUnit.equiv(function () {}, function () {
    return true;
  }), 'Anonymous functions with different source');

  assert.true(QUnit.equiv(f0, f0), 'same references');
  assert.false(QUnit.equiv(f0, f1), 'exact source code, different references');
  assert.false(QUnit.equiv(f2, f3), 'equivalent source code, different references');
  assert.false(QUnit.equiv(f1, f2), 'different source code, different references');
  assert.false(QUnit.equiv(function () {}, true));
  assert.false(QUnit.equiv(function () {}, undefined));
  assert.false(QUnit.equiv(function () {}, null));
  assert.false(QUnit.equiv(function () {}, {}));
});

QUnit.test('Date instances', function (assert) {
  // Date, we don't need to test Date.parse() because it returns a number.
  // Only test the Date instances by setting them a fix date.
  // The date use is midnight January 1, 1970
  var d1, d2, d3;

  d1 = new Date();
  d1.setTime(0); // fix the date

  d2 = new Date();
  d2.setTime(0); // fix the date

  d3 = new Date(); // The very now

  // Anyway their types differs, just in case the code fails in the order in which it deals with date
  // d1.valueOf() returns 0, but d1 and 0 are different
  assert.false(QUnit.equiv(d1, 0));

  // test same values date and different instances equality
  assert.true(QUnit.equiv(d1, d2));

  // test different date and different instances difference
  assert.false(QUnit.equiv(d1, d3));
});

QUnit.test('RegExp', function (assert) {
  // Must test cases that imply those traps:
  // var a = /./;
  // a instanceof Object; // Oops
  // a instanceof RegExp; // Oops
  // typeof a === "function"; // Oops, false in IE and Opera, true in FF and Safari ("object")

  // Tests same regex with same modifiers in different order
  var regex1; var regex2; var regex3; var r3a; var r3b; var ru1; var ru2;
  var r1 = /foo/;
  var r2 = /foo/gim;
  var r3 = /foo/gmi;
  var r4 = /foo/igm;
  var r5 = /foo/img;
  var r6 = /foo/mig;
  var r7 = /foo/mgi;
  var ri1 = /foo/i;
  var ri2 = /foo/i;
  var rm1 = /foo/m;
  var rm2 = /foo/m;
  var rg1 = /foo/g;
  var rg2 = /foo/g;

  assert.true(QUnit.equiv(r2, r3), 'Modifier order');
  assert.true(QUnit.equiv(r2, r4), 'Modifier order');
  assert.true(QUnit.equiv(r2, r5), 'Modifier order');
  assert.true(QUnit.equiv(r2, r6), 'Modifier order');
  assert.true(QUnit.equiv(r2, r7), 'Modifier order');
  assert.false(QUnit.equiv(r1, r2), 'Modifier');

  assert.true(QUnit.equiv(ri1, ri2), 'Modifier');
  assert.false(QUnit.equiv(r1, ri1), 'Modifier');
  assert.false(QUnit.equiv(ri1, rm1), 'Modifier');
  assert.false(QUnit.equiv(r1, rm1), 'Modifier');
  assert.false(QUnit.equiv(rm1, ri1), 'Modifier');
  assert.true(QUnit.equiv(rm1, rm2), 'Modifier');
  assert.false(QUnit.equiv(rg1, rm1), 'Modifier');
  assert.false(QUnit.equiv(rm1, rg1), 'Modifier');
  assert.true(QUnit.equiv(rg1, rg2), 'Modifier');

  // Compare unicode modifier
  // Support IE 11: Use RegExp constructor to avoid syntax error
  try {
    r2 = new RegExp('foo', 'umig');
    r3 = new RegExp('foo', 'mgiu');
    assert.true(QUnit.equiv(r2, r3), 'Modifier order');
    assert.false(QUnit.equiv(r1, r2), 'Modifier');

    ru1 = new RegExp('\\u{1D306}', 'u');
    ru2 = new RegExp('\\u{1D306}', 'u');
    assert.false(QUnit.equiv(ru1, rg1), 'Modifier');
    assert.false(QUnit.equiv(rg1, ru1), 'Modifier');
    assert.true(QUnit.equiv(ru1, ru2), 'Modifier');
  } catch (e) {}

  // Different regex, same modifiers
  r1 = /[a-z]/gi;
  r2 = /[0-9]/gi; // oops! different
  assert.false(QUnit.equiv(r1, r2), 'Regex pattern');

  r1 = /0/ig;
  r2 = /"0"/ig; // oops! different
  assert.false(QUnit.equiv(r1, r2), 'Regex pattern');

  r1 = /[\n\r\u2028\u2029]/g;
  r2 = /[\n\r\u2028\u2029]/g;
  r3 = /[\n\r\u2028\u2028]/g; // differs from r1
  r4 = /[\n\r\u2028\u2029]/; // differs from r1

  assert.true(QUnit.equiv(r1, r2), 'Regex pattern');
  assert.false(QUnit.equiv(r1, r3), 'Regex pattern');
  assert.false(QUnit.equiv(r1, r4), 'Regex pattern');

  // More complex regex
  regex1 = '^[-_.a-z0-9]+@([-_a-z0-9]+\\.)+([A-Za-z][A-Za-z]|[A-Za-z][A-Za-z][A-Za-z])|(([0-9][0-9]?|[0-1][0-9][0-9]|[2][0-4][0-9]|[2][5][0-5]))$';
  regex2 = '^[-_.a-z0-9]+@([-_a-z0-9]+\\.)+([A-Za-z][A-Za-z]|[A-Za-z][A-Za-z][A-Za-z])|(([0-9][0-9]?|[0-1][0-9][0-9]|[2][0-4][0-9]|[2][5][0-5]))$';

  // regex 3 is different: '.' not escaped
  regex3 = '^[-_.a-z0-9]+@([-_a-z0-9]+.)+([A-Za-z][A-Za-z]|[A-Za-z][A-Za-z][A-Za-z])|(([0-9][0-9]?|[0-1][0-9][0-9]|[2][0-4][0-9]|[2][5][0-5]))$';

  r1 = new RegExp(regex1);
  r2 = new RegExp(regex2);
  r3 = new RegExp(regex3); // diff from r21, not same pattern
  r3a = new RegExp(regex3, 'gi'); // diff from r23, not same modifier
  r3b = new RegExp(regex3, 'ig'); // same as r23a

  assert.true(QUnit.equiv(r1, r2), 'Complex Regex');
  assert.false(QUnit.equiv(r1, r3), 'Complex Regex');
  assert.false(QUnit.equiv(r3, r3a), 'Complex Regex');
  assert.true(QUnit.equiv(r3a, r3b), 'Complex Regex');

  // typeof r1 is "function" in some browsers and "object" in others so we must cover this test
  r1 = / /;
  assert.false(QUnit.equiv(r1, function () {}), 'Regex internal');
  assert.false(QUnit.equiv(r1, {}), 'Regex internal');
});

QUnit.test('Complex objects', function (assert) {
  function fn1 () {
    return 'fn1';
  }
  function fn2 () {
    return 'fn2';
  }

  // Try to invert the order of some properties to make sure it is covered.
  // It can failed when properties are compared between unsorted arrays.
  assert.true(QUnit.equiv(
    {
      a: 1,
      b: null,
      c: [{}],
      d: {
        a: 3.14159,
        b: false,
        c: {
          e: fn1,
          f: [[[]]],
          g: {
            j: {
              k: {
                n: {
                  r: 'r',
                  s: [1, 2, 3],
                  t: undefined,
                  u: 0,
                  v: {
                    w: {
                      x: {
                        y: 'Yahoo!',
                        z: null
                      }
                    }
                  }
                },
                q: [],
                p: 1 / 0,
                o: 99
              },
              l: undefined,
              m: null
            }
          },
          d: 0,
          i: true,
          h: 'false'
        }
      },
      e: undefined,
      g: '',
      h: 'h',
      f: {},
      i: []
    },
    {
      a: 1,
      b: null,
      c: [{}],
      d: {
        b: false,
        a: 3.14159,
        c: {
          d: 0,
          e: fn1,
          f: [[[]]],
          g: {
            j: {
              k: {
                n: {
                  r: 'r',
                  t: undefined,
                  u: 0,
                  s: [1, 2, 3],
                  v: {
                    w: {
                      x: {
                        z: null,
                        y: 'Yahoo!'
                      }
                    }
                  }
                },
                o: 99,
                p: 1 / 0,
                q: []
              },
              l: undefined,
              m: null
            }
          },
          i: true,
          h: 'false'
        }
      },
      e: undefined,
      g: '',
      f: {},
      h: 'h',
      i: []
    }
  ));

  assert.false(QUnit.equiv(
    {
      a: 1,
      b: null,
      c: [{}],
      d: {
        a: 3.14159,
        b: false,
        c: {
          d: 0,
          e: fn1,
          f: [[[]]],
          g: {
            j: {
              k: {
                n: {

                  // r: "r", // different: missing a property
                  s: [1, 2, 3],
                  t: undefined,
                  u: 0,
                  v: {
                    w: {
                      x: {
                        y: 'Yahoo!',
                        z: null
                      }
                    }
                  }
                },
                o: 99,
                p: 1 / 0,
                q: []
              },
              l: undefined,
              m: null
            }
          },
          h: 'false',
          i: true
        }
      },
      e: undefined,
      f: {},
      g: '',
      h: 'h',
      i: []
    },
    {
      a: 1,
      b: null,
      c: [{}],
      d: {
        a: 3.14159,
        b: false,
        c: {
          d: 0,
          e: fn1,
          f: [[[]]],
          g: {
            j: {
              k: {
                n: {
                  r: 'r',
                  s: [1, 2, 3],
                  t: undefined,
                  u: 0,
                  v: {
                    w: {
                      x: {
                        y: 'Yahoo!',
                        z: null
                      }
                    }
                  }
                },
                o: 99,
                p: 1 / 0,
                q: []
              },
              l: undefined,
              m: null
            }
          },
          h: 'false',
          i: true
        }
      },
      e: undefined,
      f: {},
      g: '',
      h: 'h',
      i: []
    }
  ));

  assert.false(QUnit.equiv(
    {
      a: 1,
      b: null,
      c: [{}],
      d: {
        a: 3.14159,
        b: false,
        c: {
          d: 0,
          e: fn1,
          f: [[[]]],
          g: {
            j: {
              k: {
                n: {
                  r: 'r',
                  s: [1, 2, 3],
                  t: undefined,
                  u: 0,
                  v: {
                    w: {
                      x: {
                        y: 'Yahoo!',
                        z: null
                      }
                    }
                  }
                },
                o: 99,
                p: 1 / 0,
                q: []
              },
              l: undefined,
              m: null
            }
          },
          h: 'false',
          i: true
        }
      },
      e: undefined,
      f: {},
      g: '',
      h: 'h',
      i: []
    },
    {
      a: 1,
      b: null,
      c: [{}],
      d: {
        a: 3.14159,
        b: false,
        c: {
          d: 0,
          e: fn1,
          f: [[[]]],
          g: {
            j: {
              k: {
                n: {
                  r: 'r',
                  s: [1, 2, 3],
                  // t: undefined, // different: missing a property with an undefined value
                  u: 0,
                  v: {
                    w: {
                      x: {
                        y: 'Yahoo!',
                        z: null
                      }
                    }
                  }
                },
                o: 99,
                p: 1 / 0,
                q: []
              },
              l: undefined,
              m: null
            }
          },
          h: 'false',
          i: true
        }
      },
      e: undefined,
      f: {},
      g: '',
      h: 'h',
      i: []
    }
  ));

  assert.false(QUnit.equiv(
    {
      a: 1,
      b: null,
      c: [{}],
      d: {
        a: 3.14159,
        b: false,
        c: {
          d: 0,
          e: fn1,
          f: [[[]]],
          g: {
            j: {
              k: {
                n: {
                  r: 'r',
                  s: [1, 2, 3],
                  t: undefined,
                  u: 0,
                  v: {
                    w: {
                      x: {
                        y: 'Yahoo!',
                        z: null
                      }
                    }
                  }
                },
                o: 99,
                p: 1 / 0,
                q: []
              },
              l: undefined,
              m: null
            }
          },
          h: 'false',
          i: true
        }
      },
      e: undefined,
      f: {},
      g: '',
      h: 'h',
      i: []
    },
    {
      a: 1,
      b: null,
      c: [{}],
      d: {
        a: 3.14159,
        b: false,
        c: {
          d: 0,
          e: fn1,
          f: [[[]]],
          g: {
            j: {
              k: {
                n: {
                  r: 'r',
                  s: [1, 2, 3],
                  t: undefined,
                  u: 0,
                  v: {
                    w: {
                      x: {
                        y: 'Yahoo!',
                        z: null
                      }
                    }
                  }
                },
                o: 99,
                p: 1 / 0,
                q: {} // different was []
              },
              l: undefined,
              m: null
            }
          },
          h: 'false',
          i: true
        }
      },
      e: undefined,
      f: {},
      g: '',
      h: 'h',
      i: []
    }
  ));

  var same1 = {
    a: [
      'string', null, 0, '1', 1, {
        prop: null,
        foo: [1, 2, null, {}, [], [1, 2, 3]],
        bar: undefined
      }, 3, 'Hey!', 'ÎšÎ¬Î½Îµ Ï€Î¬Î½Ï„Î± Î³Î½Ï‰ÏÎ¯Î¶Î¿Ï…Î¼Îµ Î±Ï‚ Ï„Ï‰Î½, Î¼Î·Ï‡Î±Î½Î®Ï‚ ÎµÏ€Î¹Î´Î¹ÏŒÏÎ¸Ï‰ÏƒÎ·Ï‚ ÎµÏ€Î¹Î´Î¹Î¿ÏÎ¸ÏŽÏƒÎµÎ¹Ï‚ ÏŽÏ‚ Î¼Î¹Î±. ÎšÎ»Ï€ Î±Ï‚'
    ],
    unicode: 'è€ æ±‰è¯ä¸å˜åœ¨ æ¸¯æ¾³å’Œæµ·å¤–çš„åŽäººåœˆä¸ è´µå·ž æˆ‘åŽ»äº†ä¹¦åº— çŽ°åœ¨å°šæœ‰äº‰',
    b: 'b',
    c: fn1
  };

  var same2 = {
    a: [
      'string', null, 0, '1', 1, {
        prop: null,
        foo: [1, 2, null, {}, [], [1, 2, 3]],
        bar: undefined
      }, 3, 'Hey!', 'ÎšÎ¬Î½Îµ Ï€Î¬Î½Ï„Î± Î³Î½Ï‰ÏÎ¯Î¶Î¿Ï…Î¼Îµ Î±Ï‚ Ï„Ï‰Î½, Î¼Î·Ï‡Î±Î½Î®Ï‚ ÎµÏ€Î¹Î´Î¹ÏŒÏÎ¸Ï‰ÏƒÎ·Ï‚ ÎµÏ€Î¹Î´Î¹Î¿ÏÎ¸ÏŽÏƒÎµÎ¹Ï‚ ÏŽÏ‚ Î¼Î¹Î±. ÎšÎ»Ï€ Î±Ï‚'
    ],
    unicode: 'è€ æ±‰è¯ä¸å˜åœ¨ æ¸¯æ¾³å’Œæµ·å¤–çš„åŽäººåœˆä¸ è´µå·ž æˆ‘åŽ»äº†ä¹¦åº— çŽ°åœ¨å°šæœ‰äº‰',
    b: 'b',
    c: fn1
  };

  var diff1 = {
    a: [
      'string', null, 0, '1', 1, {
        prop: null,
        foo: [1, 2, null, {}, [], [1, 2, 3, 4]], // different: 4 was add to the array
        bar: undefined
      }, 3, 'Hey!', 'ÎšÎ¬Î½Îµ Ï€Î¬Î½Ï„Î± Î³Î½Ï‰ÏÎ¯Î¶Î¿Ï…Î¼Îµ Î±Ï‚ Ï„Ï‰Î½, Î¼Î·Ï‡Î±Î½Î®Ï‚ ÎµÏ€Î¹Î´Î¹ÏŒÏÎ¸Ï‰ÏƒÎ·Ï‚ ÎµÏ€Î¹Î´Î¹Î¿ÏÎ¸ÏŽÏƒÎµÎ¹Ï‚ ÏŽÏ‚ Î¼Î¹Î±. ÎšÎ»Ï€ Î±Ï‚'
    ],
    unicode: 'è€ æ±‰è¯ä¸å˜åœ¨ æ¸¯æ¾³å’Œæµ·å¤–çš„åŽäººåœˆä¸ è´µå·ž æˆ‘åŽ»äº†ä¹¦åº— çŽ°åœ¨å°šæœ‰äº‰',
    b: 'b',
    c: fn1
  };

  var diff2 = {
    a: [
      'string', null, 0, '1', 1, {
        prop: null,
        foo: [1, 2, null, {}, [], [1, 2, 3]],
        newprop: undefined, // different: newprop was added
        bar: undefined
      }, 3, 'Hey!', 'ÎšÎ¬Î½Îµ Ï€Î¬Î½Ï„Î± Î³Î½Ï‰ÏÎ¯Î¶Î¿Ï…Î¼Îµ Î±Ï‚ Ï„Ï‰Î½, Î¼Î·Ï‡Î±Î½Î®Ï‚ ÎµÏ€Î¹Î´Î¹ÏŒÏÎ¸Ï‰ÏƒÎ·Ï‚ ÎµÏ€Î¹Î´Î¹Î¿ÏÎ¸ÏŽÏƒÎµÎ¹Ï‚ ÏŽÏ‚ Î¼Î¹Î±. ÎšÎ»Ï€ Î±Ï‚'
    ],
    unicode: 'è€ æ±‰è¯ä¸å˜åœ¨ æ¸¯æ¾³å’Œæµ·å¤–çš„åŽäººåœˆä¸ è´µå·ž æˆ‘åŽ»äº†ä¹¦åº— çŽ°åœ¨å°šæœ‰äº‰',
    b: 'b',
    c: fn1
  };

  var diff3 = {
    a: [
      'string', null, 0, '1', 1, {
        prop: null,
        foo: [1, 2, null, {}, [], [1, 2, 3]],
        bar: undefined
      }, 3, 'Hey!', 'ÎšÎ¬Î½Îµ Ï€Î¬Î½Ï„Î± Î³Î½Ï‰ÏÎ¯Î¶Î¿Ï…Î¼Îµ Î±Ï‚ Ï„Ï‰Î½, Î¼Î·Ï‡Î±Î½Î®Ï‚ ÎµÏ€Î¹Î´Î¹ÏŒÏÎ¸Ï‰ÏƒÎ·Ï‚ ÎµÏ€Î¹Î´Î¹Î¿ÏÎ¸ÏŽÏƒÎµÎ¹Ï‚ ÏŽÏ‚ Î¼Î¹Î±. ÎšÎ»Ï€ Î±' // different: missing last char
    ],
    unicode: 'è€ æ±‰è¯ä¸å˜åœ¨ æ¸¯æ¾³å’Œæµ·å¤–çš„åŽäººåœˆä¸ è´µå·ž æˆ‘åŽ»äº†ä¹¦åº— çŽ°åœ¨å°šæœ‰äº‰',
    b: 'b',
    c: fn1
  };

  var diff4 = {
    a: [
      'string', null, 0, '1', 1, {
        prop: null,
        foo: [1, 2, undefined, {}, [], [1, 2, 3]], // different: undefined instead of null
        bar: undefined
      }, 3, 'Hey!', 'ÎšÎ¬Î½Îµ Ï€Î¬Î½Ï„Î± Î³Î½Ï‰ÏÎ¯Î¶Î¿Ï…Î¼Îµ Î±Ï‚ Ï„Ï‰Î½, Î¼Î·Ï‡Î±Î½Î®Ï‚ ÎµÏ€Î¹Î´Î¹ÏŒÏÎ¸Ï‰ÏƒÎ·Ï‚ ÎµÏ€Î¹Î´Î¹Î¿ÏÎ¸ÏŽÏƒÎµÎ¹Ï‚ ÏŽÏ‚ Î¼Î¹Î±. ÎšÎ»Ï€ Î±Ï‚'
    ],
    unicode: 'è€ æ±‰è¯ä¸å˜åœ¨ æ¸¯æ¾³å’Œæµ·å¤–çš„åŽäººåœˆä¸ è´µå·ž æˆ‘åŽ»äº†ä¹¦åº— çŽ°åœ¨å°šæœ‰äº‰',
    b: 'b',
    c: fn1
  };

  var diff5 = {
    a: [
      'string', null, 0, '1', 1, {
        prop: null,
        foo: [1, 2, null, {}, [], [1, 2, 3]],
        bat: undefined // different: property name not "bar"
      }, 3, 'Hey!', 'ÎšÎ¬Î½Îµ Ï€Î¬Î½Ï„Î± Î³Î½Ï‰ÏÎ¯Î¶Î¿Ï…Î¼Îµ Î±Ï‚ Ï„Ï‰Î½, Î¼Î·Ï‡Î±Î½Î®Ï‚ ÎµÏ€Î¹Î´Î¹ÏŒÏÎ¸Ï‰ÏƒÎ·Ï‚ ÎµÏ€Î¹Î´Î¹Î¿ÏÎ¸ÏŽÏƒÎµÎ¹Ï‚ ÏŽÏ‚ Î¼Î¹Î±. ÎšÎ»Ï€ Î±Ï‚'
    ],
    unicode: 'è€ æ±‰è¯ä¸å˜åœ¨ æ¸¯æ¾³å’Œæµ·å¤–çš„åŽäººåœˆä¸ è´µå·ž æˆ‘åŽ»äº†ä¹¦åº— çŽ°åœ¨å°šæœ‰äº‰',
    b: 'b',
    c: fn1
  };

  var diff6 = {
    a: [
      'string', null, 0, '1', 1, {
        prop: null,
        foo: [1, 2, null, {}, [], [1, 2, 3]],
        bar: undefined
      }, 3, 'Hey!', 'ÎšÎ¬Î½Îµ Ï€Î¬Î½Ï„Î± Î³Î½Ï‰ÏÎ¯Î¶Î¿Ï…Î¼Îµ Î±Ï‚ Ï„Ï‰Î½, Î¼Î·Ï‡Î±Î½Î®Ï‚ ÎµÏ€Î¹Î´Î¹ÏŒÏÎ¸Ï‰ÏƒÎ·Ï‚ ÎµÏ€Î¹Î´Î¹Î¿ÏÎ¸ÏŽÏƒÎµÎ¹Ï‚ ÏŽÏ‚ Î¼Î¹Î±. ÎšÎ»Ï€ Î±Ï‚'
    ],
    unicode: 'è€ æ±‰è¯ä¸å˜åœ¨ æ¸¯æ¾³å’Œæµ·å¤–çš„åŽäººåœˆä¸ è´µå·ž æˆ‘åŽ»äº†ä¹¦åº— çŽ°åœ¨å°šæœ‰äº‰',
    b: 'b',
    c: fn2 // different: fn2 instead of fn1
  };

  assert.true(QUnit.equiv(same1, same2));
  assert.true(QUnit.equiv(same2, same1));
  assert.false(QUnit.equiv(same2, diff1));
  assert.false(QUnit.equiv(diff1, same2));

  assert.false(QUnit.equiv(same1, diff1));
  assert.false(QUnit.equiv(same1, diff2));
  assert.false(QUnit.equiv(same1, diff3));
  assert.false(QUnit.equiv(same1, diff3));
  assert.false(QUnit.equiv(same1, diff4));
  assert.false(QUnit.equiv(same1, diff5));
  assert.false(QUnit.equiv(same1, diff6));
  assert.false(QUnit.equiv(diff5, diff1));
});

QUnit.test('Complex Arrays', function (assert) {
  function fn () {}

  assert.true(
    QUnit.equiv(
      [1, 2, 3, true, {}, null, [
        {
          a: ['', '1', 0]
        },
        5, 6, 7
      ], 'foo'],
      [1, 2, 3, true, {}, null, [
        {
          a: ['', '1', 0]
        },
        5, 6, 7
      ], 'foo']
    )
  );

  assert.false(QUnit.equiv(
    [1, 2, 3, true, {}, null, [
      {
        a: ['', '1', 0]
      },
      5, 6, 7
    ], 'foo'],
    [1, 2, 3, true, {}, null, [
      {
        b: ['', '1', 0] // not same property name
      },
      5, 6, 7
    ], 'foo']
  ));

  var a = [{
    b: fn,
    c: false,
    do: 'reserved word',
    for: {
      ar: [3, 5, 9, 'hey!', [], {
        ar: [1, [
          3, 4, 6, 9, null, [], []
        ]],
        e: fn,
        f: undefined
      }]
    },
    e: 0.43445
  }, 5, 'string', 0, fn, false, null, undefined, 0, [
    4, 5, 6, 7, 8, 9, 11, 22, 33, 44, 55, '66', null, [], [[[[[3]]]], '3'], {}, 1 / 0
  ], [], [[[], 'foo', null, {
    n: 1 / 0,
    z: {
      a: [3, 4, 5, 6, 'yep!', undefined, undefined],
      b: {}
    }
  }, {}]]];

  assert.true(QUnit.equiv(a,
    [{
      b: fn,
      c: false,
      do: 'reserved word',
      for: {
        ar: [3, 5, 9, 'hey!', [], {
          ar: [1, [
            3, 4, 6, 9, null, [], []
          ]],
          e: fn,
          f: undefined
        }]
      },
      e: 0.43445
    }, 5, 'string', 0, fn, false, null, undefined, 0, [
      4, 5, 6, 7, 8, 9, 11, 22, 33, 44, 55, '66', null, [], [[[[[3]]]], '3'], {}, 1 / 0
    ], [], [[[], 'foo', null, {
      n: 1 / 0,
      z: {
        a: [3, 4, 5, 6, 'yep!', undefined, undefined],
        b: {}
      }
    }, {}]]]));

  assert.false(QUnit.equiv(a,
    [{
      b: fn,
      c: false,
      do: 'reserved word',
      for: {
        ar: [3, 5, 9, 'hey!', [], {
          ar: [1, [
            3, 4, 6, 9, null, [], []
          ]],
          e: fn,
          f: undefined
        }]
      },
      e: 0.43445
    }, 5, 'string', 0, fn, false, null, undefined, 0, [
      4, 5, 6, 7, 8, 9, 11, 22, 33, 44, 55, '66', null, [], [[[[[2]]]], '3'], {}, 1 / 0
      // different: [[[[[2]]]]] instead of [[[[[3]]]]]
    ], [], [[[], 'foo', null, {
      n: 1 / 0,
      z: {
        a: [3, 4, 5, 6, 'yep!', undefined, undefined],
        b: {}
      }
    }, {}]]]));

  assert.false(QUnit.equiv(a,
    [{
      b: fn,
      c: false,
      do: 'reserved word',
      for: {
        ar: [3, 5, 9, 'hey!', [], {
          ar: [1, [
            3, 4, 6, 9, null, [], []
          ]],
          e: fn,
          f: undefined
        }]
      },
      e: 0.43445
    }, 5, 'string', 0, fn, false, null, undefined, 0, [
      4, 5, 6, 7, 8, 9, 11, 22, 33, 44, 55, '66', null, [], [[[[[3]]]], '3'], {}, 1 / 0
    ], [], [[[], 'foo', null, {
      n: -1 / 0, // different, -Infinity instead of Infinity
      z: {
        a: [3, 4, 5, 6, 'yep!', undefined, undefined],
        b: {}
      }
    }, {}]]]));

  assert.false(QUnit.equiv(a,
    [{
      b: fn,
      c: false,
      do: 'reserved word',
      for: {
        ar: [3, 5, 9, 'hey!', [], {
          ar: [1, [
            3, 4, 6, 9, null, [], []
          ]],
          e: fn,
          f: undefined
        }]
      },
      e: 0.43445
    }, 5, 'string', 0, fn, false, null, undefined, 0, [
      4, 5, 6, 7, 8, 9, 11, 22, 33, 44, 55, '66', null, [], [[[[[3]]]], '3'], {}, 1 / 0
    ], [], [[[], 'foo', { // different: null is missing
      n: 1 / 0,
      z: {
        a: [3, 4, 5, 6, 'yep!', undefined, undefined],
        b: {}
      }
    }, {}]]]));

  assert.false(QUnit.equiv(a,
    [{
      b: fn,
      c: false,
      do: 'reserved word',
      for: {
        ar: [3, 5, 9, 'hey!', [], {
          ar: [1, [
            3, 4, 6, 9, null, [], []
          ]],
          e: fn
          // different: missing property f: undefined
        }]
      },
      e: 0.43445
    }, 5, 'string', 0, fn, false, null, undefined, 0, [
      4, 5, 6, 7, 8, 9, 11, 22, 33, 44, 55, '66', null, [], [[[[[3]]]], '3'], {}, 1 / 0
    ], [], [[[], 'foo', null, {
      n: 1 / 0,
      z: {
        a: [3, 4, 5, 6, 'yep!', undefined, undefined],
        b: {}
      }
    }, {}]]]));
});

QUnit.test('Prototypal inheritance', function (assert) {
  function Gizmo (id) {
    this.id = id;
  }

  function Hoozit (id) {
    this.id = id;
  }
  Hoozit.prototype = new Gizmo();

  var gizmo = new Gizmo('ok');
  var hoozit = new Hoozit('ok');

  // Try this test many times after test on instances that hold function
  // to make sure that our code does not mess with last object constructor memoization.
  assert.false(QUnit.equiv(function () {}, function () {}));

  // Hoozit inherit from Gizmo
  // hoozit instanceof Hoozit; // true
  // hoozit instanceof Gizmo; // true
  assert.true(QUnit.equiv(hoozit, gizmo));

  Gizmo.prototype.bar = true; // not a function just in case we skip them

  // Hoozit inherit from Gizmo
  // They are equivalent
  assert.true(QUnit.equiv(hoozit, gizmo));

  // Make sure this is still true !important
  // The reason for this is that I forgot to reset the last
  // caller to where it were called from.
  assert.false(QUnit.equiv(function () {}, function () {}));

  // Make sure this is still true !important
  assert.true(QUnit.equiv(hoozit, gizmo));

  Hoozit.prototype.foo = true; // not a function just in case we skip them

  // Gizmo does not inherit from Hoozit
  // gizmo instanceof Gizmo; // true
  // gizmo instanceof Hoozit; // false
  // They are not equivalent
  assert.false(QUnit.equiv(hoozit, gizmo));

  // Make sure this is still true !important
  assert.false(QUnit.equiv(function () {}, function () {}));
});

QUnit.test('Prototypal inheritance imposter', function (assert) {
  // Bar is a subclass of Foo that very loosely tries to hide itself
  // as intermediary prototype by not adding or overriding any methods
  // and not adding or overriding any instance properties, except to
  // assign obj.constructor as Foo.
  //
  // This is a regression test for https://github.com/qunitjs/qunit/issues/1706.
  //
  // We may change this behaviour in a future major version, but for now
  // ensure the behaviour does not change unintentionally.
  //
  // This difference has very low impact, given that any added methods
  // or properties will result in non-equality regardless of
  // obj.constructor being equal given that equiv() iterates and
  // compares all own and inherited properties in a single pass.
  // The only observable difference would be `instanceof` (in one
  // direction) and possibly presence of non-enumerable properties.
  function Foo (id) {
    this.id = id;

    // Make subclass Bar pretend to be Foo in terms of obj.constructor,
    // thus very loosely hiding that it is an intermediary prototype.
    this.constructor = Foo;
  }
  Foo.prototype.constructor = Foo;

  function Bar (id) {
    Foo.call(this, id);
  }
  Bar.prototype = Object.create(Foo.prototype);
  Bar.prototype.constructor = Bar;

  assert.deepEqual(new Foo(4), new Bar(4));
});

QUnit.test('Instances', function (assert) {
  var a1, a2, b1, b2, c1, c2, c3, car, carSame, carDiff, human;

  function A () {}
  a1 = new A();
  a2 = new A();

  function B () {
    this.fn = function () {};
  }
  b1 = new B();
  b2 = new B();

  function C (fn) {
    this.fn = fn;
  }

  c1 = new C(function () { return true; });
  c2 = new C(function () { return false; });
  c3 = new C(function () { return true; });

  assert.true(QUnit.equiv(a1, a2), 'Same property, same constructor');

  // b1.fn and b2.fn are functions but they are different references
  // But we decided to skip function for instances.
  assert.true(QUnit.equiv(b1, b2), 'Same property, same constructor');

  assert.false(QUnit.equiv(c1, c2), 'Same property with different reference and different function');
  assert.true(QUnit.equiv(c1, c3), 'Same property with different reference but same function');

  // failed
  assert.false(QUnit.equiv(a1, b1), 'Same properties but different constructor');

  function Car (year) {
    var privateVar = 0;
    this.year = year;
    this.isOld = function () {
      return privateVar > 10;
    };
  }

  function Human (year) {
    var privateVar = 1;
    this.year = year;
    this.isOld = function () {
      return privateVar > 80;
    };
  }

  car = new Car(30);
  carSame = new Car(30);
  carDiff = new Car(10);
  human = new Human(30);

  assert.true(QUnit.equiv(car, car));
  assert.false(QUnit.equiv(car, carDiff));
  assert.true(QUnit.equiv(car, carSame));
  assert.false(QUnit.equiv(car, human));
});

QUnit.test(
  'Complex instance nesting (with function values in literals and/or in nested instances)',
  function (assert) {
    var a1, a2, b1, b2, c1, c2, d1, d2, e1, e2;

    function A (fn) {
      this.a = {};
      this.fn = fn;
      this.b = { a: [] };
      this.o = {};
      this.fn1 = fn;
    }
    function B (fn) {
      this.fn = fn;
      this.fn1 = function () {};
      this.a = new A(function () {});
    }

    function fnOutside () {
    }

    function C (fn) {
      function fnInside () {
      }
      this.x = 10;
      this.fn = fn;
      this.fn1 = function () {};
      this.fn2 = fnInside;
      this.fn3 = {
        a: true,
        b: fnOutside // ok make reference to a function in all instances scope
      };
      this.o1 = {};

      // This function will be ignored.
      // Even if it is not visible for all instances (e.g. locked in a closures),
      // it is from a  property that makes part of an instance (e.g. from the C constructor)
      this.b1 = new B(function () {});
      this.b2 = new B({
        x: {
          b2: new B(function () {})
        }
      });
    }

    function D (fn) {
      function fnInside () {
      }
      this.x = 10;
      this.fn = fn;
      this.fn1 = function () {};
      this.fn2 = fnInside;
      this.fn3 = {
        a: true,
        b: fnOutside, // ok make reference to a function in all instances scope

        // This function won't be ignored.
        // It isn't visible for all C instances
        // and it is not in a property of an instance.
        // (in an Object instances e.g. the object literal)
        c: fnInside
      };
      this.o1 = {};

      // This function will be ignored.
      // Even if it is not visible for all instances (e.g. locked in a closures),
      // it is from a  property that makes part of an instance (e.g. from the C constructor)
      this.b1 = new B(function () {});
      this.b2 = new B({
        x: {
          b2: new B(function () {})
        }
      });
    }

    function E (fn) {
      function fnInside () {
      }
      this.x = 10;
      this.fn = fn;
      this.fn1 = function () {};
      this.fn2 = fnInside;
      this.fn3 = {
        a: true,
        b: fnOutside // ok make reference to a function in all instances scope
      };
      this.o1 = {};

      // This function will be ignored.
      // Even if it is not visible for all instances (e.g. locked in a closures),
      // it is from a  property that makes part of an instance (e.g. from the C constructor)
      this.b1 = new B(function () {});
      this.b2 = new B({
        x: {
          b1: new B({ a: function () {} }),
          b2: new B(function () {})
        }
      });
    }

    a1 = new A(function () {});
    a2 = new A(function () {});
    assert.true(QUnit.equiv(a1, a2));

    assert.true(QUnit.equiv(a1, a2), 'different instances');

    b1 = new B(function () {});
    b2 = new B(function () {});
    assert.true(QUnit.equiv(b1, b2));

    c1 = new C(function () {});
    c2 = new C(function () {});
    assert.true(QUnit.equiv(c1, c2));

    d1 = new D(function () {});
    d2 = new D(function () {});
    assert.false(QUnit.equiv(d1, d2));

    e1 = new E(function () {});
    e2 = new E(function () {});
    assert.false(QUnit.equiv(e1, e2));
  }
);

QUnit.test('Object with circular references', function (assert) {
  var circularA = {
    abc: null
  };
  var circularB = {
    abc: null
  };
  circularA.abc = circularA;
  circularB.abc = circularB;
  assert.true(QUnit.equiv(circularA, circularB),
    'Should not repeat test on object (ambiguous test)'
  );

  circularA.def = 1;
  circularB.def = 1;
  assert.true(QUnit.equiv(circularA, circularB),
    'Should not repeat test on object (ambiguous test)'
  );

  circularA.def = 1;
  circularB.def = 0;
  assert.false(QUnit.equiv(circularA, circularB),
    'Should not repeat test on object (unambiguous test)'
  );
});

QUnit.test('Array with circular references', function (assert) {
  var circularA = [];
  var circularB = [];
  circularA.push(circularA);
  circularB.push(circularB);
  assert.true(QUnit.equiv(circularA, circularB),
    'Should not repeat test on array (ambiguous test)'
  );

  circularA.push('abc');
  circularB.push('abc');
  assert.true(QUnit.equiv(circularA, circularB),
    'Should not repeat test on array (ambiguous test)'
  );

  circularA.push('hello');
  circularB.push('goodbye');
  assert.false(QUnit.equiv(circularA, circularB),
    'Should not repeat test on array (unambiguous test)'
  );
});

QUnit.test('Mixed object/array with references to self wont loop', function (assert) {
  var circularA = [{
    abc: null
  }];
  var circularB = [{
    abc: null
  }];
  circularA[0].abc = circularA;
  circularB[0].abc = circularB;

  circularA.push(circularA);
  circularB.push(circularB);
  assert.true(QUnit.equiv(circularA, circularB),
    'Should not repeat test on object/array (ambiguous test)'
  );

  circularA[0].def = 1;
  circularB[0].def = 1;
  assert.true(QUnit.equiv(circularA, circularB),
    'Should not repeat test on object/array (ambiguous test)'
  );

  circularA[0].def = 1;
  circularB[0].def = 0;
  assert.false(QUnit.equiv(circularA, circularB),
    'Should not repeat test on object/array (unambiguous test)'
  );
});

QUnit.test('Compare self-referent to tree', function (assert) {
  var temp;
  var circularA = [0];
  var treeA = [0, null];
  var circularO = {};
  var treeO = {
    o: null
  };

  circularA[1] = circularA;
  circularO.o = circularO;

  assert.false(QUnit.equiv(circularA, treeA),
    'Array: Should not consider circular equal to tree'
  );
  assert.false(QUnit.equiv(circularO, treeO),
    'Object: Should not consider circular equal to tree'
  );

  temp = [0, circularA];
  assert.true(QUnit.equiv(circularA, temp),
    'Array: Reference is circular for one, but equal on other'
  );
  assert.true(QUnit.equiv(temp, circularA),
    'Array: Reference is circular for one, but equal on other'
  );

  temp = {
    o: circularO
  };
  assert.true(QUnit.equiv(circularO, temp),
    'Object: Reference is circular for one, but equal on other'
  );
  assert.true(QUnit.equiv(temp, circularO),
    'Object: Reference is circular for one, but equal on other'
  );
});

QUnit.test('Compare differently self-referential structures', function (assert) {
  var x = [];
  var y = [];

  x[0] = x;
  y[0] = [y];

  // x is [ x ], y is [ [ y ] ]
  // So both x and y look like [ [ [ [ ... ] ] ] ]
  assert.true(QUnit.equiv(x, y), 'Equivalent arrays');
  y = [];
  y[0] = [y, 1];

  // x looks like [ [ [ [ ...  ] ] ] ]
  // y looks like [ [ [ [ ... , 1 ] ], 1 ] ]
  assert.false(QUnit.equiv(x, y), 'Nonequivalent arrays');
  x = {};
  y = {};
  x.val = x;
  y.val = { val: y };

  // Both x and y look like { val: { val: { ... } } }
  assert.true(QUnit.equiv(x, y), 'Equivalent objects');

  // x looks like { val: { val: { val: { val: { ... } } } } }
  // y looks like { val: { val: { val: { val: { ... }, foo: 1 } }, foo: 1 } }
  y.val = { val: y, foo: 1 };
  assert.false(QUnit.equiv(x, y), 'Nonequivalent objects');
});

QUnit.test('Compare structures with multiple references to the same containers', function (assert) {
  var i;
  var x = {};
  var y = {};
  for (i = 0; i < 20; i++) {
    x = { foo: x, bar: x, baz: x };
    y = { foo: y, bar: y, baz: y };
  }
  assert.true(QUnit.equiv({ big: x, z: [true] }, { big: y, z: [true] }), 'Equivalent structures');
  assert.false(QUnit.equiv({ big: x, z: [true] }, { big: y, z: [false] }), 'Nonequivalent structures');
});

QUnit.test("Test that must be done at the end because they extend some primitive's prototype",
  function (assert) {
    // Try that a function looks like our regular expression.
    // This tests if we check that a and b are really both instance of RegExp
    /* eslint-disable no-extend-native */
    Function.prototype.global = true;
    Function.prototype.multiline = true;
    Function.prototype.ignoreCase = false;
    Function.prototype.source = 'my regex';
    var re = /my regex/gm;
    assert.false(QUnit.equiv(re, function () {}),
      "A function that looks that a regex isn't a regex"
    );

    // This test will ensures it works in both ways,
    // and ALSO especially that we can make differences
    // between RegExp and Function constructor because
    // typeof on a RegExpt instance is "function"
    assert.false(QUnit.equiv(function () {}, re),
      'Same conversely, but ensures that function and regexp are distinct because their constructor are different'
    );
  }
);

QUnit.test('Number objects', function (assert) {
  var SafeNumber = Number;

  assert.true(QUnit.equiv(new SafeNumber(1), new SafeNumber(1)),
    'Number objects with same values are equivalent.'
  );
  assert.true(QUnit.equiv(new SafeNumber(0 / 0), new SafeNumber(0 / 0)),
    'NaN Number objects are equivalent.'
  );
  assert.true(QUnit.equiv(new SafeNumber(1 / 0), new SafeNumber(2 / 0)),
    'Infinite Number objects are equivalent.'
  );

  assert.false(QUnit.equiv(new SafeNumber(1), new SafeNumber(2)),
    'Number objects with different values are not equivalent.'
  );
  assert.false(QUnit.equiv(new SafeNumber(0 / 0), new SafeNumber(1 / 0)),
    'NaN Number objects and infinite Number objects are not equivalent.'
  );
  assert.false(QUnit.equiv(new SafeNumber(1 / 0), new SafeNumber(-1 / 0)),
    'Positive and negative infinite Number objects are not equivalent.'
  );
});

QUnit.test('String objects', function (assert) {
  var SafeString = String;

  assert.true(QUnit.equiv(new SafeString('foo'), new SafeString('foo')),
    'String objects with same values are equivalent.'
  );
  assert.true(QUnit.equiv(new SafeString(''), new SafeString('')),
    'Empty String objects are equivalent.'
  );

  assert.false(QUnit.equiv(new SafeString('foo'), new SafeString('bar')),
    'String objects with different values are not equivalent.'
  );
  assert.false(QUnit.equiv(new SafeString(''), new SafeString('foo')),
    'Empty and nonempty String objects are not equivalent.'
  );
});

QUnit.test('Boolean objects', function (assert) {
  var SafeBoolean = Boolean;

  assert.true(QUnit.equiv(new SafeBoolean(true), new SafeBoolean(true)),
    'True Boolean objects are equivalent.'
  );
  assert.true(QUnit.equiv(new SafeBoolean(false), new SafeBoolean(false)),
    'False Boolean objects are equivalent.'
  );

  assert.false(QUnit.equiv(new SafeBoolean(true), new SafeBoolean(false)),
    'Boolean objects with different values are not equivalent.'
  );
});

QUnit.test('Getter', function (assert) {
  var a = {
    get x () { return 2; }
  };
  var a2 = {
    get x () { return 2; }
  };
  var b = {
    get x () { return 4; }
  };
  assert.false(QUnit.equiv(a, b), 'Getters with different values are not equivalent');
  assert.true(QUnit.equiv(a, a2), 'Same value from different getters are equivalent');

  // Neither the presence of a descriptor nor the descriptor itself is compared
  assert.true(QUnit.equiv(b, { x: 4 }), 'Getter and literal value are equivalent');
});

/* global Set, Map */
/* eslint-disable compat/compat */

var hasES6Set = (function () {
  if (typeof Set !== 'function') {
    return false;
  }

  try {
    // some platforms don't support iterables in Set constructors
    var s = new Set([1, 2, 3]);
    if (s.size !== 3 || !s.has(2)) {
      return false;
    }

    // in IE 11, QUnit.objectType( new Set() ) === "object"
    return (QUnit.objectType(s) === 'set');
  } catch (e) {
    return false;
  }
}());

var hasES6Map = (function () {
  if (typeof Map !== 'function') {
    return false;
  }

  try {
    // some platforms don't support array-like iterables in Map constructors
    var m = new Map([[1, 2]]);
    if (m.size !== 1 || !m.has(1)) {
      return false;
    }

    // in IE 11, QUnit.objectType( new Map() ) === "object"
    return (QUnit.objectType(m) === 'map');
  } catch (e) {
    return false;
  }
}());

QUnit.test.if('Sets', hasES6Set, function (assert) {
  var s1, s2, s3, s4, o1, o2, o3, o4, m1, m2, m3;

  // Empty sets
  s1 = new Set();
  s2 = new Set([]);
  assert.true(QUnit.equiv(s1, s2), 'Empty sets');

  // Simple cases
  s1 = new Set([1]);
  s2 = new Set([1]);
  s3 = new Set([3]);
  assert.true(QUnit.equiv(s1, s2), 'Single element sets [1] vs [1]');
  assert.false(QUnit.equiv(s1, s3), 'Single element sets [1] vs [3]');

  // Tricky values
  s1 = new Set([false, undefined, null, 0, Infinity, NaN, -Infinity]);
  s2 = new Set([undefined, null, false, 0, NaN, Infinity, -Infinity]);
  assert.true(QUnit.equiv(s1, s2), 'Multiple-element sets of tricky values');

  s1 = new Set([1, 3]);
  s2 = new Set([2, 3]);
  assert.false(QUnit.equiv(s1, s2), 'Sets can short-circuit for early failure');

  // Sets containing the same by-ref objects
  o1 = { foo: 0, bar: true };
  o2 = { foo: 0, bar: true };
  o3 = { foo: 1, bar: true };
  o4 = { foo: 1, bar: true };
  s1 = new Set([o1, o3]);
  s2 = new Set([o1, o3]);
  assert.true(QUnit.equiv(s1, s2), 'Sets containing same objects');
  s1 = new Set([o1]);
  s2 = new Set([o2]);
  assert.true(QUnit.equiv(s1, s2), 'Sets containing deeply-equal objects');
  s1 = new Set([o1, o3]);
  s2 = new Set([o4, o2]);
  assert.true(QUnit.equiv(s1, s2), 'Sets containing deeply-equal objects in different insertion order');
  s1 = new Set([o1]);
  s2 = new Set([o3]);
  assert.false(QUnit.equiv(s1, s2), 'Sets containing different objects');

  // Sets containing the same by-ref array
  // Inspired by https://github.com/nodejs/node/issues/53423
  var a1 = ['x'];
  s1 = new Set([a1, ['y']]);
  s2 = new Set([a1, ['y']]);
  assert.true(QUnit.equiv(s1, s2), 'Sets containing the same by-ref array');

  // Sets containing sets
  s1 = new Set([1, 2, 3]);
  s2 = new Set([1, 2, 3]);
  s3 = new Set([s1]);
  s4 = new Set([s2]);
  assert.true(QUnit.equiv(s3, s4), 'Sets containing deeply-equal sets');

  // Sets containing different sets
  s1 = new Set([1, 2, 3]);
  s2 = new Set([1, 2, 3, 4]);
  s3 = new Set([s1]);
  s4 = new Set([s2]);
  assert.false(QUnit.equiv(s3, s4), 'Sets containing different sets');

  // Sets containing maps
  m1 = new Map([[1, 1]]);
  m2 = new Map([[1, 1]]);
  m3 = new Map([[1, 3]]);
  s3 = new Set([m1]);
  s4 = new Set([m2]);
  assert.true(QUnit.equiv(s3, s4), 'Sets containing different but deeply-equal maps');
  s3 = new Set([m1]);
  s4 = new Set([m3]);
  assert.false(QUnit.equiv(s3, s4), 'Sets containing different maps');

  // Sets with different insertion order
  s1 = new Set([1, 2, 3]);
  s2 = new Set([3, 2, 1]);
  assert.true(QUnit.equiv(s1, s2), 'Sets with different insertion orders');
});

QUnit.test.if('Maps', hasES6Map, function (assert) {
  var m1, m2, m3, m4, o1, o2, o3, o4, s1, s2, s3;

  // Empty maps
  m1 = new Map();
  m2 = new Map([]);
  assert.true(QUnit.equiv(m1, m2), 'Empty maps');

  // Simple cases
  m1 = new Map([[1, 1]]);
  m2 = new Map([[1, 1]]);
  m3 = new Map([[1, 3]]);
  assert.true(QUnit.equiv(m1, m2), 'Single element maps [1,1] vs [1,1]');
  assert.false(QUnit.equiv(m1, m3), 'Single element maps [1,1] vs [1,3]');

  // Mismatched sizes
  m1 = new Map([[1, 2]]);
  m2 = new Map([[3, 4], [5, 6]]);
  assert.false(QUnit.equiv(m1, m2), 'Compare maps with mismatch sizes');

  // Tricky values
  m1 = new Map([
    [false, false],
    [null, null],
    [0, 0],
    [undefined, undefined],
    [Infinity, Infinity],
    [NaN, NaN],
    [-Infinity, -Infinity]
  ]);
  m2 = new Map([
    [undefined, undefined],
    [null, null],
    [false, false],
    [0, 0],
    [NaN, NaN],
    [Infinity, Infinity],
    [-Infinity, -Infinity]
  ]);
  assert.true(QUnit.equiv(m1, m2), 'Multiple-element maps of tricky values');

  // Same keys, different values
  m1 = new Map([
    [1, 'one'],
    [2, 'two']
  ]);
  m2 = new Map([
    [1, 1],
    [2, 2]
  ]);
  assert.false(QUnit.equiv(m1, m2), 'Maps with same keys, different values');

  // Maps Containing objects
  o1 = { foo: 0, bar: true };
  o2 = { foo: 0, bar: true };
  o3 = { foo: 1, bar: true };
  o4 = { foo: 1, bar: true };
  m1 = new Map([
    [1, o1],
    [2, o3]
  ]);
  m2 = new Map([
    [1, o1],
    [2, o3]
  ]);
  assert.true(QUnit.equiv(m1, m2), 'Maps containing same objects');
  m1 = new Map([[1, o1]]);
  m2 = new Map([[1, o2]]);
  assert.true(QUnit.equiv(m1, m2), 'Maps containing different but deeply-equal objects');
  m1 = new Map([[1, o1], [2, o3]]);
  m2 = new Map([[2, o4], [1, o2]]);
  assert.true(QUnit.equiv(m1, m2), 'Maps containing different but deeply-equal objects in different insertion order');
  m1 = new Map([[o1, 1]]);
  m2 = new Map([[o2, 1]]);
  assert.true(QUnit.equiv(m1, m2), 'Maps containing different but deeply-equal objects as keys');
  m1 = new Map([[o1, 1], [o3, 2]]);
  m2 = new Map([[o4, 2], [o2, 1]]);
  assert.true(QUnit.equiv(m1, m2), 'Maps containing different but deeply-equal objects as keys in different insertion order');

  // Maps containing different objects
  m1 = new Map([[1, o1]]);
  m2 = new Map([[1, o3]]);
  assert.false(QUnit.equiv(m1, m2), 'Maps containing different objects');

  // Maps containing maps
  m1 = new Map([[1, 1]]);
  m2 = new Map([[1, 1]]);
  m3 = new Map([['myMap', m1]]);
  m4 = new Map([['myMap', m2]]);
  assert.true(QUnit.equiv(m3, m4), 'Maps containing deeply-equal maps');

  // Maps containing different maps
  m1 = new Map([[1, 1]]);
  m2 = new Map([[1, 2]]);
  m3 = new Map([['myMap', m1]]);
  m4 = new Map([['myMap', m2]]);
  assert.false(QUnit.equiv(m3, m4), 'Maps containing different maps');

  // Maps containing sets
  s1 = new Set([1, 2, 3]);
  s2 = new Set([1, 2, 3]);
  s3 = new Set([1, 2, 3, 4]);
  m1 = new Map([[1, s1]]);
  m2 = new Map([[1, s2]]);
  assert.true(QUnit.equiv(m1, m2), 'Maps containing different but deeply-equal sets');

  // Maps containing different sets
  m1 = new Map([[1, s1]]);
  m2 = new Map([[1, s3]]);
  assert.false(QUnit.equiv(m1, m2), 'Maps containing different sets');
});

/* global Symbol */

var hasES6Symbol = (function () {
  return typeof Symbol === 'function';
}());

QUnit.test.if('Symbols', hasES6Symbol, function (assert) {
  var a = Symbol(1);
  var b = Symbol(1);

  assert.true(QUnit.equiv(a, a), 'Same symbol is equivalent');
  assert.false(QUnit.equiv(a, b), 'Not equivalent to another symbol with the same token');
});

/* global BigInt */

QUnit.test.if('BigInt', typeof BigInt === 'function', function (assert) {
  assert.true(QUnit.equiv(BigInt(1), BigInt(1)), 'equal');
  assert.false(QUnit.equiv(BigInt(1), BigInt(2)), 'different');
  assert.false(QUnit.equiv(BigInt(1), 1), 'bigint vs. number');
  assert.false(QUnit.equiv(1, BigInt(1)), 'number vs. bigint');

  assert.true(QUnit.equiv({ id: BigInt(1) }, { id: BigInt(1) }), 'equal in object');
  assert.false(QUnit.equiv({ id: BigInt(1) }, { id: BigInt(2) }), 'different in object');
  assert.true(QUnit.equiv([BigInt(1)], [BigInt(1)]), 'equal in array');
  assert.false(QUnit.equiv([BigInt(1)], [BigInt(2)]), 'different in array');

  assert.notDeepEqual(BigInt(1), BigInt(2), 'notDeepEqual');
  assert.notPropEqual({ id: BigInt(1) }, { id: BigInt(2) }, 'notPropEqual');
  assert.notPropContains({ id: BigInt(1) }, { id: BigInt(2) }, 'notPropContains');
});
