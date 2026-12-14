// MeuAuto 0.8.5: arquivo gerado por scripts/build-enxuto.mjs a partir de js/ e vendor/.
// Inclui Dexie 4 (Apache 2.0) e ícones Lucide (ISC). Licenças completas no README.md.
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../../../tmp/meuauto-ixEGPR/vendor/dexie.module.js
function __extends(d, b) {
  if (typeof b !== "function" && b !== null)
    throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
  extendStatics(d, b);
  function __() {
    this.constructor = d;
  }
  d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
function __spreadArray(to, from, pack) {
  if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
    if (ar || !(i in from)) {
      if (!ar) ar = Array.prototype.slice.call(from, 0, i);
      ar[i] = from[i];
    }
  }
  return to.concat(ar || Array.prototype.slice.call(from));
}
function extend(obj, extension) {
  if (typeof extension !== "object")
    return obj;
  keys(extension).forEach(function(key) {
    obj[key] = extension[key];
  });
  return obj;
}
function hasOwn(obj, prop) {
  return _hasOwn.call(obj, prop);
}
function props(proto, extension) {
  if (typeof extension === "function")
    extension = extension(getProto(proto));
  (typeof Reflect === "undefined" ? keys : Reflect.ownKeys)(extension).forEach(function(key) {
    setProp(proto, key, extension[key]);
  });
}
function setProp(obj, prop, functionOrGetSet, options) {
  defineProperty(obj, prop, extend(functionOrGetSet && hasOwn(functionOrGetSet, "get") && typeof functionOrGetSet.get === "function" ? {
    get: functionOrGetSet.get,
    set: functionOrGetSet.set,
    configurable: true
  } : { value: functionOrGetSet, configurable: true, writable: true }, options));
}
function derive(Child) {
  return {
    from: function(Parent) {
      Child.prototype = Object.create(Parent.prototype);
      setProp(Child.prototype, "constructor", Child);
      return {
        extend: props.bind(null, Child.prototype)
      };
    }
  };
}
function getPropertyDescriptor(obj, prop) {
  var pd = getOwnPropertyDescriptor(obj, prop);
  var proto;
  return pd || (proto = getProto(obj)) && getPropertyDescriptor(proto, prop);
}
function slice(args, start, end) {
  return _slice.call(args, start, end);
}
function override(origFunc, overridedFactory) {
  return overridedFactory(origFunc);
}
function assert(b) {
  if (!b)
    throw new Error("Assertion Failed");
}
function asap$1(fn) {
  if (_global.setImmediate)
    setImmediate(fn);
  else
    setTimeout(fn, 0);
}
function arrayToObject(array, extractor) {
  return array.reduce(function(result, item, i) {
    var nameAndValue = extractor(item, i);
    if (nameAndValue)
      result[nameAndValue[0]] = nameAndValue[1];
    return result;
  }, {});
}
function getByKeyPath(obj, keyPath) {
  if (typeof keyPath === "string" && hasOwn(obj, keyPath))
    return obj[keyPath];
  if (!keyPath)
    return obj;
  if (typeof keyPath !== "string") {
    var rv = [];
    for (var i = 0, l = keyPath.length; i < l; ++i) {
      var val = getByKeyPath(obj, keyPath[i]);
      rv.push(val);
    }
    return rv;
  }
  var period3 = keyPath.indexOf(".");
  if (period3 !== -1) {
    var innerObj = obj[keyPath.substr(0, period3)];
    return innerObj == null ? void 0 : getByKeyPath(innerObj, keyPath.substr(period3 + 1));
  }
  return void 0;
}
function setByKeyPath(obj, keyPath, value) {
  if (!obj || keyPath === void 0)
    return;
  if ("isFrozen" in Object && Object.isFrozen(obj))
    return;
  if (typeof keyPath !== "string" && "length" in keyPath) {
    assert(typeof value !== "string" && "length" in value);
    for (var i = 0, l = keyPath.length; i < l; ++i) {
      setByKeyPath(obj, keyPath[i], value[i]);
    }
  } else {
    var period3 = keyPath.indexOf(".");
    if (period3 !== -1) {
      var currentKeyPath = keyPath.substr(0, period3);
      var remainingKeyPath = keyPath.substr(period3 + 1);
      if (remainingKeyPath === "")
        if (value === void 0) {
          if (isArray(obj) && !isNaN(parseInt(currentKeyPath)))
            obj.splice(currentKeyPath, 1);
          else
            delete obj[currentKeyPath];
        } else
          obj[currentKeyPath] = value;
      else {
        var innerObj = obj[currentKeyPath];
        if (!innerObj || !hasOwn(obj, currentKeyPath)) {
          if (value === void 0)
            return;
          innerObj = obj[currentKeyPath] = {};
        }
        setByKeyPath(innerObj, remainingKeyPath, value);
      }
    } else {
      if (value === void 0) {
        if (isArray(obj) && !isNaN(parseInt(keyPath)))
          obj.splice(keyPath, 1);
        else
          delete obj[keyPath];
      } else
        obj[keyPath] = value;
    }
  }
}
function delByKeyPath(obj, keyPath) {
  if (typeof keyPath === "string")
    setByKeyPath(obj, keyPath, void 0);
  else if ("length" in keyPath)
    [].map.call(keyPath, function(kp) {
      setByKeyPath(obj, kp, void 0);
    });
}
function shallowClone(obj) {
  var rv = {};
  for (var m in obj) {
    if (hasOwn(obj, m))
      rv[m] = obj[m];
  }
  return rv;
}
function flatten(a) {
  return concat.apply([], a);
}
function cloneSimpleObjectTree(o) {
  var rv = {};
  for (var k in o)
    if (hasOwn(o, k)) {
      var v = o[k];
      rv[k] = !v || typeof v !== "object" || intrinsicTypes.has(v.constructor) ? v : cloneSimpleObjectTree(v);
    }
  return rv;
}
function deepClone(any) {
  circularRefs = /* @__PURE__ */ new WeakMap();
  var rv = innerDeepClone(any);
  circularRefs = null;
  return rv;
}
function innerDeepClone(x) {
  if (!x || typeof x !== "object")
    return x;
  var rv = circularRefs.get(x);
  if (rv)
    return rv;
  if (isArray(x)) {
    rv = [];
    circularRefs.set(x, rv);
    for (var i = 0, l = x.length; i < l; ++i) {
      rv.push(innerDeepClone(x[i]));
    }
  } else if (intrinsicTypes.has(x.constructor)) {
    rv = x;
  } else {
    var proto = getProto(x);
    rv = proto === Object.prototype ? {} : Object.create(proto);
    circularRefs.set(x, rv);
    for (var prop in x) {
      if (hasOwn(x, prop)) {
        rv[prop] = innerDeepClone(x[prop]);
      }
    }
  }
  return rv;
}
function toStringTag(o) {
  return toString.call(o).slice(8, -1);
}
function delArrayItem(a, x) {
  var i = a.indexOf(x);
  if (i >= 0)
    a.splice(i, 1);
  return i >= 0;
}
function getArrayOf(arrayLike) {
  var i, a, x, it;
  if (arguments.length === 1) {
    if (isArray(arrayLike))
      return arrayLike.slice();
    if (this === NO_CHAR_ARRAY && typeof arrayLike === "string")
      return [arrayLike];
    if (it = getIteratorOf(arrayLike)) {
      a = [];
      while (x = it.next(), !x.done)
        a.push(x.value);
      return a;
    }
    if (arrayLike == null)
      return [arrayLike];
    i = arrayLike.length;
    if (typeof i === "number") {
      a = new Array(i);
      while (i--)
        a[i] = arrayLike[i];
      return a;
    }
    return [arrayLike];
  }
  i = arguments.length;
  a = new Array(i);
  while (i--)
    a[i] = arguments[i];
  return a;
}
function DexieError(name, msg) {
  this.name = name;
  this.message = msg;
}
function getMultiErrorMessage(msg, failures) {
  return msg + ". Errors: " + Object.keys(failures).map(function(key) {
    return failures[key].toString();
  }).filter(function(v, i, s) {
    return s.indexOf(v) === i;
  }).join("\n");
}
function ModifyError(msg, failures, successCount, failedKeys) {
  this.failures = failures;
  this.failedKeys = failedKeys;
  this.successCount = successCount;
  this.message = getMultiErrorMessage(msg, failures);
}
function BulkError(msg, failures) {
  this.name = "BulkError";
  this.failures = Object.keys(failures).map(function(pos) {
    return failures[pos];
  });
  this.failuresByPos = failures;
  this.message = getMultiErrorMessage(msg, this.failures);
}
function mapError(domError, message) {
  if (!domError || domError instanceof DexieError || domError instanceof TypeError || domError instanceof SyntaxError || !domError.name || !exceptionMap[domError.name])
    return domError;
  var rv = new exceptionMap[domError.name](message || domError.message, domError);
  if ("stack" in domError) {
    setProp(rv, "stack", {
      get: function() {
        return this.inner.stack;
      }
    });
  }
  return rv;
}
function nop() {
}
function mirror(val) {
  return val;
}
function pureFunctionChain(f1, f2) {
  if (f1 == null || f1 === mirror)
    return f2;
  return function(val) {
    return f2(f1(val));
  };
}
function callBoth(on1, on2) {
  return function() {
    on1.apply(this, arguments);
    on2.apply(this, arguments);
  };
}
function hookCreatingChain(f1, f2) {
  if (f1 === nop)
    return f2;
  return function() {
    var res = f1.apply(this, arguments);
    if (res !== void 0)
      arguments[0] = res;
    var onsuccess = this.onsuccess, onerror = this.onerror;
    this.onsuccess = null;
    this.onerror = null;
    var res2 = f2.apply(this, arguments);
    if (onsuccess)
      this.onsuccess = this.onsuccess ? callBoth(onsuccess, this.onsuccess) : onsuccess;
    if (onerror)
      this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
    return res2 !== void 0 ? res2 : res;
  };
}
function hookDeletingChain(f1, f2) {
  if (f1 === nop)
    return f2;
  return function() {
    f1.apply(this, arguments);
    var onsuccess = this.onsuccess, onerror = this.onerror;
    this.onsuccess = this.onerror = null;
    f2.apply(this, arguments);
    if (onsuccess)
      this.onsuccess = this.onsuccess ? callBoth(onsuccess, this.onsuccess) : onsuccess;
    if (onerror)
      this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
  };
}
function hookUpdatingChain(f1, f2) {
  if (f1 === nop)
    return f2;
  return function() {
    var res = f1.apply(this, arguments);
    var modifications = arguments[0];
    extend(modifications, res);
    var onsuccess = this.onsuccess, onerror = this.onerror;
    this.onsuccess = null;
    this.onerror = null;
    var res2 = f2.apply(this, arguments);
    if (onsuccess)
      this.onsuccess = this.onsuccess ? callBoth(onsuccess, this.onsuccess) : onsuccess;
    if (onerror)
      this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
    return res === void 0 ? res2 === void 0 ? void 0 : res2 : extend(res, res2);
  };
}
function reverseStoppableEventChain(f1, f2) {
  if (f1 === nop)
    return f2;
  return function() {
    if (f2.apply(this, arguments) === false)
      return false;
    return f1.apply(this, arguments);
  };
}
function promisableChain(f1, f2) {
  if (f1 === nop)
    return f2;
  return function() {
    var res = f1.apply(this, arguments);
    if (res && typeof res.then === "function") {
      var thiz = this, i = arguments.length, args = new Array(i);
      while (i--)
        args[i] = arguments[i];
      return res.then(function() {
        return f2.apply(thiz, args);
      });
    }
    return f2.apply(this, arguments);
  };
}
function setDebug(value, filter2) {
  debug = value;
}
function schedulePhysicalTick() {
  queueMicrotask(physicalTick);
}
function DexiePromise(fn) {
  if (typeof this !== "object")
    throw new TypeError("Promises must be constructed via new");
  this._listeners = [];
  this._lib = false;
  var psd = this._PSD = PSD;
  if (typeof fn !== "function") {
    if (fn !== INTERNAL)
      throw new TypeError("Not a function");
    this._state = arguments[1];
    this._value = arguments[2];
    if (this._state === false)
      handleRejection(this, this._value);
    return;
  }
  this._state = null;
  this._value = null;
  ++psd.ref;
  executePromiseTask(this, fn);
}
function Listener(onFulfilled, onRejected, resolve, reject, zone) {
  this.onFulfilled = typeof onFulfilled === "function" ? onFulfilled : null;
  this.onRejected = typeof onRejected === "function" ? onRejected : null;
  this.resolve = resolve;
  this.reject = reject;
  this.psd = zone;
}
function executePromiseTask(promise, fn) {
  try {
    fn(function(value) {
      if (promise._state !== null)
        return;
      if (value === promise)
        throw new TypeError("A promise cannot be resolved with itself.");
      var shouldExecuteTick = promise._lib && beginMicroTickScope();
      if (value && typeof value.then === "function") {
        executePromiseTask(promise, function(resolve, reject) {
          value instanceof DexiePromise ? value._then(resolve, reject) : value.then(resolve, reject);
        });
      } else {
        promise._state = true;
        promise._value = value;
        propagateAllListeners(promise);
      }
      if (shouldExecuteTick)
        endMicroTickScope();
    }, handleRejection.bind(null, promise));
  } catch (ex) {
    handleRejection(promise, ex);
  }
}
function handleRejection(promise, reason) {
  rejectingErrors.push(reason);
  if (promise._state !== null)
    return;
  var shouldExecuteTick = promise._lib && beginMicroTickScope();
  reason = rejectionMapper(reason);
  promise._state = false;
  promise._value = reason;
  addPossiblyUnhandledError(promise);
  propagateAllListeners(promise);
  if (shouldExecuteTick)
    endMicroTickScope();
}
function propagateAllListeners(promise) {
  var listeners2 = promise._listeners;
  promise._listeners = [];
  for (var i = 0, len = listeners2.length; i < len; ++i) {
    propagateToListener(promise, listeners2[i]);
  }
  var psd = promise._PSD;
  --psd.ref || psd.finalize();
  if (numScheduledCalls === 0) {
    ++numScheduledCalls;
    asap(function() {
      if (--numScheduledCalls === 0)
        finalizePhysicalTick();
    }, []);
  }
}
function propagateToListener(promise, listener) {
  if (promise._state === null) {
    promise._listeners.push(listener);
    return;
  }
  var cb = promise._state ? listener.onFulfilled : listener.onRejected;
  if (cb === null) {
    return (promise._state ? listener.resolve : listener.reject)(promise._value);
  }
  ++listener.psd.ref;
  ++numScheduledCalls;
  asap(callListener, [cb, promise, listener]);
}
function callListener(cb, promise, listener) {
  try {
    var ret, value = promise._value;
    if (!promise._state && rejectingErrors.length)
      rejectingErrors = [];
    ret = debug && promise._consoleTask ? promise._consoleTask.run(function() {
      return cb(value);
    }) : cb(value);
    if (!promise._state && rejectingErrors.indexOf(value) === -1) {
      markErrorAsHandled(promise);
    }
    listener.resolve(ret);
  } catch (e) {
    listener.reject(e);
  } finally {
    if (--numScheduledCalls === 0)
      finalizePhysicalTick();
    --listener.psd.ref || listener.psd.finalize();
  }
}
function physicalTick() {
  usePSD(globalPSD, function() {
    beginMicroTickScope() && endMicroTickScope();
  });
}
function beginMicroTickScope() {
  var wasRootExec = isOutsideMicroTick;
  isOutsideMicroTick = false;
  needsNewPhysicalTick = false;
  return wasRootExec;
}
function endMicroTickScope() {
  var callbacks, i, l;
  do {
    while (microtickQueue.length > 0) {
      callbacks = microtickQueue;
      microtickQueue = [];
      l = callbacks.length;
      for (i = 0; i < l; ++i) {
        var item = callbacks[i];
        item[0].apply(null, item[1]);
      }
    }
  } while (microtickQueue.length > 0);
  isOutsideMicroTick = true;
  needsNewPhysicalTick = true;
}
function finalizePhysicalTick() {
  var unhandledErrs = unhandledErrors;
  unhandledErrors = [];
  unhandledErrs.forEach(function(p) {
    p._PSD.onunhandled.call(null, p._value, p);
  });
  var finalizers = tickFinalizers.slice(0);
  var i = finalizers.length;
  while (i)
    finalizers[--i]();
}
function run_at_end_of_this_or_next_physical_tick(fn) {
  function finalizer() {
    fn();
    tickFinalizers.splice(tickFinalizers.indexOf(finalizer), 1);
  }
  tickFinalizers.push(finalizer);
  ++numScheduledCalls;
  asap(function() {
    if (--numScheduledCalls === 0)
      finalizePhysicalTick();
  }, []);
}
function addPossiblyUnhandledError(promise) {
  if (!unhandledErrors.some(function(p) {
    return p._value === promise._value;
  }))
    unhandledErrors.push(promise);
}
function markErrorAsHandled(promise) {
  var i = unhandledErrors.length;
  while (i)
    if (unhandledErrors[--i]._value === promise._value) {
      unhandledErrors.splice(i, 1);
      return;
    }
}
function PromiseReject(reason) {
  return new DexiePromise(INTERNAL, false, reason);
}
function wrap(fn, errorCatcher) {
  var psd = PSD;
  return function() {
    var wasRootExec = beginMicroTickScope(), outerScope = PSD;
    try {
      switchToZone(psd, true);
      return fn.apply(this, arguments);
    } catch (e) {
      errorCatcher && errorCatcher(e);
    } finally {
      switchToZone(outerScope, false);
      if (wasRootExec)
        endMicroTickScope();
    }
  };
}
function newScope(fn, props2, a1, a2) {
  var parent = PSD, psd = Object.create(parent);
  psd.parent = parent;
  psd.ref = 0;
  psd.global = false;
  psd.id = ++zone_id_counter;
  globalPSD.env;
  psd.env = patchGlobalPromise ? {
    Promise: DexiePromise,
    PromiseProp: {
      value: DexiePromise,
      configurable: true,
      writable: true
    },
    all: DexiePromise.all,
    race: DexiePromise.race,
    allSettled: DexiePromise.allSettled,
    any: DexiePromise.any,
    resolve: DexiePromise.resolve,
    reject: DexiePromise.reject
  } : {};
  if (props2)
    extend(psd, props2);
  ++parent.ref;
  psd.finalize = function() {
    --this.parent.ref || this.parent.finalize();
  };
  var rv = usePSD(psd, fn, a1, a2);
  if (psd.ref === 0)
    psd.finalize();
  return rv;
}
function incrementExpectedAwaits() {
  if (!task.id)
    task.id = ++taskCounter;
  ++task.awaits;
  task.echoes += ZONE_ECHO_LIMIT;
  return task.id;
}
function decrementExpectedAwaits() {
  if (!task.awaits)
    return false;
  if (--task.awaits === 0)
    task.id = 0;
  task.echoes = task.awaits * ZONE_ECHO_LIMIT;
  return true;
}
function onPossibleParallellAsync(possiblePromise) {
  if (task.echoes && possiblePromise && possiblePromise.constructor === NativePromise) {
    incrementExpectedAwaits();
    return possiblePromise.then(function(x) {
      decrementExpectedAwaits();
      return x;
    }, function(e) {
      decrementExpectedAwaits();
      return rejection(e);
    });
  }
  return possiblePromise;
}
function zoneEnterEcho(targetZone) {
  ++totalEchoes;
  if (!task.echoes || --task.echoes === 0) {
    task.echoes = task.awaits = task.id = 0;
  }
  zoneStack.push(PSD);
  switchToZone(targetZone, true);
}
function zoneLeaveEcho() {
  var zone = zoneStack[zoneStack.length - 1];
  zoneStack.pop();
  switchToZone(zone, false);
}
function switchToZone(targetZone, bEnteringZone) {
  var currentZone = PSD;
  if (bEnteringZone ? task.echoes && (!zoneEchoes++ || targetZone !== PSD) : zoneEchoes && (!--zoneEchoes || targetZone !== PSD)) {
    queueMicrotask(bEnteringZone ? zoneEnterEcho.bind(null, targetZone) : zoneLeaveEcho);
  }
  if (targetZone === PSD)
    return;
  PSD = targetZone;
  if (currentZone === globalPSD)
    globalPSD.env = snapShot();
  if (patchGlobalPromise) {
    var GlobalPromise = globalPSD.env.Promise;
    var targetEnv = targetZone.env;
    if (currentZone.global || targetZone.global) {
      Object.defineProperty(_global, "Promise", targetEnv.PromiseProp);
      GlobalPromise.all = targetEnv.all;
      GlobalPromise.race = targetEnv.race;
      GlobalPromise.resolve = targetEnv.resolve;
      GlobalPromise.reject = targetEnv.reject;
      if (targetEnv.allSettled)
        GlobalPromise.allSettled = targetEnv.allSettled;
      if (targetEnv.any)
        GlobalPromise.any = targetEnv.any;
    }
  }
}
function snapShot() {
  var GlobalPromise = _global.Promise;
  return patchGlobalPromise ? {
    Promise: GlobalPromise,
    PromiseProp: Object.getOwnPropertyDescriptor(_global, "Promise"),
    all: GlobalPromise.all,
    race: GlobalPromise.race,
    allSettled: GlobalPromise.allSettled,
    any: GlobalPromise.any,
    resolve: GlobalPromise.resolve,
    reject: GlobalPromise.reject
  } : {};
}
function usePSD(psd, fn, a1, a2, a3) {
  var outerScope = PSD;
  try {
    switchToZone(psd, true);
    return fn(a1, a2, a3);
  } finally {
    switchToZone(outerScope, false);
  }
}
function nativeAwaitCompatibleWrap(fn, zone, possibleAwait, cleanup) {
  return typeof fn !== "function" ? fn : function() {
    var outerZone = PSD;
    if (possibleAwait)
      incrementExpectedAwaits();
    switchToZone(zone, true);
    try {
      return fn.apply(this, arguments);
    } finally {
      switchToZone(outerZone, false);
      if (cleanup)
        queueMicrotask(decrementExpectedAwaits);
    }
  };
}
function execInGlobalContext(cb) {
  if (Promise === NativePromise && task.echoes === 0) {
    if (zoneEchoes === 0) {
      cb();
    } else {
      enqueueNativeMicroTask(cb);
    }
  } else {
    setTimeout(cb, 0);
  }
}
function tempTransaction(db2, mode, storeNames, fn) {
  if (!db2.idbdb || !db2._state.openComplete && !PSD.letThrough && !db2._vip) {
    if (db2._state.openComplete) {
      return rejection(new exceptions.DatabaseClosed(db2._state.dbOpenError));
    }
    if (!db2._state.isBeingOpened) {
      if (!db2._state.autoOpen)
        return rejection(new exceptions.DatabaseClosed());
      db2.open().catch(nop);
    }
    return db2._state.dbReadyPromise.then(function() {
      return tempTransaction(db2, mode, storeNames, fn);
    });
  } else {
    var trans = db2._createTransaction(mode, storeNames, db2._dbSchema);
    try {
      trans.create();
      db2._state.PR1398_maxLoop = 3;
    } catch (ex) {
      if (ex.name === errnames.InvalidState && db2.isOpen() && --db2._state.PR1398_maxLoop > 0) {
        console.warn("Dexie: Need to reopen db");
        db2.close({ disableAutoOpen: false });
        return db2.open().then(function() {
          return tempTransaction(db2, mode, storeNames, fn);
        });
      }
      return rejection(ex);
    }
    return trans._promise(mode, function(resolve, reject) {
      return newScope(function() {
        PSD.trans = trans;
        return fn(resolve, reject, trans);
      });
    }).then(function(result) {
      if (mode === "readwrite")
        try {
          trans.idbtrans.commit();
        } catch (_a2) {
        }
      return mode === "readonly" ? result : trans._completion.then(function() {
        return result;
      });
    });
  }
}
function combine(filter1, filter2) {
  return filter1 ? filter2 ? function() {
    return filter1.apply(this, arguments) && filter2.apply(this, arguments);
  } : filter1 : filter2;
}
function workaroundForUndefinedPrimKey(keyPath) {
  return typeof keyPath === "string" && !/\./.test(keyPath) ? function(obj) {
    if (obj[keyPath] === void 0 && keyPath in obj) {
      obj = deepClone(obj);
      delete obj[keyPath];
    }
    return obj;
  } : function(obj) {
    return obj;
  };
}
function Entity() {
  throw exceptions.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.");
}
function cmp(a, b) {
  try {
    var ta = type(a);
    var tb = type(b);
    if (ta !== tb) {
      if (ta === "Array")
        return 1;
      if (tb === "Array")
        return -1;
      if (ta === "binary")
        return 1;
      if (tb === "binary")
        return -1;
      if (ta === "string")
        return 1;
      if (tb === "string")
        return -1;
      if (ta === "Date")
        return 1;
      if (tb !== "Date")
        return NaN;
      return -1;
    }
    switch (ta) {
      case "number":
      case "Date":
      case "string":
        return a > b ? 1 : a < b ? -1 : 0;
      case "binary": {
        return compareUint8Arrays(getUint8Array(a), getUint8Array(b));
      }
      case "Array":
        return compareArrays(a, b);
    }
  } catch (_a2) {
  }
  return NaN;
}
function compareArrays(a, b) {
  var al = a.length;
  var bl = b.length;
  var l = al < bl ? al : bl;
  for (var i = 0; i < l; ++i) {
    var res = cmp(a[i], b[i]);
    if (res !== 0)
      return res;
  }
  return al === bl ? 0 : al < bl ? -1 : 1;
}
function compareUint8Arrays(a, b) {
  var al = a.length;
  var bl = b.length;
  var l = al < bl ? al : bl;
  for (var i = 0; i < l; ++i) {
    if (a[i] !== b[i])
      return a[i] < b[i] ? -1 : 1;
  }
  return al === bl ? 0 : al < bl ? -1 : 1;
}
function type(x) {
  var t = typeof x;
  if (t !== "object")
    return t;
  if (ArrayBuffer.isView(x))
    return "binary";
  var tsTag = toStringTag(x);
  return tsTag === "ArrayBuffer" ? "binary" : tsTag;
}
function getUint8Array(a) {
  if (a instanceof Uint8Array)
    return a;
  if (ArrayBuffer.isView(a))
    return new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
  return new Uint8Array(a);
}
function builtInDeletionTrigger(table, keys2, res) {
  var yProps = table.schema.yProps;
  if (!yProps)
    return res;
  if (keys2 && res.numFailures > 0)
    keys2 = keys2.filter(function(_, i) {
      return !res.failures[i];
    });
  return Promise.all(yProps.map(function(_a2) {
    var updatesTable = _a2.updatesTable;
    return keys2 ? table.db.table(updatesTable).where("k").anyOf(keys2).delete() : table.db.table(updatesTable).clear();
  })).then(function() {
    return res;
  });
}
function applyUpdateSpec(obj, changes) {
  var keyPaths = keys(changes);
  var numKeys = keyPaths.length;
  var anythingModified = false;
  for (var i = 0; i < numKeys; ++i) {
    var keyPath = keyPaths[i];
    var value = changes[keyPath];
    var origValue = getByKeyPath(obj, keyPath);
    if (value instanceof PropModification) {
      setByKeyPath(obj, keyPath, value.execute(origValue));
      anythingModified = true;
    } else if (origValue !== value) {
      setByKeyPath(obj, keyPath, value);
      anythingModified = true;
    }
  }
  return anythingModified;
}
function Events(ctx) {
  var evs = {};
  var rv = function(eventName, subscriber) {
    if (subscriber) {
      var i2 = arguments.length, args = new Array(i2 - 1);
      while (--i2)
        args[i2 - 1] = arguments[i2];
      evs[eventName].subscribe.apply(null, args);
      return ctx;
    } else if (typeof eventName === "string") {
      return evs[eventName];
    }
  };
  rv.addEventType = add;
  for (var i = 1, l = arguments.length; i < l; ++i) {
    add(arguments[i]);
  }
  return rv;
  function add(eventName, chainFunction, defaultFunction) {
    if (typeof eventName === "object")
      return addConfiguredEvents(eventName);
    if (!chainFunction)
      chainFunction = reverseStoppableEventChain;
    if (!defaultFunction)
      defaultFunction = nop;
    var context = {
      subscribers: [],
      fire: defaultFunction,
      subscribe: function(cb) {
        if (context.subscribers.indexOf(cb) === -1) {
          context.subscribers.push(cb);
          context.fire = chainFunction(context.fire, cb);
        }
      },
      unsubscribe: function(cb) {
        context.subscribers = context.subscribers.filter(function(fn) {
          return fn !== cb;
        });
        context.fire = context.subscribers.reduce(chainFunction, defaultFunction);
      }
    };
    evs[eventName] = rv[eventName] = context;
    return context;
  }
  function addConfiguredEvents(cfg) {
    keys(cfg).forEach(function(eventName) {
      var args = cfg[eventName];
      if (isArray(args)) {
        add(eventName, cfg[eventName][0], cfg[eventName][1]);
      } else if (args === "asap") {
        var context = add(eventName, mirror, function fire() {
          var i2 = arguments.length, args2 = new Array(i2);
          while (i2--)
            args2[i2] = arguments[i2];
          context.subscribers.forEach(function(fn) {
            asap$1(function fireEvent() {
              fn.apply(null, args2);
            });
          });
        });
      } else
        throw new exceptions.InvalidArgument("Invalid event config");
    });
  }
}
function makeClassConstructor(prototype, constructor) {
  derive(constructor).from({ prototype });
  return constructor;
}
function createTableConstructor(db2) {
  return makeClassConstructor(Table.prototype, function Table2(name, tableSchema, trans) {
    this.db = db2;
    this._tx = trans;
    this.name = name;
    this.schema = tableSchema;
    this.hook = db2._allTables[name] ? db2._allTables[name].hook : Events(null, {
      creating: [hookCreatingChain, nop],
      reading: [pureFunctionChain, mirror],
      updating: [hookUpdatingChain, nop],
      deleting: [hookDeletingChain, nop]
    });
  });
}
function isPlainKeyRange(ctx, ignoreLimitFilter) {
  return !(ctx.filter || ctx.algorithm || ctx.or) && (ignoreLimitFilter ? ctx.justLimit : !ctx.replayFilter);
}
function addFilter(ctx, fn) {
  ctx.filter = combine(ctx.filter, fn);
}
function addReplayFilter(ctx, factory, isLimitFilter) {
  var curr = ctx.replayFilter;
  ctx.replayFilter = curr ? function() {
    return combine(curr(), factory());
  } : factory;
  ctx.justLimit = isLimitFilter && !curr;
}
function addMatchFilter(ctx, fn) {
  ctx.isMatch = combine(ctx.isMatch, fn);
}
function getIndexOrStore(ctx, coreSchema) {
  if (ctx.isPrimKey)
    return coreSchema.primaryKey;
  var index = coreSchema.getIndexByKeyPath(ctx.index);
  if (!index)
    throw new exceptions.Schema("KeyPath " + ctx.index + " on object store " + coreSchema.name + " is not indexed");
  return index;
}
function openCursor(ctx, coreTable, trans) {
  var index = getIndexOrStore(ctx, coreTable.schema);
  return coreTable.openCursor({
    trans,
    values: !ctx.keysOnly,
    reverse: ctx.dir === "prev",
    unique: !!ctx.unique,
    query: {
      index,
      range: ctx.range
    }
  });
}
function iter(ctx, fn, coreTrans, coreTable) {
  var filter2 = ctx.replayFilter ? combine(ctx.filter, ctx.replayFilter()) : ctx.filter;
  if (!ctx.or) {
    return iterate(openCursor(ctx, coreTable, coreTrans), combine(ctx.algorithm, filter2), fn, !ctx.keysOnly && ctx.valueMapper);
  } else {
    var set_1 = {};
    var union = function(item, cursor, advance) {
      if (!filter2 || filter2(cursor, advance, function(result) {
        return cursor.stop(result);
      }, function(err) {
        return cursor.fail(err);
      })) {
        var primaryKey = cursor.primaryKey;
        var key = "" + primaryKey;
        if (key === "[object ArrayBuffer]")
          key = "" + new Uint8Array(primaryKey);
        if (!hasOwn(set_1, key)) {
          set_1[key] = true;
          fn(item, cursor, advance);
        }
      }
    };
    return Promise.all([
      ctx.or._iterate(union, coreTrans),
      iterate(openCursor(ctx, coreTable, coreTrans), ctx.algorithm, union, !ctx.keysOnly && ctx.valueMapper)
    ]);
  }
}
function iterate(cursorPromise, filter2, fn, valueMapper) {
  var mappedFn = valueMapper ? function(x, c, a) {
    return fn(valueMapper(x), c, a);
  } : fn;
  var wrappedFn = wrap(mappedFn);
  return cursorPromise.then(function(cursor) {
    if (cursor) {
      return cursor.start(function() {
        var c = function() {
          return cursor.continue();
        };
        if (!filter2 || filter2(cursor, function(advancer) {
          return c = advancer;
        }, function(val) {
          cursor.stop(val);
          c = nop;
        }, function(e) {
          cursor.fail(e);
          c = nop;
        }))
          wrappedFn(cursor.value, cursor, function(advancer) {
            return c = advancer;
          });
        c();
      });
    }
  });
}
function createCollectionConstructor(db2) {
  return makeClassConstructor(Collection.prototype, function Collection2(whereClause, keyRangeGenerator) {
    this.db = db2;
    var keyRange = AnyRange, error = null;
    if (keyRangeGenerator)
      try {
        keyRange = keyRangeGenerator();
      } catch (ex) {
        error = ex;
      }
    var whereCtx = whereClause._ctx;
    var table = whereCtx.table;
    var readingHook = table.hook.reading.fire;
    this._ctx = {
      table,
      index: whereCtx.index,
      isPrimKey: !whereCtx.index || table.schema.primKey.keyPath && whereCtx.index === table.schema.primKey.name,
      range: keyRange,
      keysOnly: false,
      dir: "next",
      unique: "",
      algorithm: null,
      filter: null,
      replayFilter: null,
      justLimit: true,
      isMatch: null,
      offset: 0,
      limit: Infinity,
      error,
      or: whereCtx.or,
      valueMapper: readingHook !== mirror ? readingHook : null
    };
  });
}
function simpleCompare(a, b) {
  return a < b ? -1 : a === b ? 0 : 1;
}
function simpleCompareReverse(a, b) {
  return a > b ? -1 : a === b ? 0 : 1;
}
function fail(collectionOrWhereClause, err, T) {
  var collection = collectionOrWhereClause instanceof WhereClause ? new collectionOrWhereClause.Collection(collectionOrWhereClause) : collectionOrWhereClause;
  collection._ctx.error = T ? new T(err) : new TypeError(err);
  return collection;
}
function emptyCollection(whereClause) {
  var collection = new whereClause.Collection(whereClause, function() {
    return rangeEqual("");
  });
  collection._addAlgorithm(function() {
    return false;
  });
  return collection;
}
function upperFactory(dir) {
  return dir === "next" ? function(s) {
    return s.toUpperCase();
  } : function(s) {
    return s.toLowerCase();
  };
}
function lowerFactory(dir) {
  return dir === "next" ? function(s) {
    return s.toLowerCase();
  } : function(s) {
    return s.toUpperCase();
  };
}
function nextCasing(key, lowerKey, upperNeedle, lowerNeedle, cmp2, dir) {
  var length = Math.min(key.length, lowerNeedle.length);
  var llp = -1;
  for (var i = 0; i < length; ++i) {
    var lwrKeyChar = lowerKey[i];
    if (lwrKeyChar !== lowerNeedle[i]) {
      if (cmp2(key[i], upperNeedle[i]) < 0)
        return key.substr(0, i) + upperNeedle[i] + upperNeedle.substr(i + 1);
      if (cmp2(key[i], lowerNeedle[i]) < 0)
        return key.substr(0, i) + lowerNeedle[i] + upperNeedle.substr(i + 1);
      if (llp >= 0)
        return key.substr(0, llp) + lowerKey[llp] + upperNeedle.substr(llp + 1);
      return null;
    }
    if (cmp2(key[i], lwrKeyChar) < 0)
      llp = i;
  }
  if (length < lowerNeedle.length && dir === "next")
    return key + upperNeedle.substr(key.length);
  if (length < key.length && dir === "prev")
    return key.substr(0, upperNeedle.length);
  return llp < 0 ? null : key.substr(0, llp) + lowerNeedle[llp] + upperNeedle.substr(llp + 1);
}
function addIgnoreCaseAlgorithm(whereClause, match, needles, suffix) {
  var upper, lower, compare, upperNeedles, lowerNeedles, direction, nextKeySuffix, needlesLen = needles.length;
  if (!needles.every(function(s) {
    return typeof s === "string";
  })) {
    return fail(whereClause, STRING_EXPECTED);
  }
  function initDirection(dir) {
    upper = upperFactory(dir);
    lower = lowerFactory(dir);
    compare = dir === "next" ? simpleCompare : simpleCompareReverse;
    var needleBounds = needles.map(function(needle) {
      return { lower: lower(needle), upper: upper(needle) };
    }).sort(function(a, b) {
      return compare(a.lower, b.lower);
    });
    upperNeedles = needleBounds.map(function(nb) {
      return nb.upper;
    });
    lowerNeedles = needleBounds.map(function(nb) {
      return nb.lower;
    });
    direction = dir;
    nextKeySuffix = dir === "next" ? "" : suffix;
  }
  initDirection("next");
  var c = new whereClause.Collection(whereClause, function() {
    return createRange(upperNeedles[0], lowerNeedles[needlesLen - 1] + suffix);
  });
  c._ondirectionchange = function(direction2) {
    initDirection(direction2);
  };
  var firstPossibleNeedle = 0;
  c._addAlgorithm(function(cursor, advance, resolve) {
    var key = cursor.key;
    if (typeof key !== "string")
      return false;
    var lowerKey = lower(key);
    if (match(lowerKey, lowerNeedles, firstPossibleNeedle)) {
      return true;
    } else {
      var lowestPossibleCasing = null;
      for (var i = firstPossibleNeedle; i < needlesLen; ++i) {
        var casing = nextCasing(key, lowerKey, upperNeedles[i], lowerNeedles[i], compare, direction);
        if (casing === null && lowestPossibleCasing === null)
          firstPossibleNeedle = i + 1;
        else if (lowestPossibleCasing === null || compare(lowestPossibleCasing, casing) > 0) {
          lowestPossibleCasing = casing;
        }
      }
      if (lowestPossibleCasing !== null) {
        advance(function() {
          cursor.continue(lowestPossibleCasing + nextKeySuffix);
        });
      } else {
        advance(resolve);
      }
      return false;
    }
  });
  return c;
}
function createRange(lower, upper, lowerOpen, upperOpen) {
  return {
    type: 2,
    lower,
    upper,
    lowerOpen,
    upperOpen
  };
}
function rangeEqual(value) {
  return {
    type: 1,
    lower: value,
    upper: value
  };
}
function createWhereClauseConstructor(db2) {
  return makeClassConstructor(WhereClause.prototype, function WhereClause2(table, index, orCollection) {
    this.db = db2;
    this._ctx = {
      table,
      index: index === ":id" ? null : index,
      or: orCollection
    };
    this._cmp = this._ascending = cmp;
    this._descending = function(a, b) {
      return cmp(b, a);
    };
    this._max = function(a, b) {
      return cmp(a, b) > 0 ? a : b;
    };
    this._min = function(a, b) {
      return cmp(a, b) < 0 ? a : b;
    };
    this._IDBKeyRange = db2._deps.IDBKeyRange;
    if (!this._IDBKeyRange)
      throw new exceptions.MissingAPI();
  });
}
function eventRejectHandler(reject) {
  return wrap(function(event) {
    preventDefault(event);
    reject(event.target.error);
    return false;
  });
}
function preventDefault(event) {
  if (event.stopPropagation)
    event.stopPropagation();
  if (event.preventDefault)
    event.preventDefault();
}
function createTransactionConstructor(db2) {
  return makeClassConstructor(Transaction.prototype, function Transaction2(mode, storeNames, dbschema, chromeTransactionDurability, parent) {
    var _this = this;
    if (mode !== "readonly")
      storeNames.forEach(function(storeName) {
        var _a2;
        var yProps = (_a2 = dbschema[storeName]) === null || _a2 === void 0 ? void 0 : _a2.yProps;
        if (yProps)
          storeNames = storeNames.concat(yProps.map(function(p) {
            return p.updatesTable;
          }));
      });
    this.db = db2;
    this.mode = mode;
    this.storeNames = storeNames;
    this.schema = dbschema;
    this.chromeTransactionDurability = chromeTransactionDurability;
    this.idbtrans = null;
    this.on = Events(this, "complete", "error", "abort");
    this.parent = parent || null;
    this.active = true;
    this._reculock = 0;
    this._blockedFuncs = [];
    this._resolve = null;
    this._reject = null;
    this._waitingFor = null;
    this._waitingQueue = null;
    this._spinCount = 0;
    this._completion = new DexiePromise(function(resolve, reject) {
      _this._resolve = resolve;
      _this._reject = reject;
    });
    this._completion.then(function() {
      _this.active = false;
      _this.on.complete.fire();
    }, function(e) {
      var wasActive = _this.active;
      _this.active = false;
      _this.on.error.fire(e);
      _this.parent ? _this.parent._reject(e) : wasActive && _this.idbtrans && _this.idbtrans.abort();
      return rejection(e);
    });
  });
}
function createIndexSpec(name, keyPath, unique, multi, auto, compound, isPrimKey, type2) {
  return {
    name,
    keyPath,
    unique,
    multi,
    auto,
    compound,
    src: (unique && !isPrimKey ? "&" : "") + (multi ? "*" : "") + (auto ? "++" : "") + nameFromKeyPath(keyPath),
    type: type2
  };
}
function nameFromKeyPath(keyPath) {
  return typeof keyPath === "string" ? keyPath : keyPath ? "[" + [].join.call(keyPath, "+") + "]" : "";
}
function createTableSchema(name, primKey, indexes) {
  return {
    name,
    primKey,
    indexes,
    mappedClass: null,
    idxByName: arrayToObject(indexes, function(index) {
      return [index.name, index];
    })
  };
}
function safariMultiStoreFix(storeNames) {
  return storeNames.length === 1 ? storeNames[0] : storeNames;
}
function getKeyExtractor(keyPath) {
  if (keyPath == null) {
    return function() {
      return void 0;
    };
  } else if (typeof keyPath === "string") {
    return getSinglePathKeyExtractor(keyPath);
  } else {
    return function(obj) {
      return getByKeyPath(obj, keyPath);
    };
  }
}
function getSinglePathKeyExtractor(keyPath) {
  var split = keyPath.split(".");
  if (split.length === 1) {
    return function(obj) {
      return obj[keyPath];
    };
  } else {
    return function(obj) {
      return getByKeyPath(obj, keyPath);
    };
  }
}
function arrayify(arrayLike) {
  return [].slice.call(arrayLike);
}
function getKeyPathAlias(keyPath) {
  return keyPath == null ? ":id" : typeof keyPath === "string" ? keyPath : "[".concat(keyPath.join("+"), "]");
}
function createDBCore(db2, IdbKeyRange, tmpTrans) {
  function extractSchema(db3, trans) {
    var tables2 = arrayify(db3.objectStoreNames);
    var tempStore = tables2.length > 0 ? trans.objectStore(tables2[0]) : {};
    return {
      schema: {
        name: db3.name,
        tables: tables2.map(function(table) {
          return trans.objectStore(table);
        }).map(function(store) {
          var keyPath = store.keyPath, autoIncrement = store.autoIncrement;
          var compound = isArray(keyPath);
          var outbound = keyPath == null;
          var indexByKeyPath = {};
          var result = {
            name: store.name,
            primaryKey: {
              name: null,
              isPrimaryKey: true,
              outbound,
              compound,
              keyPath,
              autoIncrement,
              unique: true,
              extractKey: getKeyExtractor(keyPath)
            },
            indexes: arrayify(store.indexNames).map(function(indexName) {
              return store.index(indexName);
            }).map(function(index) {
              var name = index.name, unique = index.unique, multiEntry = index.multiEntry, keyPath2 = index.keyPath;
              var compound2 = isArray(keyPath2);
              var result2 = {
                name,
                compound: compound2,
                keyPath: keyPath2,
                unique,
                multiEntry,
                extractKey: getKeyExtractor(keyPath2)
              };
              indexByKeyPath[getKeyPathAlias(keyPath2)] = result2;
              return result2;
            }),
            getIndexByKeyPath: function(keyPath2) {
              return indexByKeyPath[getKeyPathAlias(keyPath2)];
            }
          };
          indexByKeyPath[":id"] = result.primaryKey;
          if (keyPath != null) {
            indexByKeyPath[getKeyPathAlias(keyPath)] = result.primaryKey;
          }
          return result;
        })
      },
      hasGetAll: tables2.length > 0 && "getAll" in tempStore && !(typeof navigator !== "undefined" && /Safari/.test(navigator.userAgent) && !/(Chrome\/|Edge\/)/.test(navigator.userAgent) && [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604),
      hasIdb3Features: "getAllRecords" in tempStore
    };
  }
  function makeIDBKeyRange(range) {
    if (range.type === 3)
      return null;
    if (range.type === 4)
      throw new Error("Cannot convert never type to IDBKeyRange");
    var lower = range.lower, upper = range.upper, lowerOpen = range.lowerOpen, upperOpen = range.upperOpen;
    var idbRange = lower === void 0 ? upper === void 0 ? null : IdbKeyRange.upperBound(upper, !!upperOpen) : upper === void 0 ? IdbKeyRange.lowerBound(lower, !!lowerOpen) : IdbKeyRange.bound(lower, upper, !!lowerOpen, !!upperOpen);
    return idbRange;
  }
  function createDbCoreTable(tableSchema) {
    var tableName = tableSchema.name;
    function mutate(_a3) {
      var trans = _a3.trans, type2 = _a3.type, keys2 = _a3.keys, values = _a3.values, range = _a3.range;
      return new Promise(function(resolve, reject) {
        resolve = wrap(resolve);
        var store = trans.objectStore(tableName);
        var outbound = store.keyPath == null;
        var isAddOrPut = type2 === "put" || type2 === "add";
        if (!isAddOrPut && type2 !== "delete" && type2 !== "deleteRange")
          throw new Error("Invalid operation type: " + type2);
        var length = (keys2 || values || { length: 1 }).length;
        if (keys2 && values && keys2.length !== values.length) {
          throw new Error("Given keys array must have same length as given values array.");
        }
        if (length === 0)
          return resolve({
            numFailures: 0,
            failures: {},
            results: [],
            lastResult: void 0
          });
        var req;
        var reqs = [];
        var failures = [];
        var numFailures = 0;
        var errorHandler = function(event) {
          ++numFailures;
          preventDefault(event);
        };
        if (type2 === "deleteRange") {
          if (range.type === 4)
            return resolve({
              numFailures,
              failures,
              results: [],
              lastResult: void 0
            });
          if (range.type === 3)
            reqs.push(req = store.clear());
          else
            reqs.push(req = store.delete(makeIDBKeyRange(range)));
        } else {
          var _a4 = isAddOrPut ? outbound ? [values, keys2] : [values, null] : [keys2, null], args1 = _a4[0], args2 = _a4[1];
          if (isAddOrPut) {
            for (var i = 0; i < length; ++i) {
              reqs.push(req = args2 && args2[i] !== void 0 ? store[type2](args1[i], args2[i]) : store[type2](args1[i]));
              req.onerror = errorHandler;
            }
          } else {
            for (var i = 0; i < length; ++i) {
              reqs.push(req = store[type2](args1[i]));
              req.onerror = errorHandler;
            }
          }
        }
        var done = function(event) {
          var lastResult = event.target.result;
          reqs.forEach(function(req2, i2) {
            return req2.error != null && (failures[i2] = req2.error);
          });
          resolve({
            numFailures,
            failures,
            results: type2 === "delete" ? keys2 : reqs.map(function(req2) {
              return req2.result;
            }),
            lastResult
          });
        };
        req.onerror = function(event) {
          errorHandler(event);
          done(event);
        };
        req.onsuccess = done;
      });
    }
    function openCursor2(_a3) {
      var trans = _a3.trans, values = _a3.values, query2 = _a3.query, reverse = _a3.reverse, unique = _a3.unique;
      return new Promise(function(resolve, reject) {
        resolve = wrap(resolve);
        var index = query2.index, range = query2.range;
        var store = trans.objectStore(tableName);
        var source = index.isPrimaryKey ? store : store.index(index.name);
        var direction = reverse ? unique ? "prevunique" : "prev" : unique ? "nextunique" : "next";
        var req = values || !("openKeyCursor" in source) ? source.openCursor(makeIDBKeyRange(range), direction) : source.openKeyCursor(makeIDBKeyRange(range), direction);
        req.onerror = eventRejectHandler(reject);
        req.onsuccess = wrap(function(ev) {
          var cursor = req.result;
          if (!cursor) {
            resolve(null);
            return;
          }
          cursor.___id = ++_id_counter;
          cursor.done = false;
          var _cursorContinue = cursor.continue.bind(cursor);
          var _cursorContinuePrimaryKey = cursor.continuePrimaryKey;
          if (_cursorContinuePrimaryKey)
            _cursorContinuePrimaryKey = _cursorContinuePrimaryKey.bind(cursor);
          var _cursorAdvance = cursor.advance.bind(cursor);
          var doThrowCursorIsNotStarted = function() {
            throw new Error("Cursor not started");
          };
          var doThrowCursorIsStopped = function() {
            throw new Error("Cursor not stopped");
          };
          cursor.trans = trans;
          cursor.stop = cursor.continue = cursor.continuePrimaryKey = cursor.advance = doThrowCursorIsNotStarted;
          cursor.fail = wrap(reject);
          cursor.next = function() {
            var _this = this;
            var gotOne = 1;
            return this.start(function() {
              return gotOne-- ? _this.continue() : _this.stop();
            }).then(function() {
              return _this;
            });
          };
          cursor.start = function(callback) {
            var iterationPromise = new Promise(function(resolveIteration, rejectIteration) {
              resolveIteration = wrap(resolveIteration);
              req.onerror = eventRejectHandler(rejectIteration);
              cursor.fail = rejectIteration;
              cursor.stop = function(value) {
                cursor.stop = cursor.continue = cursor.continuePrimaryKey = cursor.advance = doThrowCursorIsStopped;
                resolveIteration(value);
              };
            });
            var guardedCallback = function() {
              if (req.result) {
                try {
                  callback();
                } catch (err) {
                  cursor.fail(err);
                }
              } else {
                cursor.done = true;
                cursor.start = function() {
                  throw new Error("Cursor behind last entry");
                };
                cursor.stop();
              }
            };
            req.onsuccess = wrap(function(ev2) {
              req.onsuccess = guardedCallback;
              guardedCallback();
            });
            cursor.continue = _cursorContinue;
            cursor.continuePrimaryKey = _cursorContinuePrimaryKey;
            cursor.advance = _cursorAdvance;
            guardedCallback();
            return iterationPromise;
          };
          resolve(cursor);
        }, reject);
      });
    }
    function query(hasGetAll2, hasIdb3Features2) {
      return function(request) {
        return new Promise(function(resolve, reject) {
          var _a3;
          resolve = wrap(resolve);
          var trans = request.trans, values = request.values, limit = request.limit, query2 = request.query;
          var direction = (_a3 = request.direction) !== null && _a3 !== void 0 ? _a3 : "next";
          var nonInfinitLimit = limit === Infinity ? void 0 : limit;
          var index = query2.index, range = query2.range;
          var store = trans.objectStore(tableName);
          var source = index.isPrimaryKey ? store : store.index(index.name);
          var idbKeyRange = makeIDBKeyRange(range);
          if (limit === 0)
            return resolve({ result: [] });
          if (hasIdb3Features2) {
            var options = {
              query: idbKeyRange,
              count: nonInfinitLimit,
              direction
            };
            var req = values ? source.getAll(options) : source.getAllKeys(options);
            req.onsuccess = function(event) {
              return resolve({ result: event.target.result });
            };
            req.onerror = eventRejectHandler(reject);
          } else if (hasGetAll2 && direction === "next") {
            var req = values ? source.getAll(idbKeyRange, nonInfinitLimit) : source.getAllKeys(idbKeyRange, nonInfinitLimit);
            req.onsuccess = function(event) {
              return resolve({ result: event.target.result });
            };
            req.onerror = eventRejectHandler(reject);
          } else {
            var count_1 = 0;
            var req_1 = values || !("openKeyCursor" in source) ? source.openCursor(idbKeyRange, direction) : source.openKeyCursor(idbKeyRange, direction);
            var result_1 = [];
            req_1.onsuccess = function() {
              var cursor = req_1.result;
              if (!cursor)
                return resolve({ result: result_1 });
              result_1.push(values ? cursor.value : cursor.primaryKey);
              if (++count_1 === limit)
                return resolve({ result: result_1 });
              cursor.continue();
            };
            req_1.onerror = eventRejectHandler(reject);
          }
        });
      };
    }
    return {
      name: tableName,
      schema: tableSchema,
      mutate,
      getMany: function(_a3) {
        var trans = _a3.trans, keys2 = _a3.keys;
        return new Promise(function(resolve, reject) {
          resolve = wrap(resolve);
          var store = trans.objectStore(tableName);
          var length = keys2.length;
          var result = new Array(length);
          var keyCount = 0;
          var callbackCount = 0;
          var req;
          var successHandler = function(event) {
            var req2 = event.target;
            if ((result[req2._pos] = req2.result) != null)
              ;
            if (++callbackCount === keyCount)
              resolve(result);
          };
          var errorHandler = eventRejectHandler(reject);
          for (var i = 0; i < length; ++i) {
            var key = keys2[i];
            if (key != null) {
              req = store.get(keys2[i]);
              req._pos = i;
              req.onsuccess = successHandler;
              req.onerror = errorHandler;
              ++keyCount;
            }
          }
          if (keyCount === 0)
            resolve(result);
        });
      },
      get: function(_a3) {
        var trans = _a3.trans, key = _a3.key;
        return new Promise(function(resolve, reject) {
          resolve = wrap(resolve);
          var store = trans.objectStore(tableName);
          var req = store.get(key);
          req.onsuccess = function(event) {
            return resolve(event.target.result);
          };
          req.onerror = eventRejectHandler(reject);
        });
      },
      query: query(hasGetAll, hasIdb3Features),
      openCursor: openCursor2,
      count: function(_a3) {
        var query2 = _a3.query, trans = _a3.trans;
        var index = query2.index, range = query2.range;
        return new Promise(function(resolve, reject) {
          var store = trans.objectStore(tableName);
          var source = index.isPrimaryKey ? store : store.index(index.name);
          var idbKeyRange = makeIDBKeyRange(range);
          var req = idbKeyRange ? source.count(idbKeyRange) : source.count();
          req.onsuccess = wrap(function(ev) {
            return resolve(ev.target.result);
          });
          req.onerror = eventRejectHandler(reject);
        });
      }
    };
  }
  var _a2 = extractSchema(db2, tmpTrans), schema = _a2.schema, hasGetAll = _a2.hasGetAll, hasIdb3Features = _a2.hasIdb3Features;
  var tables = schema.tables.map(function(tableSchema) {
    return createDbCoreTable(tableSchema);
  });
  var tableMap = {};
  tables.forEach(function(table) {
    return tableMap[table.name] = table;
  });
  return {
    stack: "dbcore",
    transaction: db2.transaction.bind(db2),
    table: function(name) {
      var result = tableMap[name];
      if (!result)
        throw new Error("Table '".concat(name, "' not found"));
      return tableMap[name];
    },
    MIN_KEY: -Infinity,
    MAX_KEY: getMaxKey(IdbKeyRange),
    schema
  };
}
function createMiddlewareStack(stackImpl, middlewares) {
  return middlewares.reduce(function(down, _a2) {
    var create = _a2.create;
    return __assign(__assign({}, down), create(down));
  }, stackImpl);
}
function createMiddlewareStacks(middlewares, idbdb, _a2, tmpTrans) {
  var IDBKeyRange = _a2.IDBKeyRange;
  _a2.indexedDB;
  var dbcore = createMiddlewareStack(createDBCore(idbdb, IDBKeyRange, tmpTrans), middlewares.dbcore);
  return {
    dbcore
  };
}
function generateMiddlewareStacks(db2, tmpTrans) {
  var idbdb = tmpTrans.db;
  var stacks = createMiddlewareStacks(db2._middlewares, idbdb, db2._deps, tmpTrans);
  db2.core = stacks.dbcore;
  db2.tables.forEach(function(table) {
    var tableName = table.name;
    if (db2.core.schema.tables.some(function(tbl) {
      return tbl.name === tableName;
    })) {
      table.core = db2.core.table(tableName);
      if (db2[tableName] instanceof db2.Table) {
        db2[tableName].core = table.core;
      }
    }
  });
}
function setApiOnPlace(db2, objs, tableNames, dbschema) {
  tableNames.forEach(function(tableName) {
    var schema = dbschema[tableName];
    objs.forEach(function(obj) {
      var propDesc = getPropertyDescriptor(obj, tableName);
      if (!propDesc || "value" in propDesc && propDesc.value === void 0) {
        if (obj === db2.Transaction.prototype || obj instanceof db2.Transaction) {
          setProp(obj, tableName, {
            get: function() {
              return this.table(tableName);
            },
            set: function(value) {
              defineProperty(this, tableName, {
                value,
                writable: true,
                configurable: true,
                enumerable: true
              });
            }
          });
        } else {
          obj[tableName] = new db2.Table(tableName, schema);
        }
      }
    });
  });
}
function removeTablesApi(db2, objs) {
  objs.forEach(function(obj) {
    for (var key in obj) {
      if (obj[key] instanceof db2.Table)
        delete obj[key];
    }
  });
}
function lowerVersionFirst(a, b) {
  return a._cfg.version - b._cfg.version;
}
function runUpgraders(db2, oldVersion, idbUpgradeTrans, reject) {
  var globalSchema = db2._dbSchema;
  if (idbUpgradeTrans.objectStoreNames.contains("$meta") && !globalSchema.$meta) {
    globalSchema.$meta = createTableSchema("$meta", parseIndexSyntax("")[0], []);
    db2._storeNames.push("$meta");
  }
  var trans = db2._createTransaction("readwrite", db2._storeNames, globalSchema);
  trans.create(idbUpgradeTrans);
  trans._completion.catch(reject);
  var rejectTransaction = trans._reject.bind(trans);
  var transless = PSD.transless || PSD;
  newScope(function() {
    PSD.trans = trans;
    PSD.transless = transless;
    if (oldVersion === 0) {
      keys(globalSchema).forEach(function(tableName) {
        createTable(idbUpgradeTrans, tableName, globalSchema[tableName].primKey, globalSchema[tableName].indexes);
      });
      generateMiddlewareStacks(db2, idbUpgradeTrans);
      DexiePromise.follow(function() {
        return db2.on.populate.fire(trans);
      }).catch(rejectTransaction);
    } else {
      generateMiddlewareStacks(db2, idbUpgradeTrans);
      return getExistingVersion(db2, trans, oldVersion).then(function(oldVersion2) {
        return updateTablesAndIndexes(db2, oldVersion2, trans, idbUpgradeTrans);
      }).catch(rejectTransaction);
    }
  });
}
function patchCurrentVersion(db2, idbUpgradeTrans) {
  createMissingTables(db2._dbSchema, idbUpgradeTrans);
  if (idbUpgradeTrans.db.version % 10 === 0 && !idbUpgradeTrans.objectStoreNames.contains("$meta")) {
    idbUpgradeTrans.db.createObjectStore("$meta").add(Math.ceil(idbUpgradeTrans.db.version / 10 - 1), "version");
  }
  var globalSchema = buildGlobalSchema(db2, db2.idbdb, idbUpgradeTrans);
  adjustToExistingIndexNames(db2, db2._dbSchema, idbUpgradeTrans);
  var diff = getSchemaDiff(globalSchema, db2._dbSchema);
  var _loop_1 = function(tableChange2) {
    if (tableChange2.change.length || tableChange2.recreate) {
      console.warn("Unable to patch indexes of table ".concat(tableChange2.name, " because it has changes on the type of index or primary key."));
      return { value: void 0 };
    }
    var store = idbUpgradeTrans.objectStore(tableChange2.name);
    tableChange2.add.forEach(function(idx) {
      if (debug)
        console.debug("Dexie upgrade patch: Creating missing index ".concat(tableChange2.name, ".").concat(idx.src));
      addIndex(store, idx);
    });
  };
  for (var _i = 0, _a2 = diff.change; _i < _a2.length; _i++) {
    var tableChange = _a2[_i];
    var state_1 = _loop_1(tableChange);
    if (typeof state_1 === "object")
      return state_1.value;
  }
}
function getExistingVersion(db2, trans, oldVersion) {
  if (trans.storeNames.includes("$meta")) {
    return trans.table("$meta").get("version").then(function(metaVersion) {
      return metaVersion != null ? metaVersion : oldVersion;
    });
  } else {
    return DexiePromise.resolve(oldVersion);
  }
}
function updateTablesAndIndexes(db2, oldVersion, trans, idbUpgradeTrans) {
  var queue = [];
  var versions = db2._versions;
  var globalSchema = db2._dbSchema = buildGlobalSchema(db2, db2.idbdb, idbUpgradeTrans);
  var versToRun = versions.filter(function(v) {
    return v._cfg.version >= oldVersion;
  });
  if (versToRun.length === 0) {
    return DexiePromise.resolve();
  }
  versToRun.forEach(function(version) {
    queue.push(function() {
      var oldSchema = globalSchema;
      var newSchema = version._cfg.dbschema;
      adjustToExistingIndexNames(db2, oldSchema, idbUpgradeTrans);
      adjustToExistingIndexNames(db2, newSchema, idbUpgradeTrans);
      globalSchema = db2._dbSchema = newSchema;
      var diff = getSchemaDiff(oldSchema, newSchema);
      diff.add.forEach(function(tuple) {
        createTable(idbUpgradeTrans, tuple[0], tuple[1].primKey, tuple[1].indexes);
      });
      diff.change.forEach(function(change) {
        if (change.recreate) {
          throw new exceptions.Upgrade("Not yet support for changing primary key");
        } else {
          var store_1 = idbUpgradeTrans.objectStore(change.name);
          change.add.forEach(function(idx) {
            return addIndex(store_1, idx);
          });
          change.change.forEach(function(idx) {
            store_1.deleteIndex(idx.name);
            addIndex(store_1, idx);
          });
          change.del.forEach(function(idxName) {
            return store_1.deleteIndex(idxName);
          });
        }
      });
      var contentUpgrade = version._cfg.contentUpgrade;
      if (contentUpgrade && version._cfg.version > oldVersion) {
        generateMiddlewareStacks(db2, idbUpgradeTrans);
        trans._memoizedTables = {};
        var upgradeSchema_1 = shallowClone(newSchema);
        diff.del.forEach(function(table) {
          upgradeSchema_1[table] = oldSchema[table];
        });
        removeTablesApi(db2, [db2.Transaction.prototype]);
        setApiOnPlace(db2, [db2.Transaction.prototype], keys(upgradeSchema_1), upgradeSchema_1);
        trans.schema = upgradeSchema_1;
        var contentUpgradeIsAsync_1 = isAsyncFunction(contentUpgrade);
        if (contentUpgradeIsAsync_1) {
          incrementExpectedAwaits();
        }
        var returnValue_1;
        var promiseFollowed = DexiePromise.follow(function() {
          returnValue_1 = contentUpgrade(trans);
          if (returnValue_1) {
            if (contentUpgradeIsAsync_1) {
              var decrementor = decrementExpectedAwaits.bind(null, null);
              returnValue_1.then(decrementor, decrementor);
            }
          }
        });
        return returnValue_1 && typeof returnValue_1.then === "function" ? DexiePromise.resolve(returnValue_1) : promiseFollowed.then(function() {
          return returnValue_1;
        });
      }
    });
    queue.push(function(idbtrans) {
      var newSchema = version._cfg.dbschema;
      deleteRemovedTables(newSchema, idbtrans);
      removeTablesApi(db2, [db2.Transaction.prototype]);
      setApiOnPlace(db2, [db2.Transaction.prototype], db2._storeNames, db2._dbSchema);
      trans.schema = db2._dbSchema;
    });
    queue.push(function(idbtrans) {
      if (db2.idbdb.objectStoreNames.contains("$meta")) {
        if (Math.ceil(db2.idbdb.version / 10) === version._cfg.version) {
          db2.idbdb.deleteObjectStore("$meta");
          delete db2._dbSchema.$meta;
          db2._storeNames = db2._storeNames.filter(function(name) {
            return name !== "$meta";
          });
        } else {
          idbtrans.objectStore("$meta").put(version._cfg.version, "version");
        }
      }
    });
  });
  function runQueue() {
    return queue.length ? DexiePromise.resolve(queue.shift()(trans.idbtrans)).then(runQueue) : DexiePromise.resolve();
  }
  return runQueue().then(function() {
    createMissingTables(globalSchema, idbUpgradeTrans);
  });
}
function getSchemaDiff(oldSchema, newSchema) {
  var diff = {
    del: [],
    add: [],
    change: []
  };
  var table;
  for (table in oldSchema) {
    if (!newSchema[table])
      diff.del.push(table);
  }
  for (table in newSchema) {
    var oldDef = oldSchema[table], newDef = newSchema[table];
    if (!oldDef) {
      diff.add.push([table, newDef]);
    } else {
      var change = {
        name: table,
        def: newDef,
        recreate: false,
        del: [],
        add: [],
        change: []
      };
      if ("" + (oldDef.primKey.keyPath || "") !== "" + (newDef.primKey.keyPath || "") || oldDef.primKey.auto !== newDef.primKey.auto) {
        change.recreate = true;
        diff.change.push(change);
      } else {
        var oldIndexes = oldDef.idxByName;
        var newIndexes = newDef.idxByName;
        var idxName = void 0;
        for (idxName in oldIndexes) {
          if (!newIndexes[idxName])
            change.del.push(idxName);
        }
        for (idxName in newIndexes) {
          var oldIdx = oldIndexes[idxName], newIdx = newIndexes[idxName];
          if (!oldIdx)
            change.add.push(newIdx);
          else if (oldIdx.src !== newIdx.src)
            change.change.push(newIdx);
        }
        if (change.del.length > 0 || change.add.length > 0 || change.change.length > 0) {
          diff.change.push(change);
        }
      }
    }
  }
  return diff;
}
function createTable(idbtrans, tableName, primKey, indexes) {
  var store = idbtrans.db.createObjectStore(tableName, primKey.keyPath ? { keyPath: primKey.keyPath, autoIncrement: primKey.auto } : { autoIncrement: primKey.auto });
  indexes.forEach(function(idx) {
    return addIndex(store, idx);
  });
  return store;
}
function createMissingTables(newSchema, idbtrans) {
  keys(newSchema).forEach(function(tableName) {
    if (!idbtrans.db.objectStoreNames.contains(tableName)) {
      if (debug)
        console.debug("Dexie: Creating missing table", tableName);
      createTable(idbtrans, tableName, newSchema[tableName].primKey, newSchema[tableName].indexes);
    }
  });
}
function deleteRemovedTables(newSchema, idbtrans) {
  [].slice.call(idbtrans.db.objectStoreNames).forEach(function(storeName) {
    return newSchema[storeName] == null && idbtrans.db.deleteObjectStore(storeName);
  });
}
function addIndex(store, idx) {
  store.createIndex(idx.name, idx.keyPath, {
    unique: idx.unique,
    multiEntry: idx.multi
  });
}
function buildGlobalSchema(db2, idbdb, tmpTrans) {
  var globalSchema = {};
  var dbStoreNames = slice(idbdb.objectStoreNames, 0);
  dbStoreNames.forEach(function(storeName) {
    var store = tmpTrans.objectStore(storeName);
    var keyPath = store.keyPath;
    var primKey = createIndexSpec(nameFromKeyPath(keyPath), keyPath || "", true, false, !!store.autoIncrement, keyPath && typeof keyPath !== "string", true);
    var indexes = [];
    for (var j = 0; j < store.indexNames.length; ++j) {
      var idbindex = store.index(store.indexNames[j]);
      keyPath = idbindex.keyPath;
      var index = createIndexSpec(idbindex.name, keyPath, !!idbindex.unique, !!idbindex.multiEntry, false, keyPath && typeof keyPath !== "string", false);
      indexes.push(index);
    }
    globalSchema[storeName] = createTableSchema(storeName, primKey, indexes);
  });
  return globalSchema;
}
function readGlobalSchema(db2, idbdb, tmpTrans) {
  db2.verno = idbdb.version / 10;
  var globalSchema = db2._dbSchema = buildGlobalSchema(db2, idbdb, tmpTrans);
  db2._storeNames = slice(idbdb.objectStoreNames, 0);
  setApiOnPlace(db2, [db2._allTables], keys(globalSchema), globalSchema);
}
function verifyInstalledSchema(db2, tmpTrans) {
  var installedSchema = buildGlobalSchema(db2, db2.idbdb, tmpTrans);
  var diff = getSchemaDiff(installedSchema, db2._dbSchema);
  return !(diff.add.length || diff.change.some(function(ch) {
    return ch.add.length || ch.change.length;
  }));
}
function adjustToExistingIndexNames(db2, schema, idbtrans) {
  var storeNames = idbtrans.db.objectStoreNames;
  for (var i = 0; i < storeNames.length; ++i) {
    var storeName = storeNames[i];
    var store = idbtrans.objectStore(storeName);
    db2._hasGetAll = "getAll" in store;
    for (var j = 0; j < store.indexNames.length; ++j) {
      var indexName = store.indexNames[j];
      var keyPath = store.index(indexName).keyPath;
      var dexieName = typeof keyPath === "string" ? keyPath : "[" + slice(keyPath).join("+") + "]";
      if (schema[storeName]) {
        var indexSpec = schema[storeName].idxByName[dexieName];
        if (indexSpec) {
          indexSpec.name = indexName;
          delete schema[storeName].idxByName[dexieName];
          schema[storeName].idxByName[indexName] = indexSpec;
        }
      }
    }
  }
  if (typeof navigator !== "undefined" && /Safari/.test(navigator.userAgent) && !/(Chrome\/|Edge\/)/.test(navigator.userAgent) && _global.WorkerGlobalScope && _global instanceof _global.WorkerGlobalScope && [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604) {
    db2._hasGetAll = false;
  }
}
function parseIndexSyntax(primKeyAndIndexes) {
  return primKeyAndIndexes.split(",").map(function(index, indexNum) {
    var _a2;
    var typeSplit = index.split(":");
    var type2 = (_a2 = typeSplit[1]) === null || _a2 === void 0 ? void 0 : _a2.trim();
    index = typeSplit[0].trim();
    var name = index.replace(/([&*]|\+\+)/g, "");
    var keyPath = /^\[/.test(name) ? name.match(/^\[(.*)\]$/)[1].split("+") : name;
    return createIndexSpec(name, keyPath || null, /\&/.test(index), /\*/.test(index), /\+\+/.test(index), isArray(keyPath), indexNum === 0, type2);
  });
}
function createVersionConstructor(db2) {
  return makeClassConstructor(Version.prototype, function Version2(versionNumber) {
    this.db = db2;
    this._cfg = {
      version: versionNumber,
      storesSource: null,
      dbschema: {},
      tables: {},
      contentUpgrade: null
    };
  });
}
function createConnectionsManager() {
  if (typeof FinalizationRegistry !== "undefined" && typeof WeakRef !== "undefined") {
    var _refs_1 = /* @__PURE__ */ new Set();
    var _registry_1 = new FinalizationRegistry(function(ref) {
      _refs_1.delete(ref);
    });
    var toArray = function() {
      return Array.from(_refs_1).map(function(ref) {
        return ref.deref();
      }).filter(function(db2) {
        return db2 !== void 0;
      });
    };
    var add = function(db2) {
      var ref = new WeakRef(db2._novip);
      _refs_1.add(ref);
      _registry_1.register(db2._novip, ref, ref);
      if (_refs_1.size > db2._options.maxConnections) {
        var oldestRef = _refs_1.values().next().value;
        _refs_1.delete(oldestRef);
        _registry_1.unregister(oldestRef);
      }
    };
    var remove = function(db2) {
      if (!db2)
        return;
      var iterator = _refs_1.values();
      var result = iterator.next();
      while (!result.done) {
        var ref = result.value;
        if (ref.deref() === db2._novip) {
          _refs_1.delete(ref);
          _registry_1.unregister(ref);
          return;
        }
        result = iterator.next();
      }
    };
    return { toArray, add, remove };
  } else {
    var connections_1 = [];
    var toArray = function() {
      return connections_1;
    };
    var add = function(db2) {
      connections_1.push(db2._novip);
    };
    var remove = function(db2) {
      if (!db2)
        return;
      var index = connections_1.indexOf(db2._novip);
      if (index !== -1) {
        connections_1.splice(index, 1);
      }
    };
    return { toArray, add, remove };
  }
}
function getDbNamesTable(indexedDB2, IDBKeyRange) {
  var dbNamesDB = indexedDB2["_dbNamesDB"];
  if (!dbNamesDB) {
    dbNamesDB = indexedDB2["_dbNamesDB"] = new Dexie$1(DBNAMES_DB, {
      addons: [],
      indexedDB: indexedDB2,
      IDBKeyRange
    });
    dbNamesDB.version(1).stores({ dbnames: "name" });
  }
  return dbNamesDB.table("dbnames");
}
function hasDatabasesNative(indexedDB2) {
  return indexedDB2 && typeof indexedDB2.databases === "function";
}
function getDatabaseNames(_a2) {
  var indexedDB2 = _a2.indexedDB, IDBKeyRange = _a2.IDBKeyRange;
  return hasDatabasesNative(indexedDB2) ? Promise.resolve(indexedDB2.databases()).then(function(infos) {
    return infos.map(function(info) {
      return info.name;
    }).filter(function(name) {
      return name !== DBNAMES_DB;
    });
  }) : getDbNamesTable(indexedDB2, IDBKeyRange).toCollection().primaryKeys();
}
function _onDatabaseCreated(_a2, name) {
  var indexedDB2 = _a2.indexedDB, IDBKeyRange = _a2.IDBKeyRange;
  !hasDatabasesNative(indexedDB2) && name !== DBNAMES_DB && getDbNamesTable(indexedDB2, IDBKeyRange).put({ name }).catch(nop);
}
function _onDatabaseDeleted(_a2, name) {
  var indexedDB2 = _a2.indexedDB, IDBKeyRange = _a2.IDBKeyRange;
  !hasDatabasesNative(indexedDB2) && name !== DBNAMES_DB && getDbNamesTable(indexedDB2, IDBKeyRange).delete(name).catch(nop);
}
function vip(fn) {
  return newScope(function() {
    PSD.letThrough = true;
    return fn();
  });
}
function idbReady() {
  var isSafari = !navigator.userAgentData && /Safari\//.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent);
  if (!isSafari || !indexedDB.databases)
    return Promise.resolve();
  var intervalId;
  return new Promise(function(resolve) {
    var tryIdb = function() {
      return indexedDB.databases().finally(resolve);
    };
    intervalId = setInterval(tryIdb, 100);
    tryIdb();
  }).finally(function() {
    return clearInterval(intervalId);
  });
}
function isEmptyRange(node) {
  return !("from" in node);
}
function addRange(target, from, to) {
  var diff = cmp(from, to);
  if (isNaN(diff))
    return;
  if (diff > 0)
    throw RangeError();
  if (isEmptyRange(target))
    return extend(target, { from, to, d: 1 });
  var left = target.l;
  var right = target.r;
  if (cmp(to, target.from) < 0) {
    left ? addRange(left, from, to) : target.l = { from, to, d: 1, l: null, r: null };
    return rebalance(target);
  }
  if (cmp(from, target.to) > 0) {
    right ? addRange(right, from, to) : target.r = { from, to, d: 1, l: null, r: null };
    return rebalance(target);
  }
  if (cmp(from, target.from) < 0) {
    target.from = from;
    target.l = null;
    target.d = right ? right.d + 1 : 1;
  }
  if (cmp(to, target.to) > 0) {
    target.to = to;
    target.r = null;
    target.d = target.l ? target.l.d + 1 : 1;
  }
  var rightWasCutOff = !target.r;
  if (left && !target.l) {
    mergeRanges(target, left);
  }
  if (right && rightWasCutOff) {
    mergeRanges(target, right);
  }
}
function mergeRanges(target, newSet) {
  function _addRangeSet(target2, _a2) {
    var from = _a2.from, to = _a2.to, l = _a2.l, r = _a2.r;
    addRange(target2, from, to);
    if (l)
      _addRangeSet(target2, l);
    if (r)
      _addRangeSet(target2, r);
  }
  if (!isEmptyRange(newSet))
    _addRangeSet(target, newSet);
}
function rangesOverlap(rangeSet1, rangeSet2) {
  var i1 = getRangeSetIterator(rangeSet2);
  var nextResult1 = i1.next();
  if (nextResult1.done)
    return false;
  var a = nextResult1.value;
  var i2 = getRangeSetIterator(rangeSet1);
  var nextResult2 = i2.next(a.from);
  var b = nextResult2.value;
  while (!nextResult1.done && !nextResult2.done) {
    if (cmp(b.from, a.to) <= 0 && cmp(b.to, a.from) >= 0)
      return true;
    cmp(a.from, b.from) < 0 ? a = (nextResult1 = i1.next(b.from)).value : b = (nextResult2 = i2.next(a.from)).value;
  }
  return false;
}
function getRangeSetIterator(node) {
  var state2 = isEmptyRange(node) ? null : { s: 0, n: node };
  return {
    next: function(key) {
      var keyProvided = arguments.length > 0;
      while (state2) {
        switch (state2.s) {
          case 0:
            state2.s = 1;
            if (keyProvided) {
              while (state2.n.l && cmp(key, state2.n.from) < 0)
                state2 = { up: state2, n: state2.n.l, s: 1 };
            } else {
              while (state2.n.l)
                state2 = { up: state2, n: state2.n.l, s: 1 };
            }
          case 1:
            state2.s = 2;
            if (!keyProvided || cmp(key, state2.n.to) <= 0)
              return { value: state2.n, done: false };
          case 2:
            if (state2.n.r) {
              state2.s = 3;
              state2 = { up: state2, n: state2.n.r, s: 0 };
              continue;
            }
          case 3:
            state2 = state2.up;
        }
      }
      return { done: true };
    }
  };
}
function rebalance(target) {
  var _a2, _b;
  var diff = (((_a2 = target.r) === null || _a2 === void 0 ? void 0 : _a2.d) || 0) - (((_b = target.l) === null || _b === void 0 ? void 0 : _b.d) || 0);
  var r = diff > 1 ? "r" : diff < -1 ? "l" : "";
  if (r) {
    var l = r === "r" ? "l" : "r";
    var rootClone = __assign({}, target);
    var oldRootRight = target[r];
    target.from = oldRootRight.from;
    target.to = oldRootRight.to;
    target[r] = oldRootRight[r];
    rootClone[r] = oldRootRight[l];
    target[l] = rootClone;
    rootClone.d = computeDepth(rootClone);
  }
  target.d = computeDepth(target);
}
function computeDepth(_a2) {
  var r = _a2.r, l = _a2.l;
  return (r ? l ? Math.max(r.d, l.d) : r.d : l ? l.d : 0) + 1;
}
function extendObservabilitySet(target, newSet) {
  keys(newSet).forEach(function(part) {
    if (target[part])
      mergeRanges(target[part], newSet[part]);
    else
      target[part] = cloneSimpleObjectTree(newSet[part]);
  });
  return target;
}
function obsSetsOverlap(os1, os2) {
  return os1.all || os2.all || Object.keys(os1).some(function(key) {
    return os2[key] && rangesOverlap(os2[key], os1[key]);
  });
}
function signalSubscribersLazily(part, optimistic) {
  extendObservabilitySet(unsignaledParts, part);
  if (!isTaskEnqueued) {
    isTaskEnqueued = true;
    setTimeout(function() {
      isTaskEnqueued = false;
      var parts = unsignaledParts;
      unsignaledParts = {};
      signalSubscribersNow(parts, false);
    }, 0);
  }
}
function signalSubscribersNow(updatedParts, deleteAffectedCacheEntries) {
  if (deleteAffectedCacheEntries === void 0) {
    deleteAffectedCacheEntries = false;
  }
  var queriesToSignal = /* @__PURE__ */ new Set();
  if (updatedParts.all) {
    for (var _i = 0, _a2 = Object.values(cache); _i < _a2.length; _i++) {
      var tblCache = _a2[_i];
      collectTableSubscribers(tblCache, updatedParts, queriesToSignal, deleteAffectedCacheEntries);
    }
  } else {
    for (var key in updatedParts) {
      var parts = /^idb\:\/\/(.*)\/(.*)\//.exec(key);
      if (parts) {
        var dbName = parts[1], tableName = parts[2];
        var tblCache = cache["idb://".concat(dbName, "/").concat(tableName)];
        if (tblCache)
          collectTableSubscribers(tblCache, updatedParts, queriesToSignal, deleteAffectedCacheEntries);
      }
    }
  }
  queriesToSignal.forEach(function(requery) {
    return requery();
  });
}
function collectTableSubscribers(tblCache, updatedParts, outQueriesToSignal, deleteAffectedCacheEntries) {
  var updatedEntryLists = [];
  for (var _i = 0, _a2 = Object.entries(tblCache.queries.query); _i < _a2.length; _i++) {
    var _b = _a2[_i], indexName = _b[0], entries = _b[1];
    var filteredEntries = [];
    for (var _c = 0, entries_1 = entries; _c < entries_1.length; _c++) {
      var entry = entries_1[_c];
      if (obsSetsOverlap(updatedParts, entry.obsSet)) {
        entry.subscribers.forEach(function(requery) {
          return outQueriesToSignal.add(requery);
        });
      } else if (deleteAffectedCacheEntries) {
        filteredEntries.push(entry);
      }
    }
    if (deleteAffectedCacheEntries)
      updatedEntryLists.push([indexName, filteredEntries]);
  }
  if (deleteAffectedCacheEntries) {
    for (var _d = 0, updatedEntryLists_1 = updatedEntryLists; _d < updatedEntryLists_1.length; _d++) {
      var _e = updatedEntryLists_1[_d], indexName = _e[0], filteredEntries = _e[1];
      tblCache.queries.query[indexName] = filteredEntries;
    }
  }
}
function dexieOpen(db2) {
  var state2 = db2._state;
  var indexedDB2 = db2._deps.indexedDB;
  if (state2.isBeingOpened || db2.idbdb)
    return state2.dbReadyPromise.then(function() {
      return state2.dbOpenError ? rejection(state2.dbOpenError) : db2;
    });
  state2.isBeingOpened = true;
  state2.dbOpenError = null;
  state2.openComplete = false;
  var openCanceller = state2.openCanceller;
  var nativeVerToOpen = Math.round(db2.verno * 10);
  var schemaPatchMode = false;
  function throwIfCancelled() {
    if (state2.openCanceller !== openCanceller)
      throw new exceptions.DatabaseClosed("db.open() was cancelled");
  }
  var resolveDbReady = state2.dbReadyResolve, upgradeTransaction = null, wasCreated = false;
  var tryOpenDB = function() {
    return new DexiePromise(function(resolve, reject) {
      throwIfCancelled();
      if (!indexedDB2)
        throw new exceptions.MissingAPI();
      var dbName = db2.name;
      var req = state2.autoSchema || !nativeVerToOpen ? indexedDB2.open(dbName) : indexedDB2.open(dbName, nativeVerToOpen);
      if (!req)
        throw new exceptions.MissingAPI();
      req.onerror = eventRejectHandler(reject);
      req.onblocked = wrap(db2._fireOnBlocked);
      req.onupgradeneeded = wrap(function(e) {
        upgradeTransaction = req.transaction;
        if (state2.autoSchema && !db2._options.allowEmptyDB) {
          req.onerror = preventDefault;
          upgradeTransaction.abort();
          req.result.close();
          var delreq = indexedDB2.deleteDatabase(dbName);
          delreq.onsuccess = delreq.onerror = wrap(function() {
            reject(new exceptions.NoSuchDatabase("Database ".concat(dbName, " doesnt exist")));
          });
        } else {
          upgradeTransaction.onerror = eventRejectHandler(reject);
          var oldVer = e.oldVersion > Math.pow(2, 62) ? 0 : e.oldVersion;
          wasCreated = oldVer < 1;
          db2.idbdb = req.result;
          if (schemaPatchMode) {
            patchCurrentVersion(db2, upgradeTransaction);
          }
          runUpgraders(db2, oldVer / 10, upgradeTransaction, reject);
        }
      }, reject);
      req.onsuccess = wrap(function() {
        upgradeTransaction = null;
        var idbdb = db2.idbdb = req.result;
        var objectStoreNames = slice(idbdb.objectStoreNames);
        if (objectStoreNames.length > 0)
          try {
            var tmpTrans = idbdb.transaction(safariMultiStoreFix(objectStoreNames), "readonly");
            if (state2.autoSchema)
              readGlobalSchema(db2, idbdb, tmpTrans);
            else {
              adjustToExistingIndexNames(db2, db2._dbSchema, tmpTrans);
              if (!verifyInstalledSchema(db2, tmpTrans) && !schemaPatchMode) {
                console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this.");
                idbdb.close();
                nativeVerToOpen = idbdb.version + 1;
                schemaPatchMode = true;
                return resolve(tryOpenDB());
              }
            }
            generateMiddlewareStacks(db2, tmpTrans);
          } catch (e) {
          }
        connections.add(db2);
        idbdb.onversionchange = wrap(function(ev) {
          state2.vcFired = true;
          db2.on("versionchange").fire(ev);
        });
        idbdb.onclose = wrap(function() {
          db2.close({ disableAutoOpen: false });
        });
        if (wasCreated)
          _onDatabaseCreated(db2._deps, dbName);
        resolve();
      }, reject);
    }).catch(function(err) {
      switch (err === null || err === void 0 ? void 0 : err.name) {
        case "UnknownError":
          if (state2.PR1398_maxLoop > 0) {
            state2.PR1398_maxLoop--;
            console.warn("Dexie: Workaround for Chrome UnknownError on open()");
            return tryOpenDB();
          }
          break;
        case "VersionError":
          if (nativeVerToOpen > 0) {
            nativeVerToOpen = 0;
            return tryOpenDB();
          }
          break;
      }
      return DexiePromise.reject(err);
    });
  };
  var useSafari14Workaround = typeof navigator !== "undefined" && !!indexedDB2 && indexedDB2 === _global.indexedDB;
  return DexiePromise.race([
    openCanceller,
    (useSafari14Workaround ? idbReady() : DexiePromise.resolve()).then(tryOpenDB)
  ]).then(function() {
    throwIfCancelled();
    state2.onReadyBeingFired = [];
    return DexiePromise.resolve(vip(function() {
      return db2.on.ready.fire(db2.vip);
    })).then(function fireRemainders() {
      if (state2.onReadyBeingFired.length > 0) {
        var remainders_1 = state2.onReadyBeingFired.reduce(promisableChain, nop);
        state2.onReadyBeingFired = [];
        return DexiePromise.resolve(vip(function() {
          return remainders_1(db2.vip);
        })).then(fireRemainders);
      }
    });
  }).finally(function() {
    if (state2.openCanceller === openCanceller) {
      state2.onReadyBeingFired = null;
      state2.isBeingOpened = false;
    }
  }).catch(function(err) {
    state2.dbOpenError = err;
    try {
      upgradeTransaction && upgradeTransaction.abort();
    } catch (_a2) {
    }
    if (openCanceller === state2.openCanceller) {
      db2._close();
    }
    return rejection(err);
  }).finally(function() {
    state2.openComplete = true;
    resolveDbReady();
  }).then(function() {
    if (wasCreated) {
      var everything_1 = {};
      db2.tables.forEach(function(table) {
        table.schema.indexes.forEach(function(idx) {
          if (idx.name)
            everything_1["idb://".concat(db2.name, "/").concat(table.name, "/").concat(idx.name)] = new RangeSet(-Infinity, [[[]]]);
        });
        everything_1["idb://".concat(db2.name, "/").concat(table.name, "/")] = everything_1["idb://".concat(db2.name, "/").concat(table.name, "/:dels")] = new RangeSet(-Infinity, [[[]]]);
      });
      globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME).fire(everything_1);
      signalSubscribersNow(everything_1, true);
    }
    return db2;
  });
}
function awaitIterator(iterator) {
  var callNext = function(result) {
    return iterator.next(result);
  }, doThrow = function(error) {
    return iterator.throw(error);
  }, onSuccess = step(callNext), onError = step(doThrow);
  function step(getNext) {
    return function(val) {
      var next = getNext(val), value = next.value;
      return next.done ? value : !value || typeof value.then !== "function" ? isArray(value) ? Promise.all(value).then(onSuccess, onError) : onSuccess(value) : value.then(onSuccess, onError);
    };
  }
  return step(callNext)();
}
function extractTransactionArgs(mode, _tableArgs_, scopeFunc) {
  var i = arguments.length;
  if (i < 2)
    throw new exceptions.InvalidArgument("Too few arguments");
  var args = new Array(i - 1);
  while (--i)
    args[i - 1] = arguments[i];
  scopeFunc = args.pop();
  var tables = flatten(args);
  return [mode, tables, scopeFunc];
}
function enterTransactionScope(db2, mode, storeNames, parentTransaction, scopeFunc) {
  return DexiePromise.resolve().then(function() {
    var transless = PSD.transless || PSD;
    var trans = db2._createTransaction(mode, storeNames, db2._dbSchema, parentTransaction);
    trans.explicit = true;
    var zoneProps = {
      trans,
      transless
    };
    if (parentTransaction) {
      trans.idbtrans = parentTransaction.idbtrans;
    } else {
      try {
        trans.create();
        trans.idbtrans._explicit = true;
        db2._state.PR1398_maxLoop = 3;
      } catch (ex) {
        if (ex.name === errnames.InvalidState && db2.isOpen() && --db2._state.PR1398_maxLoop > 0) {
          console.warn("Dexie: Need to reopen db");
          db2.close({ disableAutoOpen: false });
          return db2.open().then(function() {
            return enterTransactionScope(db2, mode, storeNames, null, scopeFunc);
          });
        }
        return rejection(ex);
      }
    }
    var scopeFuncIsAsync = isAsyncFunction(scopeFunc);
    if (scopeFuncIsAsync) {
      incrementExpectedAwaits();
    }
    var returnValue;
    var promiseFollowed = DexiePromise.follow(function() {
      returnValue = scopeFunc.call(trans, trans);
      if (returnValue) {
        if (scopeFuncIsAsync) {
          var decrementor = decrementExpectedAwaits.bind(null, null);
          returnValue.then(decrementor, decrementor);
        } else if (typeof returnValue.next === "function" && typeof returnValue.throw === "function") {
          returnValue = awaitIterator(returnValue);
        }
      }
    }, zoneProps);
    return (returnValue && typeof returnValue.then === "function" ? DexiePromise.resolve(returnValue).then(function(x) {
      return trans.active ? x : rejection(new exceptions.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"));
    }) : promiseFollowed.then(function() {
      return returnValue;
    })).then(function(x) {
      if (parentTransaction)
        trans._resolve();
      return trans._completion.then(function() {
        return x;
      });
    }).catch(function(e) {
      trans._reject(e);
      return rejection(e);
    });
  });
}
function pad(a, value, count) {
  var result = isArray(a) ? a.slice() : [a];
  for (var i = 0; i < count; ++i)
    result.push(value);
  return result;
}
function createVirtualIndexMiddleware(down) {
  return __assign(__assign({}, down), { table: function(tableName) {
    var table = down.table(tableName);
    var schema = table.schema;
    var indexLookup = /* @__PURE__ */ Object.create(null);
    var allVirtualIndexes = [];
    function addVirtualIndexes(keyPath, keyTail, lowLevelIndex) {
      var keyPathAlias = getKeyPathAlias(keyPath);
      var indexList = indexLookup[keyPathAlias] = indexLookup[keyPathAlias] || [];
      var keyLength = keyPath == null ? 0 : typeof keyPath === "string" ? 1 : keyPath.length;
      var isVirtual = keyTail > 0;
      var virtualIndex = __assign(__assign({}, lowLevelIndex), { name: isVirtual ? "".concat(keyPathAlias, "(virtual-from:").concat(lowLevelIndex.name, ")") : lowLevelIndex.name, lowLevelIndex, isVirtual, keyTail, keyLength, extractKey: getKeyExtractor(keyPath), unique: !isVirtual && lowLevelIndex.unique });
      indexList.push(virtualIndex);
      if (!virtualIndex.isPrimaryKey) {
        allVirtualIndexes.push(virtualIndex);
      }
      if (keyLength > 1) {
        var virtualKeyPath = keyLength === 2 ? keyPath[0] : keyPath.slice(0, keyLength - 1);
        addVirtualIndexes(virtualKeyPath, keyTail + 1, lowLevelIndex);
      }
      indexList.sort(function(a, b) {
        return a.keyTail - b.keyTail;
      });
      return virtualIndex;
    }
    var primaryKey = addVirtualIndexes(schema.primaryKey.keyPath, 0, schema.primaryKey);
    indexLookup[":id"] = [primaryKey];
    for (var _i = 0, _a2 = schema.indexes; _i < _a2.length; _i++) {
      var index = _a2[_i];
      addVirtualIndexes(index.keyPath, 0, index);
    }
    function findBestIndex(keyPath) {
      var result2 = indexLookup[getKeyPathAlias(keyPath)];
      return result2 && result2[0];
    }
    function translateRange(range, keyTail) {
      return {
        type: range.type === 1 ? 2 : range.type,
        lower: pad(range.lower, range.lowerOpen ? down.MAX_KEY : down.MIN_KEY, keyTail),
        lowerOpen: true,
        upper: pad(range.upper, range.upperOpen ? down.MIN_KEY : down.MAX_KEY, keyTail),
        upperOpen: true
      };
    }
    function translateRequest(req) {
      var index2 = req.query.index;
      return index2.isVirtual ? __assign(__assign({}, req), { query: {
        index: index2.lowLevelIndex,
        range: translateRange(req.query.range, index2.keyTail)
      } }) : req;
    }
    var result = __assign(__assign({}, table), { schema: __assign(__assign({}, schema), { primaryKey, indexes: allVirtualIndexes, getIndexByKeyPath: findBestIndex }), count: function(req) {
      return table.count(translateRequest(req));
    }, query: function(req) {
      return table.query(translateRequest(req));
    }, openCursor: function(req) {
      var _a3 = req.query.index, keyTail = _a3.keyTail, isVirtual = _a3.isVirtual, keyLength = _a3.keyLength;
      if (!isVirtual)
        return table.openCursor(req);
      function createVirtualCursor(cursor) {
        function _continue(key) {
          key != null ? cursor.continue(pad(key, req.reverse ? down.MAX_KEY : down.MIN_KEY, keyTail)) : req.unique ? cursor.continue(cursor.key.slice(0, keyLength).concat(req.reverse ? down.MIN_KEY : down.MAX_KEY, keyTail)) : cursor.continue();
        }
        var virtualCursor = Object.create(cursor, {
          continue: { value: _continue },
          continuePrimaryKey: {
            value: function(key, primaryKey2) {
              cursor.continuePrimaryKey(pad(key, down.MAX_KEY, keyTail), primaryKey2);
            }
          },
          primaryKey: {
            get: function() {
              return cursor.primaryKey;
            }
          },
          key: {
            get: function() {
              var key = cursor.key;
              return keyLength === 1 ? key[0] : key.slice(0, keyLength);
            }
          },
          value: {
            get: function() {
              return cursor.value;
            }
          }
        });
        return virtualCursor;
      }
      return table.openCursor(translateRequest(req)).then(function(cursor) {
        return cursor && createVirtualCursor(cursor);
      });
    } });
    return result;
  } });
}
function getObjectDiff(a, b, rv, prfx) {
  rv = rv || {};
  prfx = prfx || "";
  keys(a).forEach(function(prop) {
    if (!hasOwn(b, prop)) {
      rv[prfx + prop] = void 0;
    } else {
      var ap = a[prop], bp = b[prop];
      if (typeof ap === "object" && typeof bp === "object" && ap && bp) {
        var apTypeName = toStringTag(ap);
        var bpTypeName = toStringTag(bp);
        if (apTypeName !== bpTypeName) {
          rv[prfx + prop] = b[prop];
        } else if (apTypeName === "Object") {
          getObjectDiff(ap, bp, rv, prfx + prop + ".");
        } else if (ap !== bp) {
          rv[prfx + prop] = b[prop];
        }
      } else if (ap !== bp)
        rv[prfx + prop] = b[prop];
    }
  });
  keys(b).forEach(function(prop) {
    if (!hasOwn(a, prop)) {
      rv[prfx + prop] = b[prop];
    }
  });
  return rv;
}
function getEffectiveKeys(primaryKey, req) {
  if (req.type === "delete")
    return req.keys;
  return req.keys || req.values.map(primaryKey.extractKey);
}
function getExistingValues(table, req, effectiveKeys) {
  return req.type === "add" ? Promise.resolve([]) : table.getMany({
    trans: req.trans,
    keys: effectiveKeys,
    cache: "immutable"
  });
}
function getFromTransactionCache(keys2, cache2, clone) {
  try {
    if (!cache2)
      return null;
    if (cache2.keys.length < keys2.length)
      return null;
    var result = [];
    for (var i = 0, j = 0; i < cache2.keys.length && j < keys2.length; ++i) {
      if (cmp(cache2.keys[i], keys2[j]) !== 0)
        continue;
      result.push(clone ? deepClone(cache2.values[i]) : cache2.values[i]);
      ++j;
    }
    return result.length === keys2.length ? result : null;
  } catch (_a2) {
    return null;
  }
}
function isCachableContext(ctx, table) {
  return ctx.trans.mode === "readonly" && !!ctx.subscr && !ctx.trans.explicit && ctx.trans.db._options.cache !== "disabled" && !table.schema.primaryKey.outbound;
}
function isCachableRequest(type2, req) {
  switch (type2) {
    case "query":
      return req.values && !req.unique;
    case "get":
      return false;
    case "getMany":
      return false;
    case "count":
      return false;
    case "openCursor":
      return false;
  }
}
function trackAffectedIndexes(getRangeSet, schema, oldObjs, newObjs) {
  function addAffectedIndex(ix) {
    var rangeSet = getRangeSet(ix.name || "");
    function extractKey(obj) {
      return obj != null ? ix.extractKey(obj) : null;
    }
    var addKeyOrKeys = function(key) {
      return ix.multiEntry && isArray(key) ? key.forEach(function(key2) {
        return rangeSet.addKey(key2);
      }) : rangeSet.addKey(key);
    };
    (oldObjs || newObjs).forEach(function(_, i) {
      var oldKey = oldObjs && extractKey(oldObjs[i]);
      var newKey = newObjs && extractKey(newObjs[i]);
      if (cmp(oldKey, newKey) !== 0) {
        if (oldKey != null)
          addKeyOrKeys(oldKey);
        if (newKey != null)
          addKeyOrKeys(newKey);
      }
    });
  }
  schema.indexes.forEach(addAffectedIndex);
}
function adjustOptimisticFromFailures(tblCache, req, res) {
  if (res.numFailures === 0)
    return req;
  if (req.type === "deleteRange") {
    return null;
  }
  var numBulkOps = req.keys ? req.keys.length : "values" in req && req.values ? req.values.length : 1;
  if (res.numFailures === numBulkOps) {
    return null;
  }
  var clone = __assign({}, req);
  if (isArray(clone.keys)) {
    clone.keys = clone.keys.filter(function(_, i) {
      return !(i in res.failures);
    });
  }
  if ("values" in clone && isArray(clone.values)) {
    clone.values = clone.values.filter(function(_, i) {
      return !(i in res.failures);
    });
  }
  return clone;
}
function isAboveLower(key, range) {
  return range.lower === void 0 ? true : range.lowerOpen ? cmp(key, range.lower) > 0 : cmp(key, range.lower) >= 0;
}
function isBelowUpper(key, range) {
  return range.upper === void 0 ? true : range.upperOpen ? cmp(key, range.upper) < 0 : cmp(key, range.upper) <= 0;
}
function isWithinRange(key, range) {
  return isAboveLower(key, range) && isBelowUpper(key, range);
}
function applyOptimisticOps(result, req, ops, table, cacheEntry, immutable) {
  if (!ops || ops.length === 0)
    return result;
  var index = req.query.index;
  var multiEntry = index.multiEntry;
  var queryRange = req.query.range;
  var primaryKey = table.schema.primaryKey;
  var extractPrimKey = primaryKey.extractKey;
  var extractIndex = index.extractKey;
  var extractLowLevelIndex = (index.lowLevelIndex || index).extractKey;
  var finalResult = ops.reduce(function(result2, op) {
    var modifedResult = result2;
    var includedValues = [];
    if (op.type === "add" || op.type === "put") {
      var includedPKs = new RangeSet();
      for (var i = op.values.length - 1; i >= 0; --i) {
        var value = op.values[i];
        var pk = extractPrimKey(value);
        if (includedPKs.hasKey(pk))
          continue;
        var key = extractIndex(value);
        if (multiEntry && isArray(key) ? key.some(function(k) {
          return isWithinRange(k, queryRange);
        }) : isWithinRange(key, queryRange)) {
          includedPKs.addKey(pk);
          includedValues.push(value);
        }
      }
    }
    switch (op.type) {
      case "add": {
        var existingKeys_1 = new RangeSet().addKeys(req.values ? result2.map(function(v) {
          return extractPrimKey(v);
        }) : result2);
        modifedResult = result2.concat(req.values ? includedValues.filter(function(v) {
          var key2 = extractPrimKey(v);
          if (existingKeys_1.hasKey(key2))
            return false;
          existingKeys_1.addKey(key2);
          return true;
        }) : includedValues.map(function(v) {
          return extractPrimKey(v);
        }).filter(function(k) {
          if (existingKeys_1.hasKey(k))
            return false;
          existingKeys_1.addKey(k);
          return true;
        }));
        break;
      }
      case "put": {
        var keySet_1 = new RangeSet().addKeys(op.values.map(function(v) {
          return extractPrimKey(v);
        }));
        modifedResult = result2.filter(
          function(item) {
            return !keySet_1.hasKey(req.values ? extractPrimKey(item) : item);
          }
        ).concat(
          req.values ? includedValues : includedValues.map(function(v) {
            return extractPrimKey(v);
          })
        );
        break;
      }
      case "delete":
        var keysToDelete_1 = new RangeSet().addKeys(op.keys);
        modifedResult = result2.filter(function(item) {
          return !keysToDelete_1.hasKey(req.values ? extractPrimKey(item) : item);
        });
        break;
      case "deleteRange":
        var range_1 = op.range;
        modifedResult = result2.filter(function(item) {
          return !isWithinRange(extractPrimKey(item), range_1);
        });
        break;
    }
    return modifedResult;
  }, result);
  if (finalResult === result)
    return result;
  var sorter = function(a, b) {
    return cmp(extractLowLevelIndex(a), extractLowLevelIndex(b)) || cmp(extractPrimKey(a), extractPrimKey(b));
  };
  finalResult.sort(req.direction === "prev" || req.direction === "prevunique" ? function(a, b) {
    return sorter(b, a);
  } : sorter);
  if (req.limit && req.limit < Infinity) {
    if (finalResult.length > req.limit) {
      finalResult.length = req.limit;
    } else if (result.length === req.limit && finalResult.length < req.limit) {
      cacheEntry.dirty = true;
    }
  }
  return immutable ? Object.freeze(finalResult) : finalResult;
}
function areRangesEqual(r1, r2) {
  return cmp(r1.lower, r2.lower) === 0 && cmp(r1.upper, r2.upper) === 0 && !!r1.lowerOpen === !!r2.lowerOpen && !!r1.upperOpen === !!r2.upperOpen;
}
function compareLowers(lower1, lower2, lowerOpen1, lowerOpen2) {
  if (lower1 === void 0)
    return lower2 !== void 0 ? -1 : 0;
  if (lower2 === void 0)
    return 1;
  var c = cmp(lower1, lower2);
  if (c === 0) {
    if (lowerOpen1 && lowerOpen2)
      return 0;
    if (lowerOpen1)
      return 1;
    if (lowerOpen2)
      return -1;
  }
  return c;
}
function compareUppers(upper1, upper2, upperOpen1, upperOpen2) {
  if (upper1 === void 0)
    return upper2 !== void 0 ? 1 : 0;
  if (upper2 === void 0)
    return -1;
  var c = cmp(upper1, upper2);
  if (c === 0) {
    if (upperOpen1 && upperOpen2)
      return 0;
    if (upperOpen1)
      return -1;
    if (upperOpen2)
      return 1;
  }
  return c;
}
function isSuperRange(r1, r2) {
  return compareLowers(r1.lower, r2.lower, r1.lowerOpen, r2.lowerOpen) <= 0 && compareUppers(r1.upper, r2.upper, r1.upperOpen, r2.upperOpen) >= 0;
}
function findCompatibleQuery(dbName, tableName, type2, req) {
  var _a2;
  var tblCache = cache["idb://".concat(dbName, "/").concat(tableName)];
  if (!tblCache)
    return [];
  var queries = tblCache.queries[type2];
  if (!queries)
    return [null, false, tblCache, null];
  var indexName = req.query ? req.query.index.name : null;
  var entries = queries[indexName || ""];
  if (!entries)
    return [null, false, tblCache, null];
  switch (type2) {
    case "query":
      var reqDirection_1 = (_a2 = req.direction) !== null && _a2 !== void 0 ? _a2 : "next";
      var equalEntry = entries.find(function(entry) {
        var _a3;
        return entry.req.limit === req.limit && entry.req.values === req.values && ((_a3 = entry.req.direction) !== null && _a3 !== void 0 ? _a3 : "next") === reqDirection_1 && areRangesEqual(entry.req.query.range, req.query.range);
      });
      if (equalEntry)
        return [
          equalEntry,
          true,
          tblCache,
          entries
        ];
      var superEntry = entries.find(function(entry) {
        var _a3;
        var limit = "limit" in entry.req ? entry.req.limit : Infinity;
        return limit >= req.limit && ((_a3 = entry.req.direction) !== null && _a3 !== void 0 ? _a3 : "next") === reqDirection_1 && (req.values ? entry.req.values : true) && isSuperRange(entry.req.query.range, req.query.range);
      });
      return [superEntry, false, tblCache, entries];
    case "count":
      var countQuery = entries.find(function(entry) {
        return areRangesEqual(entry.req.query.range, req.query.range);
      });
      return [countQuery, !!countQuery, tblCache, entries];
  }
}
function subscribeToCacheEntry(cacheEntry, container, requery, signal) {
  cacheEntry.subscribers.add(requery);
  signal.addEventListener("abort", function() {
    cacheEntry.subscribers.delete(requery);
    if (cacheEntry.subscribers.size === 0) {
      enqueForDeletion(cacheEntry, container);
    }
  });
}
function enqueForDeletion(cacheEntry, container) {
  setTimeout(function() {
    if (cacheEntry.subscribers.size === 0) {
      delArrayItem(container, cacheEntry);
    }
  }, 3e3);
}
function vipify(target, vipDb) {
  return new Proxy(target, {
    get: function(target2, prop, receiver) {
      if (prop === "db")
        return vipDb;
      return Reflect.get(target2, prop, receiver);
    }
  });
}
function liveQuery(querier) {
  var hasValue = false;
  var currentValue;
  var observable = new Observable(function(observer) {
    var scopeFuncIsAsync = isAsyncFunction(querier);
    function execute(ctx) {
      var wasRootExec = beginMicroTickScope();
      try {
        if (scopeFuncIsAsync) {
          incrementExpectedAwaits();
        }
        var rv = newScope(querier, ctx);
        if (scopeFuncIsAsync) {
          rv = rv.finally(decrementExpectedAwaits);
        }
        return rv;
      } finally {
        wasRootExec && endMicroTickScope();
      }
    }
    var closed = false;
    var abortController;
    var accumMuts = {};
    var currentObs = {};
    var subscription = {
      get closed() {
        return closed;
      },
      unsubscribe: function() {
        if (closed)
          return;
        closed = true;
        if (abortController)
          abortController.abort();
        if (startedListening)
          globalEvents.storagemutated.unsubscribe(mutationListener);
      }
    };
    observer.start && observer.start(subscription);
    var startedListening = false;
    var doQuery = function() {
      return execInGlobalContext(_doQuery);
    };
    function shouldNotify() {
      return obsSetsOverlap(currentObs, accumMuts);
    }
    var mutationListener = function(parts) {
      extendObservabilitySet(accumMuts, parts);
      if (shouldNotify()) {
        doQuery();
      }
    };
    var _doQuery = function() {
      if (closed || !domDeps.indexedDB) {
        return;
      }
      accumMuts = {};
      var subscr = {};
      if (abortController)
        abortController.abort();
      abortController = new AbortController();
      var ctx = {
        subscr,
        signal: abortController.signal,
        requery: doQuery,
        querier,
        trans: null
      };
      var ret = execute(ctx);
      if (!startedListening) {
        globalEvents.storagemutated.subscribe(mutationListener);
        startedListening = true;
      }
      Promise.resolve(ret).then(function(result) {
        hasValue = true;
        currentValue = result;
        if (closed || ctx.signal.aborted) {
          return;
        }
        if (shouldNotify()) {
          doQuery();
        } else {
          currentObs = subscr;
          if (shouldNotify()) {
            doQuery();
          } else {
            accumMuts = {};
            execInGlobalContext(function() {
              return !closed && observer.next && observer.next(result);
            });
          }
        }
      }, function(err) {
        if (closed || ctx.signal.aborted) {
          return;
        }
        hasValue = false;
        if (!["DatabaseClosedError", "AbortError"].includes(err === null || err === void 0 ? void 0 : err.name)) {
          if (!closed)
            execInGlobalContext(function() {
              if (closed)
                return;
              observer.error && observer.error(err);
            });
        }
      });
    };
    setTimeout(doQuery, 0);
    return subscription;
  });
  observable.hasValue = function() {
    return hasValue;
  };
  observable.getValue = function() {
    return currentValue;
  };
  return observable;
}
function propagateLocally(updateParts) {
  var wasMe = propagatingLocally;
  try {
    propagatingLocally = true;
    globalEvents.storagemutated.fire(updateParts);
    signalSubscribersNow(updateParts, true);
  } finally {
    propagatingLocally = wasMe;
  }
}
var extendStatics, __assign, _global, keys, isArray, getProto, _hasOwn, defineProperty, getOwnPropertyDescriptor, _slice, concat, intrinsicTypeNames, intrinsicTypes, circularRefs, toString, iteratorSymbol, getIteratorOf, NO_CHAR_ARRAY, isAsyncFunction, dexieErrorNames, idbDomErrorNames, errorList, defaultTexts, errnames, BaseException, exceptions, exceptionMap, fullNameExceptions, debug, INTERNAL, ZONE_ECHO_LIMIT, _a$1, resolvedNativePromise, nativePromiseProto, resolvedGlobalPromise, nativePromiseThen, NativePromise, patchGlobalPromise, asap, isOutsideMicroTick, needsNewPhysicalTick, unhandledErrors, rejectingErrors, rejectionMapper, globalPSD, PSD, microtickQueue, numScheduledCalls, tickFinalizers, thenProp, task, taskCounter, zoneStack, zoneEchoes, totalEchoes, zone_id_counter, rejection, DEXIE_VERSION, maxString, minKey, INVALID_KEY_ARGUMENT, STRING_EXPECTED, DEFAULT_MAX_CONNECTIONS, DBNAMES_DB, READONLY, READWRITE, AnyRange, PropModification, Table, Collection, deleteCallback, WhereClause, DEXIE_STORAGE_MUTATED_EVENT_NAME, STORAGE_MUTATED_DOM_EVENT_NAME, globalEvents, Transaction, getMaxKey, _id_counter, Version, connections, _a, RangeSet, cache, unsignaledParts, isTaskEnqueued, virtualIndexMiddleware, hooksMiddleware, cacheExistingValuesMiddleware, observabilityMiddleware, cacheMiddleware, Dexie$1, symbolObservable, Observable, domDeps, Dexie, propagatingLocally, bc, createBC;
var init_dexie_module = __esm({
  "../../../tmp/meuauto-ixEGPR/vendor/dexie.module.js"() {
    extendStatics = function(d, b) {
      extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
        d2.__proto__ = b2;
      } || function(d2, b2) {
        for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
      };
      return extendStatics(d, b);
    };
    __assign = function() {
      __assign = Object.assign || function __assign2(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];
          for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
        }
        return t;
      };
      return __assign.apply(this, arguments);
    };
    _global = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global;
    keys = Object.keys;
    isArray = Array.isArray;
    if (typeof Promise !== "undefined" && !_global.Promise) {
      _global.Promise = Promise;
    }
    getProto = Object.getPrototypeOf;
    _hasOwn = {}.hasOwnProperty;
    defineProperty = Object.defineProperty;
    getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
    _slice = [].slice;
    concat = [].concat;
    intrinsicTypeNames = "BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(flatten([8, 16, 32, 64].map(function(num8) {
      return ["Int", "Uint", "Float"].map(function(t) {
        return t + num8 + "Array";
      });
    }))).filter(function(t) {
      return _global[t];
    });
    intrinsicTypes = new Set(intrinsicTypeNames.map(function(t) {
      return _global[t];
    }));
    circularRefs = null;
    toString = {}.toString;
    iteratorSymbol = typeof Symbol !== "undefined" ? Symbol.iterator : "@@iterator";
    getIteratorOf = typeof iteratorSymbol === "symbol" ? function(x) {
      var i;
      return x != null && (i = x[iteratorSymbol]) && i.apply(x);
    } : function() {
      return null;
    };
    NO_CHAR_ARRAY = {};
    isAsyncFunction = typeof Symbol !== "undefined" ? function(fn) {
      return fn[Symbol.toStringTag] === "AsyncFunction";
    } : function() {
      return false;
    };
    dexieErrorNames = [
      "Modify",
      "Bulk",
      "OpenFailed",
      "VersionChange",
      "Schema",
      "Upgrade",
      "InvalidTable",
      "MissingAPI",
      "NoSuchDatabase",
      "InvalidArgument",
      "SubTransaction",
      "Unsupported",
      "Internal",
      "DatabaseClosed",
      "PrematureCommit",
      "ForeignAwait"
    ];
    idbDomErrorNames = [
      "Unknown",
      "Constraint",
      "Data",
      "TransactionInactive",
      "ReadOnly",
      "Version",
      "NotFound",
      "InvalidState",
      "InvalidAccess",
      "Abort",
      "Timeout",
      "QuotaExceeded",
      "Syntax",
      "DataClone"
    ];
    errorList = dexieErrorNames.concat(idbDomErrorNames);
    defaultTexts = {
      VersionChanged: "Database version changed by other database connection",
      DatabaseClosed: "Database has been closed",
      Abort: "Transaction aborted",
      TransactionInactive: "Transaction has already completed or failed",
      MissingAPI: "IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"
    };
    derive(DexieError).from(Error).extend({
      toString: function() {
        return this.name + ": " + this.message;
      }
    });
    derive(ModifyError).from(DexieError);
    derive(BulkError).from(DexieError);
    errnames = errorList.reduce(function(obj, name) {
      return obj[name] = name + "Error", obj;
    }, {});
    BaseException = DexieError;
    exceptions = errorList.reduce(function(obj, name) {
      var fullName = name + "Error";
      function DexieError2(msgOrInner, inner) {
        this.name = fullName;
        if (!msgOrInner) {
          this.message = defaultTexts[name] || fullName;
          this.inner = null;
        } else if (typeof msgOrInner === "string") {
          this.message = "".concat(msgOrInner).concat(!inner ? "" : "\n " + inner);
          this.inner = inner || null;
        } else if (typeof msgOrInner === "object") {
          this.message = "".concat(msgOrInner.name, " ").concat(msgOrInner.message);
          this.inner = msgOrInner;
        }
      }
      derive(DexieError2).from(BaseException);
      obj[name] = DexieError2;
      return obj;
    }, {});
    exceptions.Syntax = SyntaxError;
    exceptions.Type = TypeError;
    exceptions.Range = RangeError;
    exceptionMap = idbDomErrorNames.reduce(function(obj, name) {
      obj[name + "Error"] = exceptions[name];
      return obj;
    }, {});
    fullNameExceptions = errorList.reduce(function(obj, name) {
      if (["Syntax", "Type", "Range"].indexOf(name) === -1)
        obj[name + "Error"] = exceptions[name];
      return obj;
    }, {});
    fullNameExceptions.ModifyError = ModifyError;
    fullNameExceptions.DexieError = DexieError;
    fullNameExceptions.BulkError = BulkError;
    debug = typeof location !== "undefined" && /^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);
    INTERNAL = {};
    ZONE_ECHO_LIMIT = 100;
    _a$1 = typeof Promise === "undefined" ? [] : (function() {
      var globalP = Promise.resolve();
      if (typeof crypto === "undefined" || !crypto.subtle)
        return [globalP, getProto(globalP), globalP];
      var nativeP = crypto.subtle.digest("SHA-512", new Uint8Array([0]));
      return [nativeP, getProto(nativeP), globalP];
    })();
    resolvedNativePromise = _a$1[0];
    nativePromiseProto = _a$1[1];
    resolvedGlobalPromise = _a$1[2];
    nativePromiseThen = nativePromiseProto && nativePromiseProto.then;
    NativePromise = resolvedNativePromise && resolvedNativePromise.constructor;
    patchGlobalPromise = !!resolvedGlobalPromise;
    asap = function(callback, args) {
      microtickQueue.push([callback, args]);
      if (needsNewPhysicalTick) {
        schedulePhysicalTick();
        needsNewPhysicalTick = false;
      }
    };
    isOutsideMicroTick = true;
    needsNewPhysicalTick = true;
    unhandledErrors = [];
    rejectingErrors = [];
    rejectionMapper = mirror;
    globalPSD = {
      id: "global",
      global: true,
      ref: 0,
      unhandleds: [],
      onunhandled: nop,
      pgp: false,
      env: {},
      finalize: nop
    };
    PSD = globalPSD;
    microtickQueue = [];
    numScheduledCalls = 0;
    tickFinalizers = [];
    thenProp = {
      get: function() {
        var psd = PSD, microTaskId = totalEchoes;
        function then(onFulfilled, onRejected) {
          var _this = this;
          var possibleAwait = !psd.global && (psd !== PSD || microTaskId !== totalEchoes);
          var cleanup = possibleAwait && !decrementExpectedAwaits();
          var rv = new DexiePromise(function(resolve, reject) {
            propagateToListener(_this, new Listener(nativeAwaitCompatibleWrap(onFulfilled, psd, possibleAwait, cleanup), nativeAwaitCompatibleWrap(onRejected, psd, possibleAwait, cleanup), resolve, reject, psd));
          });
          if (this._consoleTask)
            rv._consoleTask = this._consoleTask;
          return rv;
        }
        then.prototype = INTERNAL;
        return then;
      },
      set: function(value) {
        setProp(this, "then", value && value.prototype === INTERNAL ? thenProp : {
          get: function() {
            return value;
          },
          set: thenProp.set
        });
      }
    };
    props(DexiePromise.prototype, {
      then: thenProp,
      _then: function(onFulfilled, onRejected) {
        propagateToListener(this, new Listener(null, null, onFulfilled, onRejected, PSD));
      },
      catch: function(onRejected) {
        if (arguments.length === 1)
          return this.then(null, onRejected);
        var type2 = arguments[0], handler = arguments[1];
        return typeof type2 === "function" ? this.then(null, function(err) {
          return err instanceof type2 ? handler(err) : PromiseReject(err);
        }) : this.then(null, function(err) {
          return err && err.name === type2 ? handler(err) : PromiseReject(err);
        });
      },
      finally: function(onFinally) {
        return this.then(function(value) {
          return DexiePromise.resolve(onFinally()).then(function() {
            return value;
          });
        }, function(err) {
          return DexiePromise.resolve(onFinally()).then(function() {
            return PromiseReject(err);
          });
        });
      },
      timeout: function(ms, msg) {
        var _this = this;
        return ms < Infinity ? new DexiePromise(function(resolve, reject) {
          var handle = setTimeout(function() {
            return reject(new exceptions.Timeout(msg));
          }, ms);
          _this.then(resolve, reject).finally(clearTimeout.bind(null, handle));
        }) : this;
      }
    });
    if (typeof Symbol !== "undefined" && Symbol.toStringTag)
      setProp(DexiePromise.prototype, Symbol.toStringTag, "Dexie.Promise");
    globalPSD.env = snapShot();
    props(DexiePromise, {
      all: function() {
        var values = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
        return new DexiePromise(function(resolve, reject) {
          if (values.length === 0)
            resolve([]);
          var remaining = values.length;
          values.forEach(function(a, i) {
            return DexiePromise.resolve(a).then(function(x) {
              values[i] = x;
              if (!--remaining)
                resolve(values);
            }, reject);
          });
        });
      },
      resolve: function(value) {
        if (value instanceof DexiePromise)
          return value;
        if (value && typeof value.then === "function")
          return new DexiePromise(function(resolve, reject) {
            value.then(resolve, reject);
          });
        var rv = new DexiePromise(INTERNAL, true, value);
        return rv;
      },
      reject: PromiseReject,
      race: function() {
        var values = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
        return new DexiePromise(function(resolve, reject) {
          values.map(function(value) {
            return DexiePromise.resolve(value).then(resolve, reject);
          });
        });
      },
      PSD: {
        get: function() {
          return PSD;
        },
        set: function(value) {
          return PSD = value;
        }
      },
      totalEchoes: { get: function() {
        return totalEchoes;
      } },
      newPSD: newScope,
      usePSD,
      scheduler: {
        get: function() {
          return asap;
        },
        set: function(value) {
          asap = value;
        }
      },
      rejectionMapper: {
        get: function() {
          return rejectionMapper;
        },
        set: function(value) {
          rejectionMapper = value;
        }
      },
      follow: function(fn, zoneProps) {
        return new DexiePromise(function(resolve, reject) {
          return newScope(function(resolve2, reject2) {
            var psd = PSD;
            psd.unhandleds = [];
            psd.onunhandled = reject2;
            psd.finalize = callBoth(function() {
              var _this = this;
              run_at_end_of_this_or_next_physical_tick(function() {
                _this.unhandleds.length === 0 ? resolve2() : reject2(_this.unhandleds[0]);
              });
            }, psd.finalize);
            fn();
          }, zoneProps, resolve, reject);
        });
      }
    });
    if (NativePromise) {
      if (NativePromise.allSettled)
        setProp(DexiePromise, "allSettled", function() {
          var possiblePromises = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
          return new DexiePromise(function(resolve) {
            if (possiblePromises.length === 0)
              resolve([]);
            var remaining = possiblePromises.length;
            var results = new Array(remaining);
            possiblePromises.forEach(function(p, i) {
              return DexiePromise.resolve(p).then(function(value) {
                return results[i] = { status: "fulfilled", value };
              }, function(reason) {
                return results[i] = { status: "rejected", reason };
              }).then(function() {
                return --remaining || resolve(results);
              });
            });
          });
        });
      if (NativePromise.any && typeof AggregateError !== "undefined")
        setProp(DexiePromise, "any", function() {
          var possiblePromises = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
          return new DexiePromise(function(resolve, reject) {
            if (possiblePromises.length === 0)
              reject(new AggregateError([]));
            var remaining = possiblePromises.length;
            var failures = new Array(remaining);
            possiblePromises.forEach(function(p, i) {
              return DexiePromise.resolve(p).then(function(value) {
                return resolve(value);
              }, function(failure) {
                failures[i] = failure;
                if (!--remaining)
                  reject(new AggregateError(failures));
              });
            });
          });
        });
      if (NativePromise.withResolvers)
        DexiePromise.withResolvers = NativePromise.withResolvers;
    }
    task = { awaits: 0, echoes: 0, id: 0 };
    taskCounter = 0;
    zoneStack = [];
    zoneEchoes = 0;
    totalEchoes = 0;
    zone_id_counter = 0;
    if (("" + nativePromiseThen).indexOf("[native code]") === -1) {
      incrementExpectedAwaits = decrementExpectedAwaits = nop;
    }
    rejection = DexiePromise.reject;
    DEXIE_VERSION = "4.4.7";
    maxString = String.fromCharCode(65535);
    minKey = -Infinity;
    INVALID_KEY_ARGUMENT = "Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.";
    STRING_EXPECTED = "String expected.";
    DEFAULT_MAX_CONNECTIONS = 1e3;
    DBNAMES_DB = "__dbnames";
    READONLY = "readonly";
    READWRITE = "readwrite";
    AnyRange = {
      type: 3,
      lower: -Infinity,
      lowerOpen: false,
      upper: [[]],
      upperOpen: false
    };
    PropModification = (function() {
      function PropModification2(spec) {
        this["@@propmod"] = spec;
      }
      PropModification2.prototype.execute = function(value) {
        var _a2;
        var spec = this["@@propmod"];
        if (spec.add !== void 0) {
          var term = spec.add;
          if (isArray(term)) {
            return __spreadArray(__spreadArray([], isArray(value) ? value : [], true), term, true).sort();
          }
          if (typeof term === "number")
            return (Number(value) || 0) + term;
          if (typeof term === "bigint") {
            try {
              return BigInt(value) + term;
            } catch (_b) {
              return BigInt(0) + term;
            }
          }
          throw new TypeError("Invalid term ".concat(term));
        }
        if (spec.remove !== void 0) {
          var subtrahend_1 = spec.remove;
          if (isArray(subtrahend_1)) {
            return isArray(value) ? value.filter(function(item) {
              return !subtrahend_1.includes(item);
            }).sort() : [];
          }
          if (typeof subtrahend_1 === "number")
            return Number(value) - subtrahend_1;
          if (typeof subtrahend_1 === "bigint") {
            try {
              return BigInt(value) - subtrahend_1;
            } catch (_c) {
              return BigInt(0) - subtrahend_1;
            }
          }
          throw new TypeError("Invalid subtrahend ".concat(subtrahend_1));
        }
        var prefixToReplace = (_a2 = spec.replacePrefix) === null || _a2 === void 0 ? void 0 : _a2[0];
        if (prefixToReplace && typeof value === "string" && value.startsWith(prefixToReplace)) {
          return spec.replacePrefix[1] + value.substring(prefixToReplace.length);
        }
        return value;
      };
      return PropModification2;
    })();
    Table = (function() {
      function Table2() {
      }
      Table2.prototype._trans = function(mode, fn, writeLocked) {
        var trans = this._tx || PSD.trans;
        var tableName = this.name;
        var task2 = debug && typeof console !== "undefined" && console.createTask && console.createTask("Dexie: ".concat(mode === "readonly" ? "read" : "write", " ").concat(this.name));
        function checkTableInTransaction(resolve, reject, trans2) {
          if (!trans2.schema[tableName])
            throw new exceptions.NotFound("Table " + tableName + " not part of transaction");
          return fn(trans2.idbtrans, trans2);
        }
        var wasRootExec = beginMicroTickScope();
        try {
          var p = trans && trans.db._novip === this.db._novip ? trans === PSD.trans ? trans._promise(mode, checkTableInTransaction, writeLocked) : newScope(function() {
            return trans._promise(mode, checkTableInTransaction, writeLocked);
          }, { trans, transless: PSD.transless || PSD }) : tempTransaction(this.db, mode, [this.name], checkTableInTransaction);
          if (task2) {
            p._consoleTask = task2;
            p = p.catch(function(err) {
              console.trace(err);
              return rejection(err);
            });
          }
          return p;
        } finally {
          if (wasRootExec)
            endMicroTickScope();
        }
      };
      Table2.prototype.get = function(keyOrCrit, cb) {
        var _this = this;
        if (keyOrCrit && keyOrCrit.constructor === Object)
          return this.where(keyOrCrit).first(cb);
        if (keyOrCrit == null)
          return rejection(new exceptions.Type("Invalid argument to Table.get()"));
        return this._trans("readonly", function(trans) {
          return _this.core.get({ trans, key: keyOrCrit }).then(function(res) {
            return _this.hook.reading.fire(res);
          });
        }).then(cb);
      };
      Table2.prototype.where = function(indexOrCrit) {
        if (typeof indexOrCrit === "string")
          return new this.db.WhereClause(this, indexOrCrit);
        if (isArray(indexOrCrit))
          return new this.db.WhereClause(this, "[".concat(indexOrCrit.join("+"), "]"));
        var keyPaths = keys(indexOrCrit);
        if (keyPaths.length === 1)
          return this.where(keyPaths[0]).equals(indexOrCrit[keyPaths[0]]);
        var compoundIndex = this.schema.indexes.concat(this.schema.primKey).filter(function(ix) {
          if (ix.compound && keyPaths.every(function(keyPath) {
            return ix.keyPath.indexOf(keyPath) >= 0;
          })) {
            for (var i = 0; i < keyPaths.length; ++i) {
              if (keyPaths.indexOf(ix.keyPath[i]) === -1)
                return false;
            }
            return true;
          }
          return false;
        }).sort(function(a, b) {
          return a.keyPath.length - b.keyPath.length;
        })[0];
        if (compoundIndex && this.db._maxKey !== maxString) {
          var keyPathsInValidOrder = compoundIndex.keyPath.slice(0, keyPaths.length);
          return this.where(keyPathsInValidOrder).equals(keyPathsInValidOrder.map(function(kp) {
            return indexOrCrit[kp];
          }));
        }
        if (!compoundIndex && debug)
          console.warn("The query ".concat(JSON.stringify(indexOrCrit), " on ").concat(this.name, " would benefit from a ") + "compound index [".concat(keyPaths.join("+"), "]"));
        var idxByName = this.schema.idxByName;
        function equals(a, b) {
          return cmp(a, b) === 0;
        }
        var _a2 = keyPaths.reduce(function(_a3, keyPath) {
          var prevIndex = _a3[0], prevFilterFn = _a3[1];
          var index = idxByName[keyPath];
          var value = indexOrCrit[keyPath];
          return [
            prevIndex || index,
            prevIndex || !index ? combine(prevFilterFn, index && index.multi ? function(x) {
              var prop = getByKeyPath(x, keyPath);
              return isArray(prop) && prop.some(function(item) {
                return equals(value, item);
              });
            } : function(x) {
              return equals(value, getByKeyPath(x, keyPath));
            }) : prevFilterFn
          ];
        }, [null, null]), idx = _a2[0], filterFunction = _a2[1];
        return idx ? this.where(idx.name).equals(indexOrCrit[idx.keyPath]).filter(filterFunction) : compoundIndex ? this.filter(filterFunction) : this.where(keyPaths).equals("");
      };
      Table2.prototype.filter = function(filterFunction) {
        return this.toCollection().and(filterFunction);
      };
      Table2.prototype.count = function(thenShortcut) {
        return this.toCollection().count(thenShortcut);
      };
      Table2.prototype.offset = function(offset) {
        return this.toCollection().offset(offset);
      };
      Table2.prototype.limit = function(numRows) {
        return this.toCollection().limit(numRows);
      };
      Table2.prototype.each = function(callback) {
        return this.toCollection().each(callback);
      };
      Table2.prototype.toArray = function(thenShortcut) {
        return this.toCollection().toArray(thenShortcut);
      };
      Table2.prototype.toCollection = function() {
        return new this.db.Collection(new this.db.WhereClause(this));
      };
      Table2.prototype.orderBy = function(index) {
        return new this.db.Collection(new this.db.WhereClause(this, isArray(index) ? "[".concat(index.join("+"), "]") : index));
      };
      Table2.prototype.reverse = function() {
        return this.toCollection().reverse();
      };
      Table2.prototype.mapToClass = function(constructor) {
        var _a2 = this, db2 = _a2.db, tableName = _a2.name;
        this.schema.mappedClass = constructor;
        if (constructor.prototype instanceof Entity) {
          constructor = (function(_super) {
            __extends(class_1, _super);
            function class_1() {
              return _super !== null && _super.apply(this, arguments) || this;
            }
            Object.defineProperty(class_1.prototype, "db", {
              get: function() {
                return db2;
              },
              enumerable: false,
              configurable: true
            });
            class_1.prototype.table = function() {
              return tableName;
            };
            return class_1;
          })(constructor);
        }
        var inheritedProps = /* @__PURE__ */ new Set();
        for (var proto = constructor.prototype; proto; proto = getProto(proto)) {
          Object.getOwnPropertyNames(proto).forEach(function(propName) {
            return inheritedProps.add(propName);
          });
        }
        var readHook = function(obj) {
          if (!obj)
            return obj;
          var res = Object.create(constructor.prototype);
          for (var m in obj)
            if (!inheritedProps.has(m))
              try {
                res[m] = obj[m];
              } catch (_) {
              }
          return res;
        };
        if (this.schema.readHook) {
          this.hook.reading.unsubscribe(this.schema.readHook);
        }
        this.schema.readHook = readHook;
        this.hook("reading", readHook);
        return constructor;
      };
      Table2.prototype.defineClass = function() {
        function Class(content) {
          extend(this, content);
        }
        return this.mapToClass(Class);
      };
      Table2.prototype.add = function(obj, key) {
        var _this = this;
        var _a2 = this.schema.primKey, auto = _a2.auto, keyPath = _a2.keyPath;
        var objToAdd = obj;
        if (keyPath && auto) {
          objToAdd = workaroundForUndefinedPrimKey(keyPath)(obj);
        }
        return this._trans("readwrite", function(trans) {
          return _this.core.mutate({
            trans,
            type: "add",
            keys: key != null ? [key] : null,
            values: [objToAdd]
          });
        }).then(function(res) {
          return res.numFailures ? DexiePromise.reject(res.failures[0]) : res.lastResult;
        }).then(function(lastResult) {
          if (keyPath) {
            try {
              setByKeyPath(obj, keyPath, lastResult);
            } catch (_) {
            }
          }
          return lastResult;
        });
      };
      Table2.prototype.upsert = function(key, modifications) {
        var _this = this;
        var keyPath = this.schema.primKey.keyPath;
        return this._trans("readwrite", function(trans) {
          return _this.core.get({ trans, key }).then(function(existing) {
            var obj = existing !== null && existing !== void 0 ? existing : {};
            applyUpdateSpec(obj, modifications);
            if (keyPath)
              setByKeyPath(obj, keyPath, key);
            return _this.core.mutate({
              trans,
              type: "put",
              values: [obj],
              keys: [key],
              upsert: true,
              updates: { keys: [key], changeSpecs: [modifications] }
            }).then(function(res) {
              return res.numFailures ? DexiePromise.reject(res.failures[0]) : !!existing;
            });
          });
        });
      };
      Table2.prototype.update = function(keyOrObject, modifications) {
        if (typeof keyOrObject === "object" && !isArray(keyOrObject)) {
          var key = getByKeyPath(keyOrObject, this.schema.primKey.keyPath);
          if (key === void 0)
            return rejection(new exceptions.InvalidArgument("Given object does not contain its primary key"));
          return this.where(":id").equals(key).modify(modifications);
        } else {
          return this.where(":id").equals(keyOrObject).modify(modifications);
        }
      };
      Table2.prototype.put = function(obj, key) {
        var _this = this;
        var _a2 = this.schema.primKey, auto = _a2.auto, keyPath = _a2.keyPath;
        var objToAdd = obj;
        if (keyPath && auto) {
          objToAdd = workaroundForUndefinedPrimKey(keyPath)(obj);
        }
        return this._trans("readwrite", function(trans) {
          return _this.core.mutate({
            trans,
            type: "put",
            values: [objToAdd],
            keys: key != null ? [key] : null
          });
        }).then(function(res) {
          return res.numFailures ? DexiePromise.reject(res.failures[0]) : res.lastResult;
        }).then(function(lastResult) {
          if (keyPath) {
            try {
              setByKeyPath(obj, keyPath, lastResult);
            } catch (_) {
            }
          }
          return lastResult;
        });
      };
      Table2.prototype.delete = function(key) {
        var _this = this;
        return this._trans("readwrite", function(trans) {
          return _this.core.mutate({ trans, type: "delete", keys: [key] }).then(function(res) {
            return builtInDeletionTrigger(_this, [key], res);
          }).then(function(res) {
            return res.numFailures ? DexiePromise.reject(res.failures[0]) : void 0;
          });
        });
      };
      Table2.prototype.clear = function() {
        var _this = this;
        return this._trans("readwrite", function(trans) {
          return _this.core.mutate({ trans, type: "deleteRange", range: AnyRange }).then(function(res) {
            return builtInDeletionTrigger(_this, null, res);
          });
        }).then(function(res) {
          return res.numFailures ? DexiePromise.reject(res.failures[0]) : void 0;
        });
      };
      Table2.prototype.bulkGet = function(keys2) {
        var _this = this;
        return this._trans("readonly", function(trans) {
          return _this.core.getMany({
            keys: keys2,
            trans
          }).then(function(result) {
            return result.map(function(res) {
              return _this.hook.reading.fire(res);
            });
          });
        });
      };
      Table2.prototype.bulkAdd = function(objects, keysOrOptions, options) {
        var _this = this;
        var keys2 = Array.isArray(keysOrOptions) ? keysOrOptions : void 0;
        options = options || (keys2 ? void 0 : keysOrOptions);
        var wantResults = options ? options.allKeys : void 0;
        return this._trans("readwrite", function(trans) {
          var _a2 = _this.schema.primKey, auto = _a2.auto, keyPath = _a2.keyPath;
          if (keyPath && keys2)
            throw new exceptions.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");
          if (keys2 && keys2.length !== objects.length)
            throw new exceptions.InvalidArgument("Arguments objects and keys must have the same length");
          var numObjects = objects.length;
          var objectsToAdd = keyPath && auto ? objects.map(workaroundForUndefinedPrimKey(keyPath)) : objects;
          return _this.core.mutate({
            trans,
            type: "add",
            keys: keys2,
            values: objectsToAdd,
            wantResults
          }).then(function(_a3) {
            var numFailures = _a3.numFailures, results = _a3.results, lastResult = _a3.lastResult, failures = _a3.failures;
            var result = wantResults ? results : lastResult;
            if (numFailures === 0)
              return result;
            throw new BulkError("".concat(_this.name, ".bulkAdd(): ").concat(numFailures, " of ").concat(numObjects, " operations failed"), failures);
          });
        });
      };
      Table2.prototype.bulkPut = function(objects, keysOrOptions, options) {
        var _this = this;
        var keys2 = Array.isArray(keysOrOptions) ? keysOrOptions : void 0;
        options = options || (keys2 ? void 0 : keysOrOptions);
        var wantResults = options ? options.allKeys : void 0;
        return this._trans("readwrite", function(trans) {
          var _a2 = _this.schema.primKey, auto = _a2.auto, keyPath = _a2.keyPath;
          if (keyPath && keys2)
            throw new exceptions.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");
          if (keys2 && keys2.length !== objects.length)
            throw new exceptions.InvalidArgument("Arguments objects and keys must have the same length");
          var numObjects = objects.length;
          var objectsToPut = keyPath && auto ? objects.map(workaroundForUndefinedPrimKey(keyPath)) : objects;
          return _this.core.mutate({
            trans,
            type: "put",
            keys: keys2,
            values: objectsToPut,
            wantResults
          }).then(function(_a3) {
            var numFailures = _a3.numFailures, results = _a3.results, lastResult = _a3.lastResult, failures = _a3.failures;
            var result = wantResults ? results : lastResult;
            if (numFailures === 0)
              return result;
            throw new BulkError("".concat(_this.name, ".bulkPut(): ").concat(numFailures, " of ").concat(numObjects, " operations failed"), failures);
          });
        });
      };
      Table2.prototype.bulkUpdate = function(keysAndChanges) {
        var _this = this;
        var keys2 = keysAndChanges.map(function(entry) {
          return entry.key;
        });
        var changeSpecs = keysAndChanges.map(function(entry) {
          return entry.changes;
        });
        var offsetMap = [];
        return this._trans("readwrite", function(trans) {
          var coreTable = _this.core;
          return coreTable.getMany({ trans, keys: keys2, cache: "clone" }).then(function(objs) {
            var _a2 = coreTable.schema.primaryKey, outbound = _a2.outbound, extractKey = _a2.extractKey;
            var resultKeys = [];
            var resultObjs = [];
            keysAndChanges.forEach(function(_a3, idx) {
              var key = _a3.key, changes = _a3.changes;
              var obj = objs[idx];
              if (obj) {
                for (var _i = 0, _b = Object.keys(changes); _i < _b.length; _i++) {
                  var keyPath = _b[_i];
                  setByKeyPath(obj, keyPath, changes[keyPath]);
                }
                if (!outbound && cmp(extractKey(obj), key) !== 0) {
                  throw new exceptions.Constraint("Cannot update primary key in bulkUpdate()");
                }
                offsetMap.push(idx);
                resultKeys.push(key);
                resultObjs.push(obj);
              }
            });
            var numEntries = resultKeys.length;
            return coreTable.mutate({
              trans,
              type: "put",
              keys: resultKeys,
              values: resultObjs,
              updates: {
                keys: keys2,
                changeSpecs
              }
            }).then(function(_a3) {
              var numFailures = _a3.numFailures, failures = _a3.failures;
              if (numFailures === 0)
                return numEntries;
              for (var _i = 0, _b = Object.keys(failures); _i < _b.length; _i++) {
                var offset = _b[_i];
                var mappedOffset = offsetMap[Number(offset)];
                if (mappedOffset != null) {
                  var failure = failures[offset];
                  delete failures[offset];
                  failures[mappedOffset] = failure;
                }
              }
              throw new BulkError("".concat(_this.name, ".bulkUpdate(): ").concat(numFailures, " of ").concat(numEntries, " operations failed"), failures);
            });
          });
        });
      };
      Table2.prototype.bulkDelete = function(keys2) {
        var _this = this;
        var numKeys = keys2.length;
        return this._trans("readwrite", function(trans) {
          return _this.core.mutate({ trans, type: "delete", keys: keys2 }).then(function(res) {
            return builtInDeletionTrigger(_this, keys2, res);
          });
        }).then(function(_a2) {
          var numFailures = _a2.numFailures, lastResult = _a2.lastResult, failures = _a2.failures;
          if (numFailures === 0)
            return lastResult;
          throw new BulkError("".concat(_this.name, ".bulkDelete(): ").concat(numFailures, " of ").concat(numKeys, " operations failed"), failures);
        });
      };
      return Table2;
    })();
    Collection = (function() {
      function Collection2() {
      }
      Collection2.prototype._read = function(fn, cb) {
        var ctx = this._ctx;
        return ctx.error ? ctx.table._trans(null, rejection.bind(null, ctx.error)) : ctx.table._trans("readonly", fn).then(cb);
      };
      Collection2.prototype._write = function(fn) {
        var ctx = this._ctx;
        return ctx.error ? ctx.table._trans(null, rejection.bind(null, ctx.error)) : ctx.table._trans("readwrite", fn, "locked");
      };
      Collection2.prototype._addAlgorithm = function(fn) {
        var ctx = this._ctx;
        ctx.algorithm = combine(ctx.algorithm, fn);
      };
      Collection2.prototype._iterate = function(fn, coreTrans) {
        return iter(this._ctx, fn, coreTrans, this._ctx.table.core);
      };
      Collection2.prototype.clone = function(props2) {
        var rv = Object.create(this.constructor.prototype), ctx = Object.create(this._ctx);
        if (props2)
          extend(ctx, props2);
        rv._ctx = ctx;
        return rv;
      };
      Collection2.prototype.raw = function() {
        this._ctx.valueMapper = null;
        return this;
      };
      Collection2.prototype.each = function(fn) {
        var ctx = this._ctx;
        return this._read(function(trans) {
          return iter(ctx, fn, trans, ctx.table.core);
        });
      };
      Collection2.prototype.count = function(cb) {
        var _this = this;
        return this._read(function(trans) {
          var ctx = _this._ctx;
          var coreTable = ctx.table.core;
          if (isPlainKeyRange(ctx, true)) {
            return coreTable.count({
              trans,
              query: {
                index: getIndexOrStore(ctx, coreTable.schema),
                range: ctx.range
              }
            }).then(function(count2) {
              return Math.min(count2, ctx.limit);
            });
          } else {
            var count = 0;
            return iter(ctx, function() {
              ++count;
              return false;
            }, trans, coreTable).then(function() {
              return count;
            });
          }
        }).then(cb);
      };
      Collection2.prototype.sortBy = function(keyPath, cb) {
        var parts = keyPath.split(".").reverse(), lastPart = parts[0], lastIndex = parts.length - 1;
        function getval(obj, i) {
          if (i)
            return getval(obj[parts[i]], i - 1);
          return obj[lastPart];
        }
        var order = this._ctx.dir === "next" ? 1 : -1;
        function sorter(a, b) {
          var aVal = getval(a, lastIndex), bVal = getval(b, lastIndex);
          return cmp(aVal, bVal) * order;
        }
        return this.toArray(function(a) {
          return a.slice().sort(sorter);
        }).then(cb);
      };
      Collection2.prototype.toArray = function(cb) {
        var _this = this;
        return this._read(function(trans) {
          var ctx = _this._ctx;
          if (isPlainKeyRange(ctx, true) && ctx.limit > 0) {
            var valueMapper_1 = ctx.valueMapper;
            var index = getIndexOrStore(ctx, ctx.table.core.schema);
            return ctx.table.core.query({
              trans,
              limit: ctx.limit,
              values: true,
              direction: ctx.dir === "prev" ? "prev" : void 0,
              query: {
                index,
                range: ctx.range
              }
            }).then(function(_a2) {
              var result = _a2.result;
              return valueMapper_1 ? result.map(valueMapper_1) : result;
            });
          } else {
            var a_1 = [];
            return iter(ctx, function(item) {
              return a_1.push(item);
            }, trans, ctx.table.core).then(function() {
              return a_1;
            });
          }
        }, cb);
      };
      Collection2.prototype.offset = function(offset) {
        var ctx = this._ctx;
        if (offset <= 0)
          return this;
        ctx.offset += offset;
        if (isPlainKeyRange(ctx)) {
          addReplayFilter(ctx, function() {
            var offsetLeft = offset;
            return function(cursor, advance) {
              if (offsetLeft === 0)
                return true;
              if (offsetLeft === 1) {
                --offsetLeft;
                return false;
              }
              advance(function() {
                cursor.advance(offsetLeft);
                offsetLeft = 0;
              });
              return false;
            };
          });
        } else {
          addReplayFilter(ctx, function() {
            var offsetLeft = offset;
            return function() {
              return --offsetLeft < 0;
            };
          });
        }
        return this;
      };
      Collection2.prototype.limit = function(numRows) {
        this._ctx.limit = Math.min(this._ctx.limit, numRows);
        addReplayFilter(this._ctx, function() {
          var rowsLeft = numRows;
          return function(cursor, advance, resolve) {
            if (--rowsLeft <= 0)
              advance(resolve);
            return rowsLeft >= 0;
          };
        }, true);
        return this;
      };
      Collection2.prototype.until = function(filterFunction, bIncludeStopEntry) {
        addFilter(this._ctx, function(cursor, advance, resolve) {
          if (filterFunction(cursor.value)) {
            advance(resolve);
            return bIncludeStopEntry;
          } else {
            return true;
          }
        });
        return this;
      };
      Collection2.prototype.first = function(cb) {
        return this.limit(1).toArray(function(a) {
          return a[0];
        }).then(cb);
      };
      Collection2.prototype.last = function(cb) {
        return this.reverse().first(cb);
      };
      Collection2.prototype.filter = function(filterFunction) {
        addFilter(this._ctx, function(cursor) {
          return filterFunction(cursor.value);
        });
        addMatchFilter(this._ctx, filterFunction);
        return this;
      };
      Collection2.prototype.and = function(filter2) {
        return this.filter(filter2);
      };
      Collection2.prototype.or = function(indexName) {
        return new this.db.WhereClause(this._ctx.table, indexName, this);
      };
      Collection2.prototype.reverse = function() {
        this._ctx.dir = this._ctx.dir === "prev" ? "next" : "prev";
        if (this._ondirectionchange)
          this._ondirectionchange(this._ctx.dir);
        return this;
      };
      Collection2.prototype.desc = function() {
        return this.reverse();
      };
      Collection2.prototype.eachKey = function(cb) {
        var ctx = this._ctx;
        ctx.keysOnly = !ctx.isMatch;
        return this.each(function(val, cursor) {
          cb(cursor.key, cursor);
        });
      };
      Collection2.prototype.eachUniqueKey = function(cb) {
        this._ctx.unique = "unique";
        return this.eachKey(cb);
      };
      Collection2.prototype.eachPrimaryKey = function(cb) {
        var ctx = this._ctx;
        ctx.keysOnly = !ctx.isMatch;
        return this.each(function(val, cursor) {
          cb(cursor.primaryKey, cursor);
        });
      };
      Collection2.prototype.keys = function(cb) {
        var ctx = this._ctx;
        ctx.keysOnly = !ctx.isMatch;
        var a = [];
        return this.each(function(item, cursor) {
          a.push(cursor.key);
        }).then(function() {
          return a;
        }).then(cb);
      };
      Collection2.prototype.primaryKeys = function(cb) {
        var ctx = this._ctx;
        if (isPlainKeyRange(ctx, true) && ctx.limit > 0) {
          return this._read(function(trans) {
            var index = getIndexOrStore(ctx, ctx.table.core.schema);
            return ctx.table.core.query({
              trans,
              values: false,
              limit: ctx.limit,
              direction: ctx.dir === "prev" ? "prev" : void 0,
              query: {
                index,
                range: ctx.range
              }
            });
          }).then(function(_a2) {
            var result = _a2.result;
            return result;
          }).then(cb);
        }
        ctx.keysOnly = !ctx.isMatch;
        var a = [];
        return this.each(function(item, cursor) {
          a.push(cursor.primaryKey);
        }).then(function() {
          return a;
        }).then(cb);
      };
      Collection2.prototype.uniqueKeys = function(cb) {
        this._ctx.unique = "unique";
        return this.keys(cb);
      };
      Collection2.prototype.firstKey = function(cb) {
        return this.limit(1).keys(function(a) {
          return a[0];
        }).then(cb);
      };
      Collection2.prototype.lastKey = function(cb) {
        return this.reverse().firstKey(cb);
      };
      Collection2.prototype.distinct = function() {
        var ctx = this._ctx, idx = ctx.index && ctx.table.schema.idxByName[ctx.index];
        if (!idx || !idx.multi)
          return this;
        var set = {};
        addFilter(this._ctx, function(cursor) {
          var strKey = cursor.primaryKey.toString();
          var found = hasOwn(set, strKey);
          set[strKey] = true;
          return !found;
        });
        return this;
      };
      Collection2.prototype.modify = function(changes) {
        var _this = this;
        var ctx = this._ctx;
        return this._write(function(trans) {
          var modifyer;
          if (typeof changes === "function") {
            modifyer = changes;
          } else {
            modifyer = function(item) {
              return applyUpdateSpec(item, changes);
            };
          }
          var coreTable = ctx.table.core;
          var _a2 = coreTable.schema.primaryKey, outbound = _a2.outbound, extractKey = _a2.extractKey;
          var limit = 200;
          var modifyChunkSize = _this.db._options.modifyChunkSize;
          if (modifyChunkSize) {
            if (typeof modifyChunkSize == "object") {
              limit = modifyChunkSize[coreTable.name] || modifyChunkSize["*"] || 200;
            } else {
              limit = modifyChunkSize;
            }
          }
          var totalFailures = [];
          var successCount = 0;
          var failedKeys = [];
          var applyMutateResult = function(expectedCount, res) {
            var failures = res.failures, numFailures = res.numFailures;
            successCount += expectedCount - numFailures;
            for (var _i = 0, _a3 = keys(failures); _i < _a3.length; _i++) {
              var pos = _a3[_i];
              totalFailures.push(failures[pos]);
            }
          };
          var isUnconditionalDelete = changes === deleteCallback;
          return _this.clone().primaryKeys().then(function(keys2) {
            var criteria = isPlainKeyRange(ctx) && ctx.limit === Infinity && (typeof changes !== "function" || isUnconditionalDelete) && {
              index: ctx.index,
              range: ctx.range
            };
            var nextChunk = function(offset) {
              var count = Math.min(limit, keys2.length - offset);
              var keysInChunk = keys2.slice(offset, offset + count);
              return (isUnconditionalDelete ? Promise.resolve([]) : coreTable.getMany({
                trans,
                keys: keysInChunk,
                cache: "immutable"
              })).then(function(values) {
                var addValues = [];
                var putValues = [];
                var putKeys = outbound ? [] : null;
                var deleteKeys = isUnconditionalDelete ? keysInChunk : [];
                if (!isUnconditionalDelete)
                  for (var i = 0; i < count; ++i) {
                    var origValue = values[i];
                    var ctx_1 = {
                      value: deepClone(origValue),
                      primKey: keys2[offset + i]
                    };
                    if (modifyer.call(ctx_1, ctx_1.value, ctx_1) !== false) {
                      if (ctx_1.value == null) {
                        deleteKeys.push(keys2[offset + i]);
                      } else if (!outbound && cmp(extractKey(origValue), extractKey(ctx_1.value)) !== 0) {
                        deleteKeys.push(keys2[offset + i]);
                        addValues.push(ctx_1.value);
                      } else {
                        putValues.push(ctx_1.value);
                        if (outbound)
                          putKeys.push(keys2[offset + i]);
                      }
                    }
                  }
                return Promise.resolve(addValues.length > 0 && coreTable.mutate({ trans, type: "add", values: addValues }).then(function(res) {
                  for (var pos in res.failures) {
                    deleteKeys.splice(parseInt(pos), 1);
                  }
                  applyMutateResult(addValues.length, res);
                })).then(function() {
                  return (putValues.length > 0 || criteria && typeof changes === "object") && coreTable.mutate({
                    trans,
                    type: "put",
                    keys: putKeys,
                    values: putValues,
                    criteria,
                    changeSpec: typeof changes !== "function" && changes,
                    isAdditionalChunk: offset > 0
                  }).then(function(res) {
                    return applyMutateResult(putValues.length, res);
                  });
                }).then(function() {
                  return (deleteKeys.length > 0 || criteria && isUnconditionalDelete) && coreTable.mutate({
                    trans,
                    type: "delete",
                    keys: deleteKeys,
                    criteria,
                    isAdditionalChunk: offset > 0
                  }).then(function(res) {
                    return builtInDeletionTrigger(ctx.table, deleteKeys, res);
                  }).then(function(res) {
                    return applyMutateResult(deleteKeys.length, res);
                  });
                }).then(function() {
                  return keys2.length > offset + count && nextChunk(offset + limit);
                });
              });
            };
            return nextChunk(0).then(function() {
              if (totalFailures.length > 0)
                throw new ModifyError("Error modifying one or more objects", totalFailures, successCount, failedKeys);
              return keys2.length;
            });
          });
        });
      };
      Collection2.prototype.delete = function() {
        var ctx = this._ctx, range = ctx.range;
        if (isPlainKeyRange(ctx) && !ctx.table.schema.yProps && (ctx.isPrimKey || range.type === 3)) {
          return this._write(function(trans) {
            var primaryKey = ctx.table.core.schema.primaryKey;
            var coreRange = range;
            return ctx.table.core.count({ trans, query: { index: primaryKey, range: coreRange } }).then(function(count) {
              return ctx.table.core.mutate({ trans, type: "deleteRange", range: coreRange }).then(function(_a2) {
                var failures = _a2.failures, numFailures = _a2.numFailures;
                if (numFailures)
                  throw new ModifyError("Could not delete some values", Object.keys(failures).map(function(pos) {
                    return failures[pos];
                  }), count - numFailures);
                return count - numFailures;
              });
            });
          });
        }
        return this.modify(deleteCallback);
      };
      return Collection2;
    })();
    deleteCallback = function(value, ctx) {
      return ctx.value = null;
    };
    WhereClause = (function() {
      function WhereClause2() {
      }
      Object.defineProperty(WhereClause2.prototype, "Collection", {
        get: function() {
          return this._ctx.table.db.Collection;
        },
        enumerable: false,
        configurable: true
      });
      WhereClause2.prototype.between = function(lower, upper, includeLower, includeUpper) {
        includeLower = includeLower !== false;
        includeUpper = includeUpper === true;
        try {
          if (this._cmp(lower, upper) > 0 || this._cmp(lower, upper) === 0 && (includeLower || includeUpper) && !(includeLower && includeUpper))
            return emptyCollection(this);
          return new this.Collection(this, function() {
            return createRange(lower, upper, !includeLower, !includeUpper);
          });
        } catch (e) {
          return fail(this, INVALID_KEY_ARGUMENT);
        }
      };
      WhereClause2.prototype.equals = function(value) {
        if (value == null)
          return fail(this, INVALID_KEY_ARGUMENT);
        return new this.Collection(this, function() {
          return rangeEqual(value);
        });
      };
      WhereClause2.prototype.above = function(value) {
        if (value == null)
          return fail(this, INVALID_KEY_ARGUMENT);
        return new this.Collection(this, function() {
          return createRange(value, void 0, true);
        });
      };
      WhereClause2.prototype.aboveOrEqual = function(value) {
        if (value == null)
          return fail(this, INVALID_KEY_ARGUMENT);
        return new this.Collection(this, function() {
          return createRange(value, void 0, false);
        });
      };
      WhereClause2.prototype.below = function(value) {
        if (value == null)
          return fail(this, INVALID_KEY_ARGUMENT);
        return new this.Collection(this, function() {
          return createRange(void 0, value, false, true);
        });
      };
      WhereClause2.prototype.belowOrEqual = function(value) {
        if (value == null)
          return fail(this, INVALID_KEY_ARGUMENT);
        return new this.Collection(this, function() {
          return createRange(void 0, value);
        });
      };
      WhereClause2.prototype.startsWith = function(str7) {
        if (typeof str7 !== "string")
          return fail(this, STRING_EXPECTED);
        return this.between(str7, str7 + maxString, true, true);
      };
      WhereClause2.prototype.startsWithIgnoreCase = function(str7) {
        if (str7 === "")
          return this.startsWith(str7);
        return addIgnoreCaseAlgorithm(this, function(x, a) {
          return x.indexOf(a[0]) === 0;
        }, [str7], maxString);
      };
      WhereClause2.prototype.equalsIgnoreCase = function(str7) {
        return addIgnoreCaseAlgorithm(this, function(x, a) {
          return x === a[0];
        }, [str7], "");
      };
      WhereClause2.prototype.anyOfIgnoreCase = function() {
        var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
        if (set.length === 0)
          return emptyCollection(this);
        return addIgnoreCaseAlgorithm(this, function(x, a) {
          return a.indexOf(x) !== -1;
        }, set, "");
      };
      WhereClause2.prototype.startsWithAnyOfIgnoreCase = function() {
        var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
        if (set.length === 0)
          return emptyCollection(this);
        return addIgnoreCaseAlgorithm(this, function(x, a) {
          return a.some(function(n) {
            return x.indexOf(n) === 0;
          });
        }, set, maxString);
      };
      WhereClause2.prototype.anyOf = function() {
        var _this = this;
        var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
        var compare = this._cmp;
        try {
          set.sort(compare);
        } catch (e) {
          return fail(this, INVALID_KEY_ARGUMENT);
        }
        if (set.length === 0)
          return emptyCollection(this);
        var c = new this.Collection(this, function() {
          return createRange(set[0], set[set.length - 1]);
        });
        c._ondirectionchange = function(direction) {
          compare = direction === "next" ? _this._ascending : _this._descending;
          set.sort(compare);
        };
        var i = 0;
        c._addAlgorithm(function(cursor, advance, resolve) {
          var key = cursor.key;
          while (compare(key, set[i]) > 0) {
            ++i;
            if (i === set.length) {
              advance(resolve);
              return false;
            }
          }
          if (compare(key, set[i]) === 0) {
            return true;
          } else {
            advance(function() {
              cursor.continue(set[i]);
            });
            return false;
          }
        });
        return c;
      };
      WhereClause2.prototype.notEqual = function(value) {
        return this.inAnyRange([
          [minKey, value],
          [value, this.db._maxKey]
        ], { includeLowers: false, includeUppers: false });
      };
      WhereClause2.prototype.noneOf = function() {
        var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
        if (set.length === 0)
          return new this.Collection(this);
        try {
          set.sort(this._ascending);
        } catch (e) {
          return fail(this, INVALID_KEY_ARGUMENT);
        }
        var ranges = set.reduce(function(res, val) {
          return res ? res.concat([[res[res.length - 1][1], val]]) : [[minKey, val]];
        }, null);
        ranges.push([set[set.length - 1], this.db._maxKey]);
        return this.inAnyRange(ranges, {
          includeLowers: false,
          includeUppers: false
        });
      };
      WhereClause2.prototype.inAnyRange = function(ranges, options) {
        var _this = this;
        var cmp2 = this._cmp, ascending = this._ascending, descending = this._descending, min = this._min, max = this._max;
        if (ranges.length === 0)
          return emptyCollection(this);
        if (!ranges.every(function(range) {
          return range[0] !== void 0 && range[1] !== void 0 && ascending(range[0], range[1]) <= 0;
        })) {
          return fail(this, "First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower", exceptions.InvalidArgument);
        }
        var includeLowers = !options || options.includeLowers !== false;
        var includeUppers = options && options.includeUppers === true;
        function addRange2(ranges2, newRange) {
          var i = 0, l = ranges2.length;
          for (; i < l; ++i) {
            var range = ranges2[i];
            if (cmp2(newRange[0], range[1]) < 0 && cmp2(newRange[1], range[0]) > 0) {
              range[0] = min(range[0], newRange[0]);
              range[1] = max(range[1], newRange[1]);
              break;
            }
          }
          if (i === l)
            ranges2.push(newRange);
          return ranges2;
        }
        var sortDirection = ascending;
        function rangeSorter(a, b) {
          return sortDirection(a[0], b[0]);
        }
        var set;
        try {
          set = ranges.reduce(addRange2, []);
          set.sort(rangeSorter);
        } catch (ex) {
          return fail(this, INVALID_KEY_ARGUMENT);
        }
        var rangePos = 0;
        var keyIsBeyondCurrentEntry = includeUppers ? function(key) {
          return ascending(key, set[rangePos][1]) > 0;
        } : function(key) {
          return ascending(key, set[rangePos][1]) >= 0;
        };
        var keyIsBeforeCurrentEntry = includeLowers ? function(key) {
          return descending(key, set[rangePos][0]) > 0;
        } : function(key) {
          return descending(key, set[rangePos][0]) >= 0;
        };
        function keyWithinCurrentRange(key) {
          return !keyIsBeyondCurrentEntry(key) && !keyIsBeforeCurrentEntry(key);
        }
        var checkKey = keyIsBeyondCurrentEntry;
        var c = new this.Collection(this, function() {
          return createRange(set[0][0], set[set.length - 1][1], !includeLowers, !includeUppers);
        });
        c._ondirectionchange = function(direction) {
          if (direction === "next") {
            checkKey = keyIsBeyondCurrentEntry;
            sortDirection = ascending;
          } else {
            checkKey = keyIsBeforeCurrentEntry;
            sortDirection = descending;
          }
          set.sort(rangeSorter);
        };
        c._addAlgorithm(function(cursor, advance, resolve) {
          var key = cursor.key;
          while (checkKey(key)) {
            ++rangePos;
            if (rangePos === set.length) {
              advance(resolve);
              return false;
            }
          }
          if (keyWithinCurrentRange(key)) {
            return true;
          } else if (_this._cmp(key, set[rangePos][1]) === 0 || _this._cmp(key, set[rangePos][0]) === 0) {
            return false;
          } else {
            advance(function() {
              if (sortDirection === ascending)
                cursor.continue(set[rangePos][0]);
              else
                cursor.continue(set[rangePos][1]);
            });
            return false;
          }
        });
        return c;
      };
      WhereClause2.prototype.startsWithAnyOf = function() {
        var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
        if (!set.every(function(s) {
          return typeof s === "string";
        })) {
          return fail(this, "startsWithAnyOf() only works with strings");
        }
        if (set.length === 0)
          return emptyCollection(this);
        return this.inAnyRange(set.map(function(str7) {
          return [str7, str7 + maxString];
        }));
      };
      return WhereClause2;
    })();
    DEXIE_STORAGE_MUTATED_EVENT_NAME = "storagemutated";
    STORAGE_MUTATED_DOM_EVENT_NAME = "x-storagemutated-1";
    globalEvents = Events(null, DEXIE_STORAGE_MUTATED_EVENT_NAME);
    Transaction = (function() {
      function Transaction2() {
      }
      Transaction2.prototype._lock = function() {
        assert(!PSD.global);
        ++this._reculock;
        if (this._reculock === 1 && !PSD.global)
          PSD.lockOwnerFor = this;
        return this;
      };
      Transaction2.prototype._unlock = function() {
        assert(!PSD.global);
        if (--this._reculock === 0) {
          if (!PSD.global)
            PSD.lockOwnerFor = null;
          while (this._blockedFuncs.length > 0 && !this._locked()) {
            var fnAndPSD = this._blockedFuncs.shift();
            try {
              usePSD(fnAndPSD[1], fnAndPSD[0]);
            } catch (e) {
            }
          }
        }
        return this;
      };
      Transaction2.prototype._locked = function() {
        return this._reculock && PSD.lockOwnerFor !== this;
      };
      Transaction2.prototype.create = function(idbtrans) {
        var _this = this;
        if (!this.mode)
          return this;
        var idbdb = this.db.idbdb;
        var dbOpenError = this.db._state.dbOpenError;
        assert(!this.idbtrans);
        if (!idbtrans && !idbdb) {
          switch (dbOpenError && dbOpenError.name) {
            case "DatabaseClosedError":
              throw new exceptions.DatabaseClosed(dbOpenError);
            case "MissingAPIError":
              throw new exceptions.MissingAPI(dbOpenError.message, dbOpenError);
            default:
              throw new exceptions.OpenFailed(dbOpenError);
          }
        }
        if (!this.active)
          throw new exceptions.TransactionInactive();
        assert(this._completion._state === null);
        idbtrans = this.idbtrans = idbtrans || (this.db.core ? this.db.core.transaction(this.storeNames, this.mode, { durability: this.chromeTransactionDurability }) : idbdb.transaction(this.storeNames, this.mode, {
          durability: this.chromeTransactionDurability
        }));
        idbtrans.onerror = wrap(function(ev) {
          preventDefault(ev);
          _this._reject(idbtrans.error);
        });
        idbtrans.onabort = wrap(function(ev) {
          preventDefault(ev);
          _this.active && _this._reject(new exceptions.Abort(idbtrans.error));
          _this.active = false;
          _this.on("abort").fire(ev);
        });
        idbtrans.oncomplete = wrap(function() {
          _this.active = false;
          _this._resolve();
          if ("mutatedParts" in idbtrans) {
            globalEvents.storagemutated.fire(idbtrans["mutatedParts"]);
          }
        });
        return this;
      };
      Transaction2.prototype._promise = function(mode, fn, bWriteLock) {
        var _this = this;
        if (mode === "readwrite" && this.mode !== "readwrite")
          return rejection(new exceptions.ReadOnly("Transaction is readonly"));
        if (!this.active)
          return rejection(new exceptions.TransactionInactive());
        if (this._locked()) {
          return new DexiePromise(function(resolve, reject) {
            _this._blockedFuncs.push([
              function() {
                _this._promise(mode, fn, bWriteLock).then(resolve, reject);
              },
              PSD
            ]);
          });
        } else if (bWriteLock) {
          return newScope(function() {
            var p2 = new DexiePromise(function(resolve, reject) {
              _this._lock();
              var rv = fn(resolve, reject, _this);
              if (rv && rv.then)
                rv.then(resolve, reject);
            });
            p2.finally(function() {
              return _this._unlock();
            });
            p2._lib = true;
            return p2;
          });
        } else {
          var p = new DexiePromise(function(resolve, reject) {
            var rv = fn(resolve, reject, _this);
            if (rv && rv.then)
              rv.then(resolve, reject);
          });
          p._lib = true;
          return p;
        }
      };
      Transaction2.prototype._root = function() {
        return this.parent ? this.parent._root() : this;
      };
      Transaction2.prototype.waitFor = function(promiseLike) {
        var root = this._root();
        var promise = DexiePromise.resolve(promiseLike);
        if (root._waitingFor) {
          root._waitingFor = root._waitingFor.then(function() {
            return promise;
          });
        } else {
          root._waitingFor = promise;
          root._waitingQueue = [];
          var store = root.idbtrans.objectStore(root.storeNames[0]);
          (function spin() {
            ++root._spinCount;
            while (root._waitingQueue.length)
              root._waitingQueue.shift()();
            if (root._waitingFor)
              store.get(-Infinity).onsuccess = spin;
          })();
        }
        var currentWaitPromise = root._waitingFor;
        return new DexiePromise(function(resolve, reject) {
          promise.then(function(res) {
            return root._waitingQueue.push(wrap(resolve.bind(null, res)));
          }, function(err) {
            return root._waitingQueue.push(wrap(reject.bind(null, err)));
          }).finally(function() {
            if (root._waitingFor === currentWaitPromise) {
              root._waitingFor = null;
            }
          });
        });
      };
      Transaction2.prototype.abort = function() {
        if (this.active) {
          this.active = false;
          if (this.idbtrans)
            this.idbtrans.abort();
          this._reject(new exceptions.Abort());
        }
      };
      Transaction2.prototype.table = function(tableName) {
        var memoizedTables = this._memoizedTables || (this._memoizedTables = {});
        if (hasOwn(memoizedTables, tableName))
          return memoizedTables[tableName];
        var tableSchema = this.schema[tableName];
        if (!tableSchema) {
          throw new exceptions.NotFound("Table " + tableName + " not part of transaction");
        }
        var transactionBoundTable = new this.db.Table(tableName, tableSchema, this);
        transactionBoundTable.core = this.db.core.table(tableName);
        memoizedTables[tableName] = transactionBoundTable;
        return transactionBoundTable;
      };
      return Transaction2;
    })();
    getMaxKey = function(IdbKeyRange) {
      try {
        IdbKeyRange.only([[]]);
        getMaxKey = function() {
          return [[]];
        };
        return [[]];
      } catch (e) {
        getMaxKey = function() {
          return maxString;
        };
        return maxString;
      }
    };
    _id_counter = 0;
    Version = (function() {
      function Version2() {
      }
      Version2.prototype._createTableSchema = function(name, primKey, indexes) {
        return createTableSchema(name, primKey, indexes);
      };
      Version2.prototype._parseIndexSyntax = function(primKeyAndIndexes) {
        return parseIndexSyntax(primKeyAndIndexes);
      };
      Version2.prototype._parseStoresSpec = function(stores, outSchema) {
        var _this = this;
        keys(stores).forEach(function(tableName) {
          if (stores[tableName] !== null) {
            var indexes = _this._parseIndexSyntax(stores[tableName]);
            var primKey = indexes.shift();
            if (!primKey) {
              throw new exceptions.Schema("Invalid schema for table " + tableName + ": " + stores[tableName]);
            }
            primKey.unique = true;
            if (primKey.multi)
              throw new exceptions.Schema("Primary key cannot be multiEntry*");
            indexes.forEach(function(idx) {
              if (idx.auto)
                throw new exceptions.Schema("Only primary key can be marked as autoIncrement (++)");
              if (!idx.keyPath)
                throw new exceptions.Schema("Index must have a name and cannot be an empty string");
            });
            var tblSchema = _this._createTableSchema(tableName, primKey, indexes);
            outSchema[tableName] = tblSchema;
          }
        });
      };
      Version2.prototype.stores = function(stores) {
        var db2 = this.db;
        this._cfg.storesSource = this._cfg.storesSource ? extend(this._cfg.storesSource, stores) : stores;
        var versions = db2._versions;
        var storesSpec = {};
        var dbschema = {};
        versions.forEach(function(version) {
          extend(storesSpec, version._cfg.storesSource);
          dbschema = version._cfg.dbschema = {};
          version._parseStoresSpec(storesSpec, dbschema);
        });
        db2._dbSchema = dbschema;
        removeTablesApi(db2, [db2._allTables, db2, db2.Transaction.prototype]);
        setApiOnPlace(db2, [db2._allTables, db2, db2.Transaction.prototype, this._cfg.tables], keys(dbschema), dbschema);
        db2._storeNames = keys(dbschema);
        return this;
      };
      Version2.prototype.upgrade = function(upgradeFunction) {
        this._cfg.contentUpgrade = promisableChain(this._cfg.contentUpgrade || nop, upgradeFunction);
        return this;
      };
      return Version2;
    })();
    connections = createConnectionsManager();
    RangeSet = function(fromOrTree, to) {
      if (this) {
        extend(this, arguments.length ? { d: 1, from: fromOrTree, to: arguments.length > 1 ? to : fromOrTree } : { d: 0 });
      } else {
        var rv = new RangeSet();
        if (fromOrTree && "d" in fromOrTree) {
          extend(rv, fromOrTree);
        }
        return rv;
      }
    };
    props(RangeSet.prototype, (_a = {
      add: function(rangeSet) {
        mergeRanges(this, rangeSet);
        return this;
      },
      addKey: function(key) {
        addRange(this, key, key);
        return this;
      },
      addKeys: function(keys2) {
        var _this = this;
        keys2.forEach(function(key) {
          return addRange(_this, key, key);
        });
        return this;
      },
      hasKey: function(key) {
        var node = getRangeSetIterator(this).next(key).value;
        return node && cmp(node.from, key) <= 0 && cmp(node.to, key) >= 0;
      }
    }, _a[iteratorSymbol] = function() {
      return getRangeSetIterator(this);
    }, _a));
    cache = {};
    unsignaledParts = {};
    isTaskEnqueued = false;
    virtualIndexMiddleware = {
      stack: "dbcore",
      name: "VirtualIndexMiddleware",
      level: 1,
      create: createVirtualIndexMiddleware
    };
    hooksMiddleware = {
      stack: "dbcore",
      name: "HooksMiddleware",
      level: 2,
      create: function(downCore) {
        return __assign(__assign({}, downCore), { table: function(tableName) {
          var downTable = downCore.table(tableName);
          var primaryKey = downTable.schema.primaryKey;
          var tableMiddleware = __assign(__assign({}, downTable), { mutate: function(req) {
            var dxTrans = PSD.trans;
            var _a2 = dxTrans.table(tableName).hook, deleting = _a2.deleting, creating = _a2.creating, updating = _a2.updating;
            switch (req.type) {
              case "add":
                if (creating.fire === nop)
                  break;
                return dxTrans._promise("readwrite", function() {
                  return addPutOrDelete(req);
                }, true);
              case "put":
                if (creating.fire === nop && updating.fire === nop)
                  break;
                return dxTrans._promise("readwrite", function() {
                  return addPutOrDelete(req);
                }, true);
              case "delete":
                if (deleting.fire === nop)
                  break;
                return dxTrans._promise("readwrite", function() {
                  return addPutOrDelete(req);
                }, true);
              case "deleteRange":
                if (deleting.fire === nop)
                  break;
                return dxTrans._promise("readwrite", function() {
                  return deleteRange(req);
                }, true);
            }
            return downTable.mutate(req);
            function addPutOrDelete(req2) {
              var dxTrans2 = PSD.trans;
              var keys2 = req2.keys || getEffectiveKeys(primaryKey, req2);
              if (!keys2)
                throw new Error("Keys missing");
              req2 = req2.type === "add" || req2.type === "put" ? __assign(__assign({}, req2), { keys: keys2 }) : __assign({}, req2);
              if (req2.type !== "delete")
                req2.values = __spreadArray([], req2.values, true);
              if (req2.keys)
                req2.keys = __spreadArray([], req2.keys, true);
              return getExistingValues(downTable, req2, keys2).then(function(existingValues) {
                var contexts = keys2.map(function(key, i) {
                  var existingValue = existingValues[i];
                  var ctx = { onerror: null, onsuccess: null };
                  if (req2.type === "delete") {
                    deleting.fire.call(ctx, key, existingValue, dxTrans2);
                  } else if (req2.type === "add" || existingValue === void 0) {
                    var generatedPrimaryKey = creating.fire.call(ctx, key, req2.values[i], dxTrans2);
                    if (key == null && generatedPrimaryKey != null) {
                      key = generatedPrimaryKey;
                      req2.keys[i] = key;
                      if (!primaryKey.outbound) {
                        setByKeyPath(req2.values[i], primaryKey.keyPath, key);
                      }
                    }
                  } else {
                    var objectDiff = getObjectDiff(existingValue, req2.values[i]);
                    var additionalChanges_1 = updating.fire.call(ctx, objectDiff, key, existingValue, dxTrans2);
                    if (additionalChanges_1) {
                      var requestedValue_1 = req2.values[i];
                      Object.keys(additionalChanges_1).forEach(function(keyPath) {
                        if (hasOwn(requestedValue_1, keyPath)) {
                          requestedValue_1[keyPath] = additionalChanges_1[keyPath];
                        } else {
                          setByKeyPath(requestedValue_1, keyPath, additionalChanges_1[keyPath]);
                        }
                      });
                    }
                  }
                  return ctx;
                });
                return downTable.mutate(req2).then(function(_a3) {
                  var failures = _a3.failures, results = _a3.results, numFailures = _a3.numFailures, lastResult = _a3.lastResult;
                  for (var i = 0; i < keys2.length; ++i) {
                    var primKey = results ? results[i] : keys2[i];
                    var ctx = contexts[i];
                    if (primKey == null) {
                      ctx.onerror && ctx.onerror(failures[i]);
                    } else {
                      ctx.onsuccess && ctx.onsuccess(
                        req2.type === "put" && existingValues[i] ? req2.values[i] : primKey
                      );
                    }
                  }
                  return { failures, results, numFailures, lastResult };
                }).catch(function(error) {
                  contexts.forEach(function(ctx) {
                    return ctx.onerror && ctx.onerror(error);
                  });
                  return Promise.reject(error);
                });
              });
            }
            function deleteRange(req2) {
              return deleteNextChunk(req2.trans, req2.range, 1e4);
            }
            function deleteNextChunk(trans, range, limit) {
              return downTable.query({
                trans,
                values: false,
                query: { index: primaryKey, range },
                limit
              }).then(function(_a3) {
                var result = _a3.result;
                return addPutOrDelete({
                  type: "delete",
                  keys: result,
                  trans
                }).then(function(res) {
                  if (res.numFailures > 0)
                    return Promise.reject(res.failures[0]);
                  if (result.length < limit) {
                    return {
                      failures: [],
                      numFailures: 0,
                      lastResult: void 0
                    };
                  } else {
                    return deleteNextChunk(trans, __assign(__assign({}, range), { lower: result[result.length - 1], lowerOpen: true }), limit);
                  }
                });
              });
            }
          } });
          return tableMiddleware;
        } });
      }
    };
    cacheExistingValuesMiddleware = {
      stack: "dbcore",
      level: -1,
      create: function(core) {
        return {
          table: function(tableName) {
            var table = core.table(tableName);
            return __assign(__assign({}, table), { getMany: function(req) {
              if (!req.cache) {
                return table.getMany(req);
              }
              var cachedResult = getFromTransactionCache(req.keys, req.trans["_cache"], req.cache === "clone");
              if (cachedResult) {
                return DexiePromise.resolve(cachedResult);
              }
              return table.getMany(req).then(function(res) {
                req.trans["_cache"] = {
                  keys: req.keys,
                  values: req.cache === "clone" ? deepClone(res) : res
                };
                return res;
              });
            }, mutate: function(req) {
              if (req.type !== "add")
                req.trans["_cache"] = null;
              return table.mutate(req);
            } });
          }
        };
      }
    };
    observabilityMiddleware = {
      stack: "dbcore",
      level: 0,
      name: "Observability",
      create: function(core) {
        var dbName = core.schema.name;
        var FULL_RANGE = new RangeSet(core.MIN_KEY, core.MAX_KEY);
        return __assign(__assign({}, core), { transaction: function(stores, mode, options) {
          if (PSD.subscr && mode !== "readonly") {
            throw new exceptions.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(PSD.querier));
          }
          return core.transaction(stores, mode, options);
        }, table: function(tableName) {
          var table = core.table(tableName);
          var schema = table.schema;
          var primaryKey = schema.primaryKey, indexes = schema.indexes;
          var extractKey = primaryKey.extractKey, outbound = primaryKey.outbound;
          var indexesWithAutoIncPK = primaryKey.autoIncrement && indexes.filter(function(index) {
            return index.compound && index.keyPath.includes(primaryKey.keyPath);
          });
          var tableClone = __assign(__assign({}, table), { mutate: function(req) {
            var _a2, _b;
            var trans = req.trans;
            var mutatedParts = req.mutatedParts || (req.mutatedParts = {});
            var getRangeSet = function(indexName) {
              var part = "idb://".concat(dbName, "/").concat(tableName, "/").concat(indexName);
              return mutatedParts[part] || (mutatedParts[part] = new RangeSet());
            };
            var pkRangeSet = getRangeSet("");
            var delsRangeSet = getRangeSet(":dels");
            var type2 = req.type;
            var _c = req.type === "deleteRange" ? [req.range] : req.type === "delete" ? [req.keys] : req.values.length < 50 ? [
              getEffectiveKeys(primaryKey, req).filter(function(id) {
                return id != null;
              }),
              req.values
            ] : [], keys2 = _c[0], newObjs = _c[1];
            var oldCache = req.trans["_cache"];
            if (isArray(keys2)) {
              pkRangeSet.addKeys(keys2);
              var oldObjs = type2 === "delete" || keys2.length === newObjs.length ? getFromTransactionCache(keys2, oldCache) : null;
              if (!oldObjs) {
                delsRangeSet.addKeys(keys2);
              }
              if (oldObjs || newObjs) {
                trackAffectedIndexes(getRangeSet, schema, oldObjs, newObjs);
              }
            } else if (keys2) {
              var range = {
                from: (_a2 = keys2.lower) !== null && _a2 !== void 0 ? _a2 : core.MIN_KEY,
                to: (_b = keys2.upper) !== null && _b !== void 0 ? _b : core.MAX_KEY
              };
              delsRangeSet.add(range);
              pkRangeSet.add(range);
            } else {
              pkRangeSet.add(FULL_RANGE);
              delsRangeSet.add(FULL_RANGE);
              schema.indexes.forEach(function(idx) {
                return getRangeSet(idx.name).add(FULL_RANGE);
              });
            }
            return table.mutate(req).then(function(res) {
              if (keys2 && (req.type === "add" || req.type === "put")) {
                pkRangeSet.addKeys(res.results);
                if (indexesWithAutoIncPK) {
                  indexesWithAutoIncPK.forEach(function(idx) {
                    var idxVals = req.values.map(function(v) {
                      return idx.extractKey(v);
                    });
                    var pkPos = idx.keyPath.findIndex(function(prop) {
                      return prop === primaryKey.keyPath;
                    });
                    for (var i = 0, len = res.results.length; i < len; ++i) {
                      idxVals[i][pkPos] = res.results[i];
                    }
                    getRangeSet(idx.name).addKeys(idxVals);
                  });
                }
              }
              trans.mutatedParts = extendObservabilitySet(trans.mutatedParts || {}, mutatedParts);
              return res;
            });
          } });
          var getRange = function(_a2) {
            var _b, _c;
            var _d = _a2.query, index = _d.index, range = _d.range;
            return [
              index,
              new RangeSet((_b = range.lower) !== null && _b !== void 0 ? _b : core.MIN_KEY, (_c = range.upper) !== null && _c !== void 0 ? _c : core.MAX_KEY)
            ];
          };
          var readSubscribers = {
            get: function(req) {
              return [primaryKey, new RangeSet(req.key)];
            },
            getMany: function(req) {
              return [primaryKey, new RangeSet().addKeys(req.keys)];
            },
            count: getRange,
            query: getRange,
            openCursor: getRange
          };
          keys(readSubscribers).forEach(function(method) {
            tableClone[method] = function(req) {
              var subscr = PSD.subscr;
              var isLiveQuery = !!subscr;
              var cachable = isCachableContext(PSD, table) && isCachableRequest(method, req);
              var obsSet = cachable ? req.obsSet = {} : subscr;
              if (isLiveQuery) {
                var getRangeSet = function(indexName) {
                  var part = "idb://".concat(dbName, "/").concat(tableName, "/").concat(indexName);
                  return obsSet[part] || (obsSet[part] = new RangeSet());
                };
                var pkRangeSet_1 = getRangeSet("");
                var delsRangeSet_1 = getRangeSet(":dels");
                var _a2 = readSubscribers[method](req), queriedIndex = _a2[0], queriedRanges = _a2[1];
                if (method === "query" && queriedIndex.isPrimaryKey && !req.values) {
                  delsRangeSet_1.add(queriedRanges);
                } else {
                  getRangeSet(queriedIndex.name || "").add(queriedRanges);
                }
                if (!queriedIndex.isPrimaryKey) {
                  if (method === "count") {
                    delsRangeSet_1.add(FULL_RANGE);
                  } else {
                    var keysPromise_1 = method === "query" && outbound && req.values && table.query(__assign(__assign({}, req), { values: false }));
                    return table[method].apply(this, arguments).then(function(res) {
                      if (method === "query") {
                        if (outbound && req.values) {
                          return keysPromise_1.then(function(_a3) {
                            var resultingKeys = _a3.result;
                            pkRangeSet_1.addKeys(resultingKeys);
                            return res;
                          });
                        }
                        var pKeys = req.values ? res.result.map(extractKey) : res.result;
                        if (req.values) {
                          pkRangeSet_1.addKeys(pKeys);
                        } else {
                          delsRangeSet_1.addKeys(pKeys);
                        }
                      } else if (method === "openCursor") {
                        var cursor_1 = res;
                        var wantValues_1 = req.values;
                        return cursor_1 && Object.create(cursor_1, {
                          key: {
                            get: function() {
                              delsRangeSet_1.addKey(cursor_1.primaryKey);
                              return cursor_1.key;
                            }
                          },
                          primaryKey: {
                            get: function() {
                              var pkey = cursor_1.primaryKey;
                              delsRangeSet_1.addKey(pkey);
                              return pkey;
                            }
                          },
                          value: {
                            get: function() {
                              wantValues_1 && pkRangeSet_1.addKey(cursor_1.primaryKey);
                              return cursor_1.value;
                            }
                          }
                        });
                      }
                      return res;
                    });
                  }
                }
              }
              return table[method].apply(this, arguments);
            };
          });
          return tableClone;
        } });
      }
    };
    cacheMiddleware = {
      stack: "dbcore",
      level: 0,
      name: "Cache",
      create: function(core) {
        var dbName = core.schema.name;
        var coreMW = __assign(__assign({}, core), { transaction: function(stores, mode, options) {
          var idbtrans = core.transaction(stores, mode, options);
          if (mode === "readwrite") {
            var ac_1 = new AbortController();
            var signal = ac_1.signal;
            var endTransaction = function(wasCommitted) {
              return function() {
                ac_1.abort();
                if (mode === "readwrite") {
                  var affectedSubscribers_1 = /* @__PURE__ */ new Set();
                  for (var _i = 0, stores_1 = stores; _i < stores_1.length; _i++) {
                    var storeName = stores_1[_i];
                    var tblCache = cache["idb://".concat(dbName, "/").concat(storeName)];
                    if (tblCache) {
                      var table = core.table(storeName);
                      var ops = tblCache.optimisticOps.filter(function(op) {
                        return op.trans === idbtrans;
                      });
                      if (idbtrans._explicit && wasCommitted && idbtrans.mutatedParts) {
                        for (var _a2 = 0, _b = Object.values(tblCache.queries.query); _a2 < _b.length; _a2++) {
                          var entries = _b[_a2];
                          for (var _c = 0, _d = entries.slice(); _c < _d.length; _c++) {
                            var entry = _d[_c];
                            if (obsSetsOverlap(entry.obsSet, idbtrans.mutatedParts)) {
                              delArrayItem(entries, entry);
                              entry.subscribers.forEach(function(requery) {
                                return affectedSubscribers_1.add(requery);
                              });
                            }
                          }
                        }
                      } else if (ops.length > 0) {
                        tblCache.optimisticOps = tblCache.optimisticOps.filter(function(op) {
                          return op.trans !== idbtrans;
                        });
                        for (var _e = 0, _f = Object.values(tblCache.queries.query); _e < _f.length; _e++) {
                          var entries = _f[_e];
                          for (var _g = 0, _h = entries.slice(); _g < _h.length; _g++) {
                            var entry = _h[_g];
                            if (entry.res != null && idbtrans.mutatedParts) {
                              if (wasCommitted && !entry.dirty) {
                                var freezeResults = Object.isFrozen(entry.res);
                                var modRes = applyOptimisticOps(entry.res, entry.req, ops, table, entry, freezeResults);
                                if (entry.dirty) {
                                  delArrayItem(entries, entry);
                                  entry.subscribers.forEach(function(requery) {
                                    return affectedSubscribers_1.add(requery);
                                  });
                                } else if (modRes !== entry.res) {
                                  entry.res = modRes;
                                  entry.promise = DexiePromise.resolve({
                                    result: modRes
                                  });
                                }
                              } else {
                                if (entry.dirty) {
                                  delArrayItem(entries, entry);
                                }
                                entry.subscribers.forEach(function(requery) {
                                  return affectedSubscribers_1.add(requery);
                                });
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                  affectedSubscribers_1.forEach(function(requery) {
                    return requery();
                  });
                }
              };
            };
            idbtrans.addEventListener("abort", endTransaction(false), {
              signal
            });
            idbtrans.addEventListener("error", endTransaction(false), {
              signal
            });
            idbtrans.addEventListener("complete", endTransaction(true), {
              signal
            });
          }
          return idbtrans;
        }, table: function(tableName) {
          var downTable = core.table(tableName);
          var primKey = downTable.schema.primaryKey;
          var tableMW = __assign(__assign({}, downTable), { mutate: function(req) {
            var trans = PSD.trans;
            if (primKey.outbound || trans.db._options.cache === "disabled" || trans.explicit || trans.idbtrans.mode !== "readwrite") {
              return downTable.mutate(req);
            }
            var tblCache = cache["idb://".concat(dbName, "/").concat(tableName)];
            if (!tblCache)
              return downTable.mutate(req);
            var promise = downTable.mutate(req);
            if ((req.type === "add" || req.type === "put") && (req.values.length >= 50 || getEffectiveKeys(primKey, req).some(function(key) {
              return key == null;
            }))) {
              promise.then(function(res) {
                var reqWithResolvedKeys = __assign(__assign({}, req), { values: req.values.map(function(value, i) {
                  var _a2;
                  if (res.failures[i])
                    return value;
                  var valueWithKey = ((_a2 = primKey.keyPath) === null || _a2 === void 0 ? void 0 : _a2.includes(".")) ? deepClone(value) : __assign({}, value);
                  setByKeyPath(valueWithKey, primKey.keyPath, res.results[i]);
                  return valueWithKey;
                }) });
                var adjustedReq = adjustOptimisticFromFailures(tblCache, reqWithResolvedKeys, res);
                tblCache.optimisticOps.push(adjustedReq);
                queueMicrotask(function() {
                  return req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
                });
              });
            } else {
              tblCache.optimisticOps.push(req);
              req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
              promise.then(function(res) {
                if (res.numFailures > 0) {
                  delArrayItem(tblCache.optimisticOps, req);
                  var adjustedReq = adjustOptimisticFromFailures(tblCache, req, res);
                  if (adjustedReq) {
                    tblCache.optimisticOps.push(adjustedReq);
                  }
                  req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
                }
              });
              promise.catch(function() {
                delArrayItem(tblCache.optimisticOps, req);
                req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
              });
            }
            return promise;
          }, query: function(req) {
            var _a2;
            if (!isCachableContext(PSD, downTable) || !isCachableRequest("query", req))
              return downTable.query(req);
            var freezeResults = ((_a2 = PSD.trans) === null || _a2 === void 0 ? void 0 : _a2.db._options.cache) === "immutable";
            var _b = PSD, requery = _b.requery, signal = _b.signal;
            var _c = findCompatibleQuery(dbName, tableName, "query", req), cacheEntry = _c[0], exactMatch = _c[1], tblCache = _c[2], container = _c[3];
            if (cacheEntry && exactMatch) {
              cacheEntry.obsSet = req.obsSet;
            } else {
              var promise = downTable.query(req).then(function(res) {
                var result = res.result;
                if (cacheEntry)
                  cacheEntry.res = result;
                if (freezeResults) {
                  for (var i = 0, l = result.length; i < l; ++i) {
                    Object.freeze(result[i]);
                  }
                  Object.freeze(result);
                }
                return res;
              }).catch(function(error) {
                if (container && cacheEntry)
                  delArrayItem(container, cacheEntry);
                return Promise.reject(error);
              });
              cacheEntry = {
                obsSet: req.obsSet,
                promise,
                subscribers: /* @__PURE__ */ new Set(),
                type: "query",
                req,
                dirty: false
              };
              if (container) {
                container.push(cacheEntry);
              } else {
                container = [cacheEntry];
                if (!tblCache) {
                  tblCache = cache["idb://".concat(dbName, "/").concat(tableName)] = {
                    queries: {
                      query: {},
                      count: {}
                    },
                    objs: /* @__PURE__ */ new Map(),
                    optimisticOps: [],
                    unsignaledParts: {}
                  };
                }
                tblCache.queries.query[req.query.index.name || ""] = container;
              }
            }
            subscribeToCacheEntry(cacheEntry, container, requery, signal);
            return cacheEntry.promise.then(function(res) {
              var result = applyOptimisticOps(res.result, req, tblCache === null || tblCache === void 0 ? void 0 : tblCache.optimisticOps, downTable, cacheEntry, freezeResults);
              return {
                result: freezeResults ? result : deepClone(result)
              };
            });
          } });
          return tableMW;
        } });
        return coreMW;
      }
    };
    Dexie$1 = (function() {
      function Dexie2(name, options) {
        var _this = this;
        this._middlewares = {};
        this.verno = 0;
        var deps = Dexie2.dependencies;
        this._options = options = __assign({
          addons: Dexie2.addons,
          autoOpen: true,
          indexedDB: deps.indexedDB,
          IDBKeyRange: deps.IDBKeyRange,
          cache: "cloned",
          maxConnections: DEFAULT_MAX_CONNECTIONS
        }, options);
        this._deps = {
          indexedDB: options.indexedDB,
          IDBKeyRange: options.IDBKeyRange
        };
        var addons = options.addons;
        this._dbSchema = {};
        this._versions = [];
        this._storeNames = [];
        this._allTables = {};
        this.idbdb = null;
        this._novip = this;
        var state2 = {
          dbOpenError: null,
          isBeingOpened: false,
          onReadyBeingFired: null,
          openComplete: false,
          dbReadyResolve: nop,
          dbReadyPromise: null,
          cancelOpen: nop,
          openCanceller: null,
          autoSchema: true,
          PR1398_maxLoop: 3,
          autoOpen: options.autoOpen
        };
        state2.dbReadyPromise = new DexiePromise(function(resolve) {
          state2.dbReadyResolve = resolve;
        });
        state2.openCanceller = new DexiePromise(function(_, reject) {
          state2.cancelOpen = reject;
        });
        this._state = state2;
        this.name = name;
        this.on = Events(this, "populate", "blocked", "versionchange", "close", {
          ready: [promisableChain, nop]
        });
        this.once = function(event, callback) {
          var fn = function() {
            var args = [];
            for (var _i = 0; _i < arguments.length; _i++) {
              args[_i] = arguments[_i];
            }
            _this.on(event).unsubscribe(fn);
            callback.apply(_this, args);
          };
          return _this.on(event, fn);
        };
        this.on.ready.subscribe = override(this.on.ready.subscribe, function(subscribe2) {
          return function(subscriber, bSticky) {
            Dexie2.vip(function() {
              var state3 = _this._state;
              if (state3.openComplete) {
                if (!state3.dbOpenError)
                  DexiePromise.resolve().then(subscriber);
                if (bSticky)
                  subscribe2(subscriber);
              } else if (state3.onReadyBeingFired) {
                state3.onReadyBeingFired.push(subscriber);
                if (bSticky)
                  subscribe2(subscriber);
              } else {
                subscribe2(subscriber);
                var db_1 = _this;
                if (!bSticky)
                  subscribe2(function unsubscribe() {
                    db_1.on.ready.unsubscribe(subscriber);
                    db_1.on.ready.unsubscribe(unsubscribe);
                  });
              }
            });
          };
        });
        this.Collection = createCollectionConstructor(this);
        this.Table = createTableConstructor(this);
        this.Transaction = createTransactionConstructor(this);
        this.Version = createVersionConstructor(this);
        this.WhereClause = createWhereClauseConstructor(this);
        this.on("versionchange", function(ev) {
          if (ev.newVersion > 0)
            console.warn("Another connection wants to upgrade database '".concat(_this.name, "'. Closing db now to resume the upgrade."));
          else
            console.warn("Another connection wants to delete database '".concat(_this.name, "'. Closing db now to resume the delete request."));
          _this.close({ disableAutoOpen: false });
        });
        this.on("blocked", function(ev) {
          if (!ev.newVersion || ev.newVersion < ev.oldVersion)
            console.warn("Dexie.delete('".concat(_this.name, "') was blocked"));
          else
            console.warn("Upgrade '".concat(_this.name, "' blocked by other connection holding version ").concat(ev.oldVersion / 10));
        });
        this._maxKey = getMaxKey(options.IDBKeyRange);
        this._createTransaction = function(mode, storeNames, dbschema, parentTransaction) {
          return new _this.Transaction(mode, storeNames, dbschema, _this._options.chromeTransactionDurability, parentTransaction);
        };
        this._fireOnBlocked = function(ev) {
          _this.on("blocked").fire(ev);
          connections.toArray().filter(function(c) {
            return c.name === _this.name && c !== _this && !c._state.vcFired;
          }).map(function(c) {
            return c.on("versionchange").fire(ev);
          });
        };
        this.use(cacheExistingValuesMiddleware);
        this.use(cacheMiddleware);
        this.use(observabilityMiddleware);
        this.use(virtualIndexMiddleware);
        this.use(hooksMiddleware);
        var vipDB = new Proxy(this, {
          get: function(_, prop, receiver) {
            if (prop === "_vip")
              return true;
            if (prop === "table")
              return function(tableName) {
                return vipify(_this.table(tableName), vipDB);
              };
            var rv = Reflect.get(_, prop, receiver);
            if (rv instanceof Table)
              return vipify(rv, vipDB);
            if (prop === "tables")
              return rv.map(function(t) {
                return vipify(t, vipDB);
              });
            if (prop === "_createTransaction")
              return function() {
                var tx = rv.apply(this, arguments);
                return vipify(tx, vipDB);
              };
            return rv;
          }
        });
        this.vip = vipDB;
        addons.forEach(function(addon) {
          return addon(_this);
        });
      }
      Dexie2.prototype.version = function(versionNumber) {
        if (isNaN(versionNumber) || versionNumber < 0.1)
          throw new exceptions.Type("Given version is not a positive number");
        versionNumber = Math.round(versionNumber * 10) / 10;
        if (this.idbdb || this._state.isBeingOpened)
          throw new exceptions.Schema("Cannot add version when database is open");
        this.verno = Math.max(this.verno, versionNumber);
        var versions = this._versions;
        var versionInstance = versions.filter(function(v) {
          return v._cfg.version === versionNumber;
        })[0];
        if (versionInstance)
          return versionInstance;
        versionInstance = new this.Version(versionNumber);
        versions.push(versionInstance);
        versions.sort(lowerVersionFirst);
        versionInstance.stores({});
        this._state.autoSchema = false;
        return versionInstance;
      };
      Dexie2.prototype._whenReady = function(fn) {
        var _this = this;
        return this.idbdb && (this._state.openComplete || PSD.letThrough || this._vip) ? fn() : new DexiePromise(function(resolve, reject) {
          if (_this._state.openComplete) {
            return reject(new exceptions.DatabaseClosed(_this._state.dbOpenError));
          }
          if (!_this._state.isBeingOpened) {
            if (!_this._state.autoOpen) {
              reject(new exceptions.DatabaseClosed());
              return;
            }
            _this.open().catch(nop);
          }
          _this._state.dbReadyPromise.then(resolve, reject);
        }).then(fn);
      };
      Dexie2.prototype.use = function(_a2) {
        var stack = _a2.stack, create = _a2.create, level = _a2.level, name = _a2.name;
        if (name)
          this.unuse({ stack, name });
        var middlewares = this._middlewares[stack] || (this._middlewares[stack] = []);
        middlewares.push({
          stack,
          create,
          level: level == null ? 10 : level,
          name
        });
        middlewares.sort(function(a, b) {
          return a.level - b.level;
        });
        return this;
      };
      Dexie2.prototype.unuse = function(_a2) {
        var stack = _a2.stack, name = _a2.name, create = _a2.create;
        if (stack && this._middlewares[stack]) {
          this._middlewares[stack] = this._middlewares[stack].filter(function(mw) {
            return create ? mw.create !== create : name ? mw.name !== name : false;
          });
        }
        return this;
      };
      Dexie2.prototype.open = function() {
        var _this = this;
        return usePSD(
          globalPSD,
          function() {
            return dexieOpen(_this);
          }
        );
      };
      Dexie2.prototype._close = function() {
        this.on.close.fire(new CustomEvent("close"));
        var state2 = this._state;
        connections.remove(this);
        if (this.idbdb) {
          try {
            this.idbdb.close();
          } catch (e) {
          }
          this.idbdb = null;
        }
        if (!state2.isBeingOpened) {
          state2.dbReadyPromise = new DexiePromise(function(resolve) {
            state2.dbReadyResolve = resolve;
          });
          state2.openCanceller = new DexiePromise(function(_, reject) {
            state2.cancelOpen = reject;
          });
        }
      };
      Dexie2.prototype.close = function(_a2) {
        var _b = _a2 === void 0 ? { disableAutoOpen: true } : _a2, disableAutoOpen = _b.disableAutoOpen;
        var state2 = this._state;
        if (disableAutoOpen) {
          if (state2.isBeingOpened) {
            state2.cancelOpen(new exceptions.DatabaseClosed());
          }
          this._close();
          state2.autoOpen = false;
          state2.dbOpenError = new exceptions.DatabaseClosed();
        } else {
          this._close();
          state2.autoOpen = this._options.autoOpen || state2.isBeingOpened;
          state2.openComplete = false;
          state2.dbOpenError = null;
        }
      };
      Dexie2.prototype.delete = function(closeOptions) {
        var _this = this;
        if (closeOptions === void 0) {
          closeOptions = { disableAutoOpen: true };
        }
        var hasInvalidArguments = arguments.length > 0 && typeof arguments[0] !== "object";
        var state2 = this._state;
        return new DexiePromise(function(resolve, reject) {
          var doDelete = function() {
            _this.close(closeOptions);
            var req = _this._deps.indexedDB.deleteDatabase(_this.name);
            req.onsuccess = wrap(function() {
              _onDatabaseDeleted(_this._deps, _this.name);
              resolve();
            });
            req.onerror = eventRejectHandler(reject);
            req.onblocked = _this._fireOnBlocked;
          };
          if (hasInvalidArguments)
            throw new exceptions.InvalidArgument("Invalid closeOptions argument to db.delete()");
          if (state2.isBeingOpened) {
            state2.dbReadyPromise.then(doDelete);
          } else {
            doDelete();
          }
        });
      };
      Dexie2.prototype.backendDB = function() {
        return this.idbdb;
      };
      Dexie2.prototype.isOpen = function() {
        return this.idbdb !== null;
      };
      Dexie2.prototype.hasBeenClosed = function() {
        var dbOpenError = this._state.dbOpenError;
        return dbOpenError && dbOpenError.name === "DatabaseClosedError";
      };
      Dexie2.prototype.hasFailed = function() {
        return this._state.dbOpenError !== null;
      };
      Dexie2.prototype.dynamicallyOpened = function() {
        return this._state.autoSchema;
      };
      Object.defineProperty(Dexie2.prototype, "tables", {
        get: function() {
          var _this = this;
          return keys(this._allTables).map(function(name) {
            return _this._allTables[name];
          });
        },
        enumerable: false,
        configurable: true
      });
      Dexie2.prototype.transaction = function() {
        var args = extractTransactionArgs.apply(this, arguments);
        return this._transaction.apply(this, args);
      };
      Dexie2.prototype._transaction = function(mode, tables, scopeFunc) {
        var _this = this;
        var parentTransaction = PSD.trans;
        if (!parentTransaction || parentTransaction.db !== this || mode.indexOf("!") !== -1)
          parentTransaction = null;
        var onlyIfCompatible = mode.indexOf("?") !== -1;
        mode = mode.replace("!", "").replace("?", "");
        var idbMode, storeNames;
        try {
          storeNames = tables.map(function(table) {
            var storeName = table instanceof _this.Table ? table.name : table;
            if (typeof storeName !== "string")
              throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");
            return storeName;
          });
          if (mode == "r" || mode === READONLY)
            idbMode = READONLY;
          else if (mode == "rw" || mode == READWRITE)
            idbMode = READWRITE;
          else
            throw new exceptions.InvalidArgument("Invalid transaction mode: " + mode);
          if (parentTransaction) {
            if (parentTransaction.mode === READONLY && idbMode === READWRITE) {
              if (onlyIfCompatible) {
                parentTransaction = null;
              } else
                throw new exceptions.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");
            }
            if (parentTransaction) {
              storeNames.forEach(function(storeName) {
                if (parentTransaction && parentTransaction.storeNames.indexOf(storeName) === -1) {
                  if (onlyIfCompatible) {
                    parentTransaction = null;
                  } else
                    throw new exceptions.SubTransaction("Table " + storeName + " not included in parent transaction.");
                }
              });
            }
            if (onlyIfCompatible && parentTransaction && !parentTransaction.active) {
              parentTransaction = null;
            }
          }
        } catch (e) {
          return parentTransaction ? parentTransaction._promise(null, function(_, reject) {
            reject(e);
          }) : rejection(e);
        }
        var enterTransaction = enterTransactionScope.bind(null, this, idbMode, storeNames, parentTransaction, scopeFunc);
        return parentTransaction ? parentTransaction._promise(idbMode, enterTransaction, "lock") : PSD.trans ? usePSD(PSD.transless, function() {
          return _this._whenReady(enterTransaction);
        }) : this._whenReady(enterTransaction);
      };
      Dexie2.prototype.table = function(tableName) {
        if (!hasOwn(this._allTables, tableName)) {
          throw new exceptions.InvalidTable("Table ".concat(tableName, " does not exist"));
        }
        return this._allTables[tableName];
      };
      return Dexie2;
    })();
    symbolObservable = typeof Symbol !== "undefined" && "observable" in Symbol ? Symbol.observable : "@@observable";
    Observable = (function() {
      function Observable2(subscribe2) {
        this._subscribe = subscribe2;
      }
      Observable2.prototype.subscribe = function(x, error, complete) {
        return this._subscribe(!x || typeof x === "function" ? { next: x, error, complete } : x);
      };
      Observable2.prototype[symbolObservable] = function() {
        return this;
      };
      return Observable2;
    })();
    try {
      domDeps = {
        indexedDB: _global.indexedDB || _global.mozIndexedDB || _global.webkitIndexedDB || _global.msIndexedDB,
        IDBKeyRange: _global.IDBKeyRange || _global.webkitIDBKeyRange
      };
    } catch (e) {
      domDeps = { indexedDB: null, IDBKeyRange: null };
    }
    Dexie = Dexie$1;
    props(Dexie, __assign(__assign({}, fullNameExceptions), {
      delete: function(databaseName) {
        var db2 = new Dexie(databaseName, { addons: [] });
        return db2.delete();
      },
      exists: function(name) {
        return new Dexie(name, { addons: [] }).open().then(function(db2) {
          db2.close();
          return true;
        }).catch("NoSuchDatabaseError", function() {
          return false;
        });
      },
      getDatabaseNames: function(cb) {
        try {
          return getDatabaseNames(Dexie.dependencies).then(cb);
        } catch (_a2) {
          return rejection(new exceptions.MissingAPI());
        }
      },
      defineClass: function() {
        function Class(content) {
          extend(this, content);
        }
        return Class;
      },
      ignoreTransaction: function(scopeFunc) {
        return PSD.trans ? usePSD(PSD.transless || globalPSD, scopeFunc) : scopeFunc();
      },
      vip,
      async: function(generatorFn) {
        return function() {
          try {
            var rv = awaitIterator(generatorFn.apply(this, arguments));
            if (!rv || typeof rv.then !== "function")
              return DexiePromise.resolve(rv);
            return rv;
          } catch (e) {
            return rejection(e);
          }
        };
      },
      spawn: function(generatorFn, args, thiz) {
        try {
          var rv = awaitIterator(generatorFn.apply(thiz, args || []));
          if (!rv || typeof rv.then !== "function")
            return DexiePromise.resolve(rv);
          return rv;
        } catch (e) {
          return rejection(e);
        }
      },
      currentTransaction: {
        get: function() {
          return PSD.trans || null;
        }
      },
      waitFor: function(promiseOrFunction, optionalTimeout) {
        var promise = DexiePromise.resolve(typeof promiseOrFunction === "function" ? Dexie.ignoreTransaction(promiseOrFunction) : promiseOrFunction).timeout(optionalTimeout || 6e4);
        return PSD.trans ? PSD.trans.waitFor(promise) : promise;
      },
      Promise: DexiePromise,
      debug: {
        get: function() {
          return debug;
        },
        set: function(value) {
          setDebug(value);
        }
      },
      derive,
      extend,
      props,
      override,
      Events,
      on: globalEvents,
      liveQuery,
      extendObservabilitySet,
      getByKeyPath,
      setByKeyPath,
      delByKeyPath,
      shallowClone,
      deepClone,
      getObjectDiff,
      cmp,
      asap: asap$1,
      minKey,
      addons: [],
      connections: {
        get: connections.toArray
      },
      errnames,
      dependencies: domDeps,
      cache,
      semVer: DEXIE_VERSION,
      version: DEXIE_VERSION.split(".").map(function(n) {
        return parseInt(n);
      }).reduce(function(p, c, i) {
        return p + c / Math.pow(10, i * 2);
      })
    }));
    Dexie.maxKey = getMaxKey(Dexie.dependencies.IDBKeyRange);
    if (typeof dispatchEvent !== "undefined" && typeof addEventListener !== "undefined") {
      globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME, function(updatedParts) {
        if (!propagatingLocally) {
          var event_1;
          event_1 = new CustomEvent(STORAGE_MUTATED_DOM_EVENT_NAME, {
            detail: updatedParts
          });
          propagatingLocally = true;
          dispatchEvent(event_1);
          propagatingLocally = false;
        }
      });
      addEventListener(STORAGE_MUTATED_DOM_EVENT_NAME, function(_a2) {
        var detail = _a2.detail;
        if (!propagatingLocally) {
          propagateLocally(detail);
        }
      });
    }
    propagatingLocally = false;
    createBC = function() {
    };
    if (typeof BroadcastChannel !== "undefined") {
      createBC = function() {
        bc = new BroadcastChannel(STORAGE_MUTATED_DOM_EVENT_NAME);
        bc.onmessage = function(ev) {
          return ev.data && propagateLocally(ev.data);
        };
      };
      createBC();
      if (typeof bc.unref === "function") {
        bc.unref();
      }
      globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME, function(changedParts) {
        if (!propagatingLocally) {
          bc.postMessage(changedParts);
        }
      });
    }
    if (typeof addEventListener !== "undefined") {
      addEventListener("pagehide", function(event) {
        if (!Dexie$1.disableBfCache && event.persisted) {
          if (debug)
            console.debug("Dexie: handling persisted pagehide");
          bc === null || bc === void 0 ? void 0 : bc.close();
          for (var _i = 0, _a2 = connections.toArray(); _i < _a2.length; _i++) {
            var db2 = _a2[_i];
            db2.close({ disableAutoOpen: false });
          }
        }
      });
      addEventListener("pageshow", function(event) {
        if (!Dexie$1.disableBfCache && event.persisted) {
          if (debug)
            console.debug("Dexie: handling persisted pageshow");
          createBC();
          propagateLocally({ all: new RangeSet(-Infinity, [[]]) });
        }
      });
    }
    DexiePromise.rejectionMapper = mapError;
    setDebug(debug);
  }
});

// ../../../tmp/meuauto-ixEGPR/js/migrations.js
function applySchema(db2) {
  for (const v of SCHEMA_VERSIONS) {
    const def = db2.version(v.version).stores(v.stores);
    if (v.upgrade) def.upgrade(v.upgrade);
  }
}
var SCHEMA_VERSIONS, LATEST_VERSION, TABLE_LABELS;
var init_migrations = __esm({
  "../../../tmp/meuauto-ixEGPR/js/migrations.js"() {
    SCHEMA_VERSIONS = [
      {
        version: 1,
        stores: {
          owners: "id",
          vehicles: "id, status, category, createdAt",
          odometers: "id, vehicleId, [vehicleId+date], [vehicleId+odometer], source",
          maintenance: "id, vehicleId, [vehicleId+date], [vehicleId+category], type, planId, odometer",
          maintenancePlans: "id, vehicleId, [vehicleId+catalogKey], category",
          fuelRecords: "id, vehicleId, [vehicleId+date], [vehicleId+odometer], fuelType",
          expenses: "id, vehicleId, [vehicleId+date], [vehicleId+category], [linkedTable+linkedId]",
          documents: "id, vehicleId, ownerId, type, expirationDate, [vehicleId+expirationDate]",
          occurrences: "id, vehicleId, [vehicleId+date], type, status, linkedMaintenanceId",
          trips: "id, vehicleId, [vehicleId+startDate]",
          reminders: "id, vehicleId, &dedupeKey, category, state, dueDate, dueOdometer",
          attachments: "id, [parentTable+parentId], vehicleId, mimeType",
          settings: "key"
        },
        // A v1 não tem dados anteriores para converter.
        upgrade: null
      }
    ];
    LATEST_VERSION = SCHEMA_VERSIONS.at(-1).version;
    TABLE_LABELS = {
      owners: "Proprietários",
      vehicles: "Veículos",
      odometers: "Quilometragens",
      maintenance: "Manutenções realizadas",
      maintenancePlans: "Planos de manutenção",
      fuelRecords: "Abastecimentos",
      expenses: "Despesas",
      documents: "Documentos",
      occurrences: "Ocorrências (diário)",
      trips: "Viagens",
      reminders: "Alertas",
      attachments: "Anexos",
      settings: "Configurações"
    };
  }
});

// ../../../tmp/meuauto-ixEGPR/js/utils.js
function uuid() {
  if (globalThis.crypto?.randomUUID) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    return (c === "x" ? r : r & 3 | 8).toString(16);
  });
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ESC[c]);
}
function html(strings, ...values) {
  let out = strings[0];
  values.forEach((v, i) => {
    out += render(v) + strings[i + 1];
  });
  return new SafeHtml(out);
}
function render(v) {
  if (v instanceof SafeHtml) return v.s;
  if (Array.isArray(v)) return v.map(render).join("");
  if (v === false || v === null || v === void 0) return "";
  return escapeHtml(v);
}
function toISODate(d) {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function parseISODate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s || "")) return null;
  const [y, m, d] = s.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.getMonth() === m - 1 ? date : null;
}
function addMonths(iso, months) {
  const d = parseISODate(iso);
  if (!d) return null;
  const day = d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + months);
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(day, last));
  return toISODate(d);
}
function daysBetween(fromIso, toIso) {
  const a = parseISODate(fromIso), b = parseISODate(toIso);
  if (!a || !b) return null;
  return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);
}
function formatDate(iso) {
  const d = parseISODate(iso);
  return d ? d.toLocaleDateString("pt-BR") : "—";
}
function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return "—";
  const units = ["B", "KB", "MB", "GB"];
  let i = 0, v = bytes;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v.toLocaleString("pt-BR", { maximumFractionDigits: i ? 1 : 0 })} ${units[i]}`;
}
var ESC, SafeHtml, raw, todayISO, brl, num, formatBRL, formatKm, formatNumber;
var init_utils = __esm({
  "../../../tmp/meuauto-ixEGPR/js/utils.js"() {
    ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    SafeHtml = class {
      constructor(s) {
        this.s = s;
      }
      toString() {
        return this.s;
      }
    };
    raw = (s) => new SafeHtml(s);
    todayISO = () => toISODate(/* @__PURE__ */ new Date());
    brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
    num = new Intl.NumberFormat("pt-BR");
    formatBRL = (v) => Number.isFinite(v) ? brl.format(v) : "—";
    formatKm = (v) => Number.isFinite(v) ? `${num.format(Math.round(v))} km` : "—";
    formatNumber = (v, digits = 1) => Number.isFinite(v) ? v.toLocaleString("pt-BR", { minimumFractionDigits: digits, maximumFractionDigits: digits }) : "—";
  }
});

// ../../../tmp/meuauto-ixEGPR/js/database.js
function openDatabase() {
  if (!ready) {
    ready = (async () => {
      try {
        if (!("indexedDB" in globalThis)) throw new Error("IndexedDB não existe neste navegador.");
        await db.open();
        await ensureDefaults();
        return { ok: true };
      } catch (error) {
        console.warn("Falha ao abrir o banco:", error?.name);
        return { ok: false, error };
      }
    })();
  }
  return ready;
}
async function ensureDefaults() {
  await db.transaction("rw", db.owners, db.settings, async () => {
    if (await db.owners.count() === 0) {
      const id = uuid();
      await db.owners.add({ id, name: "", createdAt: (/* @__PURE__ */ new Date()).toISOString() });
      await db.settings.put({ key: "defaultOwnerId", value: id });
    }
    if (!await db.settings.get("installedAt")) {
      await db.settings.put({ key: "installedAt", value: (/* @__PURE__ */ new Date()).toISOString() });
    }
  });
}
function describeDbError(error) {
  const name = error?.name || error?.inner?.name || "";
  if (name === "QuotaExceededError") return "O armazenamento do aparelho está cheio. Libere espaço ou exclua anexos grandes.";
  if (name === "SecurityError" || name === "InvalidStateError") return "Este navegador não permite salvar dados aqui (modo privado ou página incorporada).";
  if (name === "VersionError") return "O banco foi criado por uma versão mais nova do app. Atualize a página.";
  return "Não foi possível acessar o banco de dados local.";
}
var DB_NAME, db, ready;
var init_database = __esm({
  "../../../tmp/meuauto-ixEGPR/js/database.js"() {
    init_dexie_module();
    init_migrations();
    init_utils();
    DB_NAME = "meuauto";
    db = new Dexie$1(DB_NAME);
    applySchema(db);
    ready = null;
  }
});

// ../../../tmp/meuauto-ixEGPR/js/state.js
function getState() {
  return state;
}
function setState(patch) {
  const changed = Object.keys(patch).filter((k) => state[k] !== patch[k]);
  Object.assign(state, patch);
  for (const key of changed) (listeners.get(key) || []).forEach((fn) => fn(state[key], state));
  if (changed.length) (listeners.get("*") || []).forEach((fn) => fn(state));
}
function subscribe(key, fn) {
  if (!listeners.has(key)) listeners.set(key, /* @__PURE__ */ new Set());
  listeners.get(key).add(fn);
  return () => listeners.get(key).delete(fn);
}
var listeners, state;
var init_state = __esm({
  "../../../tmp/meuauto-ixEGPR/js/state.js"() {
    listeners = /* @__PURE__ */ new Map();
    state = {
      dbReady: false,
      dbError: null,
      activeVehicleId: null,
      vehiclesVersion: 0,
      online: navigator.onLine
    };
  }
});

// ../../../tmp/meuauto-ixEGPR/js/icons.js
function icon(name, { size = 22, label = "" } = {}) {
  const body = PATHS[name] || "";
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${a11y}>${body}</svg>`;
}
var PATHS;
var init_icons = __esm({
  "../../../tmp/meuauto-ixEGPR/js/icons.js"() {
    PATHS = {
      "house": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
      "wrench": '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />',
      "fuel": '<path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5" /><path d="M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16" /><path d="M2 21h13" /><path d="M3 9h11" />',
      "wallet": '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />',
      "ellipsis": '<circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />',
      "car": '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" />',
      "file-text": '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />',
      "notebook-pen": '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" /><path d="M2 6h4" /><path d="M2 10h4" /><path d="M2 14h4" /><path d="M2 18h4" /><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />',
      "map-pin": '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" />',
      "chart-column": '<path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />',
      "bell": '<path d="M10.268 21a2 2 0 0 0 3.464 0" /><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />',
      "settings": '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" />',
      "plus": '<path d="M5 12h14" /><path d="M12 5v14" />',
      "x": '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
      "check": '<path d="M20 6 9 17l-5-5" />',
      "triangle-alert": '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" />',
      "circle-alert": '<circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12" /><line x1="12" x2="12.01" y1="16" y2="16" />',
      "info": '<circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />',
      "hard-drive": '<path d="M10 16h.01" /><path d="M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" /><path d="M21.946 12.013H2.054" /><path d="M6 16h.01" />',
      "wifi-off": '<path d="M12 20h.01" /><path d="M8.5 16.429a5 5 0 0 1 7 0" /><path d="M5 12.859a10 10 0 0 1 5.17-2.69" /><path d="M19 12.859a10 10 0 0 0-2.007-1.523" /><path d="M2 8.82a15 15 0 0 1 4.177-2.643" /><path d="M22 8.82a15 15 0 0 0-11.288-3.764" /><path d="m2 2 20 20" />',
      "moon": '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />',
      "sun": '<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />',
      "chevron-right": '<path d="m9 18 6-6-6-6" />',
      "gauge": '<path d="m12 14 4-4" /><path d="M3.34 19a10 10 0 1 1 17.32 0" />',
      "download": '<path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" />',
      "upload": '<path d="M12 3v12" /><path d="m17 8-5-5-5 5" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />',
      "trash-2": '<path d="M10 11v6" /><path d="M14 11v6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />',
      "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" />',
      "database": '<ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14a9 3 0 0 0 18 0V5" /><path d="M3 12a9 3 0 0 0 18 0" />',
      "refresh-cw": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" />',
      "paperclip": '<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" />',
      "image": '<rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />',
      "file": '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" />',
      "external-link": '<path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />',
      "id-card": '<path d="M13 19a4 4 0 0 0-8 0" /><path d="M16 10h2" /><path d="M16 14h2" /><circle cx="9" cy="12" r="3" /><rect x="2" y="5" width="20" height="14" rx="2" />',
      "route": '<path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15" /><circle cx="18" cy="19" r="3" /><circle cx="6" cy="5" r="3" />',
      "clock": '<circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />'
    };
  }
});

// ../../../tmp/meuauto-ixEGPR/js/services/settingsService.js
async function getSetting(key, fallback = null) {
  if (!getState().dbReady) return memory.has(key) ? memory.get(key) : fallback;
  const row = await db.settings.get(key);
  return row ? row.value : fallback;
}
async function setSetting(key, value) {
  memory.set(key, value);
  if (!getState().dbReady) return;
  await db.settings.put({ key, value });
}
var memory;
var init_settingsService = __esm({
  "../../../tmp/meuauto-ixEGPR/js/services/settingsService.js"() {
    init_database();
    init_state();
    memory = /* @__PURE__ */ new Map();
  }
});

// ../../../tmp/meuauto-ixEGPR/js/validation.js
function required(value, label) {
  return value === void 0 || value === null || String(value).trim() === "" ? `${label} é obrigatório.` : null;
}
function positiveNumber(value, label, { allowZero = false, max = Infinity } = {}) {
  if (value === "" || value === null || value === void 0) return null;
  const n = Number(value);
  if (!Number.isFinite(n)) return `${label} precisa ser um número.`;
  if (allowZero ? n < 0 : n <= 0) return `${label} precisa ser maior que zero.`;
  if (n > max) return `${label} parece alto demais. Confira o valor.`;
  return null;
}
function validDate(value, label, { notFuture = false } = {}) {
  if (!value) return null;
  if (!parseISODate(value)) return `${label} não é uma data válida.`;
  if (notFuture && value > todayISO()) return `${label} não pode estar no futuro.`;
  return null;
}
function checkOdometer(value, current2) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0 || n > 3e6) return "invalid";
  if (Number.isFinite(current2) && n < current2) return "lower";
  return "ok";
}
function plate(value) {
  if (!value) return null;
  const v = String(value).toUpperCase().replace(/[^A-Z0-9]/g, "");
  return /^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(v) ? null : "Placa inválida. Use o formato ABC1234 ou ABC1D23.";
}
function collect(rules) {
  const errors = rules.filter(Boolean);
  return { ok: errors.length === 0, errors };
}
var init_validation = __esm({
  "../../../tmp/meuauto-ixEGPR/js/validation.js"() {
    init_utils();
  }
});

// ../../../tmp/meuauto-ixEGPR/js/catalogs.js
function categoryProfile(category2) {
  switch (category2) {
    case "Motocicleta":
      return { engineLabel: "Cilindrada (cc)", enginePlaceholder: "160", transmissions: MOTO_TRANSMISSIONS, extras: [] };
    case "Caminhão":
      return {
        engineLabel: "Motorização",
        enginePlaceholder: "6.7 turbo diesel",
        transmissions: CAR_TRANSMISSIONS,
        extras: [
          { id: "axles", label: "Número de eixos", type: "number", attrs: { min: 2, max: 9, step: 1, inputmode: "numeric" } },
          { id: "loadCapacity", label: "Capacidade de carga (toneladas)", type: "number", attrs: { min: 0, step: "0.1", inputmode: "decimal" } }
        ]
      };
    case "Caminhonete":
    case "Utilitário":
      return {
        engineLabel: "Motorização",
        enginePlaceholder: "2.0 diesel",
        transmissions: CAR_TRANSMISSIONS,
        extras: [{ id: "loadCapacity", label: "Capacidade de carga (kg)", type: "number", attrs: { min: 0, step: 1, inputmode: "numeric" } }]
      };
    default:
      return { engineLabel: "Motorização", enginePlaceholder: "1.0 turbo", transmissions: CAR_TRANSMISSIONS, extras: [] };
  }
}
var VEHICLE_CATEGORIES, FUEL_TYPES, CAR_TRANSMISSIONS, MOTO_TRANSMISSIONS, VEHICLE_TABLES, FUEL_RECORD_TYPES, isElectric, EXPENSE_CATEGORIES, PAYMENT_METHODS, DOCUMENT_TYPES, PERSONAL_DOCUMENTS, DOCUMENT_STATUS, OCCURRENCE_TYPES, OCCURRENCE_STATUS;
var init_catalogs = __esm({
  "../../../tmp/meuauto-ixEGPR/js/catalogs.js"() {
    VEHICLE_CATEGORIES = ["Automóvel", "Motocicleta", "Caminhonete", "SUV", "Caminhão", "Utilitário", "Outros"];
    FUEL_TYPES = ["Flex (gasolina e etanol)", "Gasolina", "Etanol", "Diesel", "GNV", "Elétrico", "Híbrido", "Outros"];
    CAR_TRANSMISSIONS = ["Manual", "Automática", "Automatizada", "CVT"];
    MOTO_TRANSMISSIONS = ["Manual", "Semiautomática", "Automática (CVT/scooter)"];
    VEHICLE_TABLES = ["odometers", "maintenance", "maintenancePlans", "fuelRecords", "expenses", "documents", "occurrences", "trips", "reminders", "attachments"];
    FUEL_RECORD_TYPES = ["Gasolina", "Gasolina aditivada", "Etanol", "Diesel", "Diesel S10", "GNV", "Elétrico", "Outros"];
    isElectric = (t) => t === "Elétrico";
    EXPENSE_CATEGORIES = ["Combustível", "Manutenção", "Seguro", "IPVA", "Licenciamento", "Multas", "Estacionamento", "Pedágio", "Lavagem", "Acessórios", "Outros"];
    PAYMENT_METHODS = ["Pix", "Cartão de crédito", "Cartão de débito", "Dinheiro", "Boleto", "Transferência", "Outro"];
    DOCUMENT_TYPES = ["IPVA", "Licenciamento", "Seguro", "Multa", "CNH", "Outros"];
    PERSONAL_DOCUMENTS = ["CNH"];
    DOCUMENT_STATUS = ["Pendente", "Pago", "Em dia (informado por você)", "Em recurso", "Outro"];
    OCCURRENCE_TYPES = ["Buraco ou impacto", "Ruído", "Vibração", "Problema mecânico", "Luz de advertência no painel", "Viagem", "Acidente", "Observação geral"];
    OCCURRENCE_STATUS = ["Aberta", "Em acompanhamento", "Resolvida"];
  }
});

// ../../../tmp/meuauto-ixEGPR/js/calculations.js
function nextDue(plan) {
  const hasKm = plan.intervalKm > 0 && Number.isFinite(plan.lastOdometer);
  const hasMonths = plan.intervalMonths > 0 && !!plan.lastDate;
  return {
    dueOdometer: hasKm ? plan.lastOdometer + plan.intervalKm : null,
    dueDate: hasMonths ? addMonths(plan.lastDate, plan.intervalMonths) : null
  };
}
function dueStatus(due, currentOdometer2, todayIso) {
  const { dueDate = null, dueOdometer = null } = due || {};
  const results = [];
  let kmLeft = null, daysLeft = null;
  if (Number.isFinite(dueOdometer) && Number.isFinite(currentOdometer2)) {
    kmLeft = dueOdometer - currentOdometer2;
    const warn = Math.max(0, due.warnKm ?? 0);
    results.push(kmLeft < 0 ? STATUS.OVERDUE : kmLeft <= warn ? STATUS.WARN : STATUS.OK);
  }
  if (dueDate && todayIso) {
    daysLeft = daysBetween(todayIso, dueDate);
    const warn = Math.max(0, due.warnDays ?? 0);
    results.push(daysLeft < 0 ? STATUS.OVERDUE : daysLeft <= warn ? STATUS.WARN : STATUS.OK);
  }
  if (!results.length) return { status: STATUS.NONE, dueOdometer, dueDate, kmLeft, daysLeft };
  const status = [STATUS.OVERDUE, STATUS.WARN, STATUS.OK].find((s) => results.includes(s));
  return { status, dueOdometer, dueDate, kmLeft, daysLeft };
}
function maintenanceStatus(plan, currentOdometer2, todayIso) {
  if (!plan) return { status: STATUS.NONE };
  const { dueOdometer, dueDate } = nextDue(plan);
  if (dueOdometer === null && dueDate === null) return { status: STATUS.NONE, dueOdometer, dueDate };
  return dueStatus({ dueDate, dueOdometer, warnDays: plan.warnDays, warnKm: plan.warnKm }, currentOdometer2, todayIso);
}
function effectiveLast(plan, records = []) {
  const candidates = [];
  if (plan.baselineDate || Number.isFinite(plan.baselineOdometer)) {
    candidates.push({ date: plan.baselineDate || null, odometer: Number.isFinite(plan.baselineOdometer) ? plan.baselineOdometer : null });
  }
  for (const r of records) if (r.planId === plan.id) candidates.push({ date: r.date || null, odometer: Number.isFinite(r.odometer) ? r.odometer : null });
  if (!candidates.length) return { lastDate: null, lastOdometer: null };
  candidates.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")) || (b.odometer ?? -1) - (a.odometer ?? -1));
  const latest = candidates[0];
  return { lastDate: latest.date, lastOdometer: latest.odometer };
}
function fuelEconomy(records) {
  const sorted = [...records].filter((r) => Number.isFinite(r.odometer) && r.liters > 0).sort((a, b) => a.odometer - b.odometer || String(a.date).localeCompare(String(b.date)));
  const segments = [];
  let start = null, liters = 0;
  for (const r of sorted) {
    if (start === null) {
      if (r.fullTank) {
        start = r;
        liters = 0;
      }
      continue;
    }
    liters += r.liters;
    if (r.fullTank) {
      const distance = r.odometer - start.odometer;
      if (distance > 0) segments.push({ fromOdometer: start.odometer, toOdometer: r.odometer, toDate: r.date ?? null, distance, liters, kmPerLiter: distance / liters });
      start = r;
      liters = 0;
    }
  }
  if (!segments.length) return { average: null, segments };
  const totalDistance = segments.reduce((s, x) => s + x.distance, 0);
  const totalLiters = segments.reduce((s, x) => s + x.liters, 0);
  return { average: totalDistance / totalLiters, segments };
}
function costPerKm(totalCost, distance) {
  if (!(distance > 0) || !Number.isFinite(totalCost)) return null;
  return totalCost / distance;
}
function sumExpenses(expenses) {
  return expenses.filter((e) => !e.linkedTable).reduce((s, e) => s + (Number(e.amount) || 0), 0);
}
function currentOdometer(readings) {
  const values = readings.filter((r) => !r.superseded).map((r) => r.odometer).filter(Number.isFinite);
  return values.length ? Math.max(...values) : null;
}
function monthlyCost({ fuel = [], maintenance = [], expenses = [] }, monthPrefix) {
  const inMonth = (r) => String(r.date || "").startsWith(monthPrefix);
  const f = fuel.filter(inMonth).reduce((s, r) => s + (Number(r.total) || 0), 0);
  const m = maintenance.filter(inMonth).reduce((s, r) => s + (Number(r.cost) || 0), 0);
  const e = sumExpenses(expenses.filter(inMonth));
  return { fuel: f, maintenance: m, expenses: e, total: f + m + e };
}
function completeFuelValues({ liters, pricePerLiter, total }) {
  const L = Number(liters) || null, P = Number(pricePerLiter) || null, T = Number(total) || null;
  if (L && P && !T) return { liters: L, pricePerLiter: P, total: round(L * P) };
  if (L && T && !P) return { liters: L, pricePerLiter: round(T / L, 3), total: T };
  if (P && T && !L) return { liters: round(T / P, 3), pricePerLiter: P, total: T };
  if (L && P && T) return { liters: L, pricePerLiter: P, total: T };
  return null;
}
function averagePricePerLiter(records) {
  const valid = records.filter((r) => r.liters > 0 && r.total > 0);
  const liters = valid.reduce((s, r) => s + r.liters, 0);
  return liters ? valid.reduce((s, r) => s + r.total, 0) / liters : null;
}
function distanceInPeriod(readings, fromIso = null, toIso = null) {
  const valid = readings.filter((r) => !r.superseded && Number.isFinite(r.odometer) && r.date).sort((a, b) => a.date.localeCompare(b.date) || a.odometer - b.odometer);
  const inside = valid.filter((r) => (!fromIso || r.date >= fromIso) && (!toIso || r.date <= toIso));
  if (!inside.length) return null;
  const before = fromIso ? valid.filter((r) => r.date < fromIso).at(-1) : null;
  const start = before ? before.odometer : Math.min(...inside.map((r) => r.odometer));
  const end = Math.max(...inside.map((r) => r.odometer));
  const d = end - start;
  return d > 0 ? d : null;
}
function unifiedCosts({ fuel = [], maintenance = [], expenses = [] }) {
  return [
    ...fuel.filter((r) => Number(r.total) > 0).map((r) => ({ date: r.date, amount: Number(r.total), category: "Combustível", source: "fuelRecords", id: r.id })),
    ...maintenance.filter((r) => Number(r.cost) > 0).map((r) => ({ date: r.date, amount: Number(r.cost), category: "Manutenção", source: "maintenance", id: r.id })),
    ...expenses.filter((e) => !e.linkedTable && Number(e.amount) > 0).map((e) => ({ date: e.date, amount: Number(e.amount), category: e.category || "Outros", source: "expenses", id: e.id }))
  ];
}
function filterPeriod(items, fromIso = null, toIso = null) {
  return items.filter((i) => i.date && (!fromIso || i.date >= fromIso) && (!toIso || i.date <= toIso));
}
function sumBy(items, keyFn) {
  const out = {};
  for (const i of items) {
    const k = keyFn(i);
    out[k] = (out[k] || 0) + i.amount;
  }
  return out;
}
function monthRange(fromIso, toIso) {
  const out = [];
  let [y, m] = fromIso.slice(0, 7).split("-").map(Number);
  const [ty, tm] = toIso.slice(0, 7).split("-").map(Number);
  while (y < ty || y === ty && m <= tm) {
    out.push(`${y}-${String(m).padStart(2, "0")}`);
    m++;
    if (m > 12) {
      m = 1;
      y++;
    }
  }
  return out;
}
var STATUS, STATUS_LABEL, STATUS_ORDER, round, byMonth, byYear, byCategory;
var init_calculations = __esm({
  "../../../tmp/meuauto-ixEGPR/js/calculations.js"() {
    init_utils();
    STATUS = Object.freeze({
      OK: "em-dia",
      WARN: "atencao",
      OVERDUE: "vencido",
      NONE: "sem-registro"
    });
    STATUS_LABEL = {
      "em-dia": "Em dia",
      "atencao": "Atenção",
      "vencido": "Vencido",
      "sem-registro": "Sem registro"
    };
    STATUS_ORDER = { "vencido": 0, "atencao": 1, "em-dia": 2, "sem-registro": 3 };
    round = (v, d = 2) => Math.round(v * 10 ** d) / 10 ** d;
    byMonth = (items) => sumBy(items, (i) => i.date.slice(0, 7));
    byYear = (items) => sumBy(items, (i) => i.date.slice(0, 4));
    byCategory = (items) => sumBy(items, (i) => i.category);
  }
});

// ../../../tmp/meuauto-ixEGPR/js/services/odometerService.js
async function listReadings(vehicleId) {
  const rows = await db.odometers.where("vehicleId").equals(vehicleId).toArray();
  return rows.sort((a, b) => b.date.localeCompare(a.date) || String(b.createdAt).localeCompare(String(a.createdAt)));
}
async function getCurrent(vehicleId) {
  return currentOdometer(await db.odometers.where("vehicleId").equals(vehicleId).toArray());
}
async function addReading(vehicleId, { odometer, date = todayISO(), source = "manual", sourceId = null, note = "" }, { correct = false } = {}) {
  const value = Number(odometer);
  return db.transaction("rw", db.odometers, async () => {
    const all = await db.odometers.where("vehicleId").equals(vehicleId).toArray();
    const current2 = currentOdometer(all);
    const check = checkOdometer(value, current2);
    if (check === "invalid") return { status: "invalid", current: current2 };
    if (check === "lower" && !correct) return { status: "lower", current: current2 };
    if (check === "lower") {
      const higher = all.filter((r) => !r.superseded && r.odometer > value);
      await Promise.all(higher.map((r) => db.odometers.update(r.id, { superseded: true })));
    }
    await db.odometers.add({ id: uuid(), vehicleId, date, odometer: value, source, sourceId, note, createdAt: (/* @__PURE__ */ new Date()).toISOString() });
    return { status: "saved", current: value };
  });
}
var SOURCE_LABEL;
var init_odometerService = __esm({
  "../../../tmp/meuauto-ixEGPR/js/services/odometerService.js"() {
    init_database();
    init_utils();
    init_calculations();
    init_validation();
    SOURCE_LABEL = { cadastro: "Cadastro do veículo", manual: "Atualização manual", abastecimento: "Abastecimento", manutencao: "Manutenção", viagem: "Viagem" };
  }
});

// ../../../tmp/meuauto-ixEGPR/js/services/attachmentService.js
function validateImageFile(file) {
  if (!file) return "Nenhum arquivo escolhido.";
  if (!file.type.startsWith("image/") && !IMAGE_TYPES.includes(file.type)) return "Escolha uma imagem (JPG, PNG ou WebP).";
  if (file.size > MAX_FILE_BYTES) return "A imagem é maior que 15 MB.";
  return null;
}
async function resizeImage(file, maxSide = MAX_IMAGE_SIDE) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("Não foi possível ler esta imagem. Tente uma foto em JPG ou PNG.");
  }
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale), h = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d").drawImage(bitmap, 0, 0, w, h);
  bitmap.close?.();
  const blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.8));
  if (!blob) throw new Error("Não foi possível processar a imagem.");
  return blob;
}
async function saveAttachment({ parentTable, parentId, vehicleId = null, name, blob, mimeType }) {
  const record = { id: uuid(), parentTable, parentId, vehicleId, name, mimeType: mimeType || blob.type, size: blob.size, blob, createdAt: (/* @__PURE__ */ new Date()).toISOString() };
  await db.attachments.add(record);
  return record;
}
async function attachmentUrl(id) {
  const att = await getAttachment(id);
  if (!att?.blob) return null;
  const url = URL.createObjectURL(att.blob);
  liveUrls.add(url);
  return url;
}
function releaseUrls() {
  liveUrls.forEach((u) => URL.revokeObjectURL(u));
  liveUrls.clear();
}
function validateFile(file) {
  if (!file) return "Nenhum arquivo escolhido.";
  const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
  const isImg = file.type.startsWith("image/");
  if (!isPdf && !isImg) return `"${file.name}" não é imagem nem PDF.`;
  if (isPdf && file.size > MAX_PDF_BYTES) return `"${file.name}" tem mais de 10 MB.`;
  if (isImg && file.size > MAX_FILE_BYTES) return `"${file.name}" tem mais de 15 MB.`;
  return null;
}
async function prepareFile(file) {
  const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
  if (isPdf) return { blob: file, name: file.name, mimeType: "application/pdf" };
  const blob = await resizeImage(file);
  return { blob, name: file.name.replace(/\.[^.]+$/, "") + ".jpg", mimeType: "image/jpeg" };
}
async function spaceWarning(extraBytes = 0) {
  try {
    const { usage, quota } = await navigator.storage.estimate();
    if (!quota) return null;
    if (usage + extraBytes > quota * 0.95) return "O armazenamento do app está quase cheio. Exclua anexos antigos ou faça um backup.";
  } catch {
  }
  return null;
}
async function deleteAttachmentsOf(parentTable, parentId) {
  await db.attachments.where("[parentTable+parentId]").equals([parentTable, parentId]).delete();
}
async function countByParent(parentTable, ids) {
  const out = {};
  for (const id of ids) out[id] = await db.attachments.where("[parentTable+parentId]").equals([parentTable, id]).count();
  return out;
}
var MAX_IMAGE_SIDE, MAX_FILE_BYTES, IMAGE_TYPES, getAttachment, deleteAttachment, liveUrls, ACCEPT, MAX_PDF_BYTES, listAttachments;
var init_attachmentService = __esm({
  "../../../tmp/meuauto-ixEGPR/js/services/attachmentService.js"() {
    init_database();
    init_utils();
    MAX_IMAGE_SIDE = 1600;
    MAX_FILE_BYTES = 15 * 1024 * 1024;
    IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/heic", "image/heif"];
    getAttachment = (id) => id ? db.attachments.get(id) : null;
    deleteAttachment = (id) => id ? db.attachments.delete(id) : null;
    liveUrls = /* @__PURE__ */ new Set();
    ACCEPT = "image/*,application/pdf";
    MAX_PDF_BYTES = 10 * 1024 * 1024;
    listAttachments = (parentTable, parentId) => db.attachments.where("[parentTable+parentId]").equals([parentTable, parentId]).toArray();
  }
});

// ../../../tmp/meuauto-ixEGPR/js/services/vehicleService.js
function normalize(input) {
  const out = {};
  for (const f of FIELDS) {
    let v = input[f];
    if (typeof v === "string") v = v.trim();
    if (v === "" || v === void 0) {
      out[f] = null;
      continue;
    }
    out[f] = NUMERIC.includes(f) ? Number(String(v).replace(",", ".")) : v;
  }
  if (out.plate) out.plate = out.plate.toUpperCase().replace(/[^A-Z0-9]/g, "");
  return out;
}
function validate(data, { odometer } = {}) {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const errors = {
    name: required(data.name, "Nome"),
    category: required(data.category, "Categoria"),
    plate: plate(data.plate),
    yearMfg: positiveNumber(data.yearMfg, "Ano de fabricação", { max: year + 1 }) || (data.yearMfg && data.yearMfg < 1900 ? "Ano de fabricação inválido." : null),
    yearModel: positiveNumber(data.yearModel, "Ano-modelo", { max: year + 2 }) || (data.yearModel && data.yearModel < 1900 ? "Ano-modelo inválido." : null),
    acquiredValue: positiveNumber(data.acquiredValue, "Valor de aquisição", { allowZero: true }),
    acquiredAt: validDate(data.acquiredAt, "Data de aquisição", { notFuture: true }),
    odometer: odometer === void 0 || odometer === "" ? null : positiveNumber(odometer, "Quilometragem", { allowZero: true, max: 3e6 })
  };
  if (!errors.yearModel && !errors.yearMfg && data.yearMfg && data.yearModel && (data.yearModel < data.yearMfg || data.yearModel > data.yearMfg + 1)) {
    errors.yearModel = "O ano-modelo costuma ser igual ou um ano depois do ano de fabricação.";
  }
  const filtered = Object.fromEntries(Object.entries(errors).filter(([, v]) => v));
  return { ok: collect(Object.values(filtered)).ok, errors: filtered };
}
async function listVehicles({ includeArchived = true } = {}) {
  const all = await db.vehicles.orderBy("createdAt").toArray();
  return includeArchived ? all : all.filter((v) => v.status !== "arquivado");
}
async function createVehicle(input, { odometer, photoBlob } = {}) {
  const data = normalize(input);
  const id = uuid();
  const now = (/* @__PURE__ */ new Date()).toISOString();
  await db.transaction("rw", db.vehicles, db.odometers, db.attachments, async () => {
    let photoId = null;
    if (photoBlob) {
      photoId = uuid();
      await db.attachments.add({ id: photoId, parentTable: "vehicles", parentId: id, vehicleId: id, name: "foto.jpg", mimeType: photoBlob.type, size: photoBlob.size, blob: photoBlob, createdAt: now });
    }
    await db.vehicles.add({ ...data, id, photoId, status: "ativo", createdAt: now, updatedAt: now });
    if (odometer !== void 0 && odometer !== null && odometer !== "") {
      await addReading(id, { odometer: Number(odometer), date: todayISO(), source: "cadastro" });
    }
  });
  return id;
}
async function updateVehicle(id, input, { photoBlob, removePhoto = false } = {}) {
  const data = normalize(input);
  const old = await db.vehicles.get(id);
  if (!old) throw new Error("Veículo não encontrado.");
  await db.transaction("rw", db.vehicles, db.attachments, async () => {
    let photoId = old.photoId;
    if ((photoBlob || removePhoto) && photoId) {
      await deleteAttachment(photoId);
      photoId = null;
    }
    if (photoBlob) {
      photoId = uuid();
      await db.attachments.add({ id: photoId, parentTable: "vehicles", parentId: id, vehicleId: id, name: "foto.jpg", mimeType: photoBlob.type, size: photoBlob.size, blob: photoBlob, createdAt: (/* @__PURE__ */ new Date()).toISOString() });
    }
    await db.vehicles.update(id, { ...data, photoId, updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
  });
}
async function countRelated(id) {
  const counts = {};
  for (const t of VEHICLE_TABLES) counts[t] = await db.table(t).where("vehicleId").equals(id).count();
  return counts;
}
async function deleteVehicle(id) {
  const tables = [db.vehicles, ...VEHICLE_TABLES.map((t) => db.table(t))];
  await db.transaction("rw", tables, async () => {
    for (const t of VEHICLE_TABLES) await db.table(t).where("vehicleId").equals(id).delete();
    await db.vehicles.delete(id);
  });
}
function displayName(v) {
  if (!v) return "";
  return v.name || [v.brand, v.model].filter(Boolean).join(" ") || "Veículo sem nome";
}
function subtitle(v) {
  return [v.brand, v.model, v.version, v.yearModel].filter(Boolean).join(" · ");
}
var FIELDS, NUMERIC, getVehicle, archiveVehicle, restoreVehicle;
var init_vehicleService = __esm({
  "../../../tmp/meuauto-ixEGPR/js/services/vehicleService.js"() {
    init_database();
    init_utils();
    init_validation();
    init_catalogs();
    init_odometerService();
    init_attachmentService();
    FIELDS = [
      "name",
      "category",
      "brand",
      "model",
      "version",
      "yearMfg",
      "yearModel",
      "plate",
      "color",
      "fuelType",
      "engine",
      "transmission",
      "acquiredAt",
      "acquiredValue",
      "notes",
      "axles",
      "loadCapacity"
    ];
    NUMERIC = ["yearMfg", "yearModel", "acquiredValue", "axles", "loadCapacity"];
    getVehicle = (id) => id ? db.vehicles.get(id) : null;
    archiveVehicle = (id) => db.vehicles.update(id, { status: "arquivado", updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
    restoreVehicle = (id) => db.vehicles.update(id, { status: "ativo", updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
  }
});

// ../../../tmp/meuauto-ixEGPR/js/services/activeVehicle.js
async function setActiveVehicle(id) {
  setState({ activeVehicleId: id });
  await setSetting("activeVehicleId", id);
}
async function ensureActiveVehicle() {
  const list = await listVehicles({ includeArchived: false });
  const current2 = getState().activeVehicleId;
  if (!list.some((v) => v.id === current2)) await setActiveVehicle(list[0]?.id ?? null);
  return getState().activeVehicleId;
}
async function vehiclesChanged() {
  await ensureActiveVehicle();
  setState({ vehiclesVersion: (getState().vehiclesVersion || 0) + 1 });
}
var init_activeVehicle = __esm({
  "../../../tmp/meuauto-ixEGPR/js/services/activeVehicle.js"() {
    init_state();
    init_settingsService();
    init_vehicleService();
  }
});

// ../../../tmp/meuauto-ixEGPR/js/components/toast.js
function ensureRegion() {
  if (!region) {
    region = document.createElement("div");
    region.className = "toasts";
    region.setAttribute("aria-live", "polite");
    document.body.append(region);
  }
  return region;
}
function toast(message, { type: type2 = "info", action = null, duration = 3500, replaceable = false } = {}) {
  const el = document.createElement("div");
  el.className = `toast toast-${type2}`;
  el.innerHTML = `<span>${escapeHtml(message)}</span>`;
  if (action) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "toast-action";
    btn.textContent = action.label;
    btn.addEventListener("click", () => {
      action.onClick();
      el.remove();
    });
    el.append(btn);
  }
  ensureRegion().querySelectorAll(".toast:not(.has-action)").forEach((t) => t.remove());
  if (action && !replaceable) el.classList.add("has-action");
  ensureRegion().append(el);
  if (duration) setTimeout(() => el.remove(), duration);
  return el;
}
var region;
var init_toast = __esm({
  "../../../tmp/meuauto-ixEGPR/js/components/toast.js"() {
    init_utils();
  }
});

// ../../../tmp/meuauto-ixEGPR/js/components/formField.js
var formField_exports = {};
__export(formField_exports, {
  formField: () => formField,
  showFieldErrors: () => showFieldErrors
});
function formField({ id, label, type: type2 = "text", value = "", help = "", required: required2 = false, attrs = {}, options = null }) {
  const extra = Object.entries(attrs).map(([k, v]) => `${k}="${String(v).replace(/"/g, "&quot;")}"`).join(" ");
  const helpId = help ? `${id}-help` : "";
  const control = type2 === "textarea" ? html`<textarea id="${id}" name="${id}" rows="3" aria-describedby="${helpId} ${id}-err">${value}</textarea>` : options ? html`<select id="${id}" name="${id}" ${required2 ? "required" : ""} aria-describedby="${helpId} ${id}-err">
        ${options.map((o) => html`<option value="${o.value}" ${String(o.value) === String(value ?? "") ? "selected" : ""}>${o.label}</option>`)}
      </select>` : html`<input id="${id}" name="${id}" type="${type2}" value="${value}" ${required2 ? "required" : ""} aria-describedby="${helpId} ${id}-err">`;
  const withAttrs = String(control).replace(/^<(input|select|textarea)/, `<$1 ${extra}`);
  return html`
    <div class="field">
      <label for="${id}">${label}${required2 ? " *" : ""}</label>
      ${raw(withAttrs)}
      ${help ? html`<p class="field-help" id="${helpId}">${help}</p>` : ""}
      <p class="field-err" id="${id}-err" role="alert"></p>
    </div>`;
}
function showFieldErrors(form, errorsById) {
  form.querySelectorAll(".field-err").forEach((el) => {
    el.textContent = "";
  });
  form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
  for (const [id, msg] of Object.entries(errorsById)) {
    const input = form.querySelector(`#${CSS.escape(id)}`);
    const err = form.querySelector(`#${CSS.escape(id)}-err`);
    if (input) input.setAttribute("aria-invalid", "true");
    if (err) err.textContent = msg;
  }
}
var init_formField = __esm({
  "../../../tmp/meuauto-ixEGPR/js/components/formField.js"() {
    init_utils();
  }
});

// ../../../tmp/meuauto-ixEGPR/js/components/modal.js
function openModal({ title, body, actions = [] }) {
  return new Promise((resolve) => {
    const dlg = document.createElement("dialog");
    dlg.className = "modal";
    dlg.innerHTML = `
      <form method="dialog" class="modal-box">
        <header class="modal-head">
          <h2>${escapeHtml(title)}</h2>
          <button class="icon-btn" value="__close" aria-label="Fechar">${icon("x")}</button>
        </header>
        <div class="modal-body"></div>
        <footer class="modal-actions"></footer>
      </form>`;
    const bodyEl = dlg.querySelector(".modal-body");
    if (body instanceof Node) bodyEl.append(body);
    else bodyEl.innerHTML = String(body ?? "");
    const foot = dlg.querySelector(".modal-actions");
    for (const a of actions) {
      const b = document.createElement("button");
      b.value = a.value;
      b.className = `btn ${a.variant ? "btn-" + a.variant : ""}`;
      b.textContent = a.label;
      foot.append(b);
    }
    dlg.addEventListener("close", () => {
      resolve(dlg.returnValue || "__close");
      dlg.remove();
    });
    document.body.append(dlg);
    dlg.showModal();
  });
}
async function confirmDialog({ title, message, confirmLabel = "Confirmar", danger = false }) {
  const v = await openModal({
    title,
    body: `<p>${escapeHtml(message)}</p>`,
    actions: [
      { label: "Cancelar", value: "cancel", variant: "ghost" },
      { label: confirmLabel, value: "ok", variant: danger ? "danger" : "primary" }
    ]
  });
  return v === "ok";
}
function formModal({ title, fields, submitLabel = "Salvar", onSubmit, onReady }) {
  return new Promise((resolve) => {
    const dlg = document.createElement("dialog");
    dlg.className = "modal modal-form";
    dlg.innerHTML = `
      <form class="modal-box" novalidate>
        <header class="modal-head">
          <h2>${escapeHtml(title)}</h2>
          <button class="icon-btn" type="button" data-close aria-label="Fechar">${icon("x")}</button>
        </header>
        <div class="modal-body">${fields}</div>
        <p class="form-err" role="alert"></p>
        <footer class="modal-actions">
          <button class="btn btn-ghost" type="button" data-close>Cancelar</button>
          <button class="btn btn-primary" type="submit">${escapeHtml(submitLabel)}</button>
        </footer>
      </form>`;
    let result = null;
    const form = dlg.querySelector("form");
    dlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => dlg.close()));
    form.addEventListener("input", (e) => {
      const el = e.target;
      if (!el.id || !el.hasAttribute("aria-invalid")) return;
      el.removeAttribute("aria-invalid");
      const err = form.querySelector(`#${CSS.escape(el.id)}-err`);
      if (err) err.textContent = "";
      if (!form.querySelector("[aria-invalid]")) form.querySelector(".form-err").textContent = "";
    });
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = form.querySelector("[type=submit]");
      btn.disabled = true;
      form.querySelector(".form-err").textContent = "";
      try {
        const r = await onSubmit(form, new FormData(form));
        if (r && r.errors) {
          const { showFieldErrors: showFieldErrors2 } = await Promise.resolve().then(() => (init_formField(), formField_exports));
          showFieldErrors2(form, r.errors);
          if (r.message) form.querySelector(".form-err").textContent = r.message;
          form.querySelector("[aria-invalid]")?.focus();
          return;
        }
        if (r === false) return;
        result = r ?? true;
        dlg.close();
      } catch (err) {
        console.error(err);
        form.querySelector(".form-err").textContent = err.message || "Não foi possível salvar. Tente de novo.";
      } finally {
        btn.disabled = false;
      }
    });
    dlg.addEventListener("close", () => {
      resolve(result);
      dlg.remove();
    });
    document.body.append(dlg);
    dlg.showModal();
    onReady?.(form);
  });
}
var init_modal = __esm({
  "../../../tmp/meuauto-ixEGPR/js/components/modal.js"() {
    init_utils();
    init_icons();
  }
});

// ../../../tmp/meuauto-ixEGPR/js/features.js
var FEATURES;
var init_features = __esm({
  "../../../tmp/meuauto-ixEGPR/js/features.js"() {
    FEATURES = {
      plansTab: false,
      // aba "Planos" e botões de criar plano
      planReminders: false,
      // alertas gerados a partir dos planos
      maintenanceHero: true
      // cartão escuro no topo da tela Manutenção
    };
  }
});

// ../../../tmp/meuauto-ixEGPR/js/services/reminderService.js
function documentReminder(d, km, today) {
  const label = d.type === "Outros" ? d.title || "Documento" : d.title ? `${d.type} · ${d.title}` : d.type;
  const st = dueStatus({ dueDate: d.expirationDate, warnDays: d.leadDays ?? 30 }, km, today);
  return { dedupeKey: `documento:${d.id}`, sourceTable: "documents", sourceId: d.id, category: "Documentação", description: `Vencimento: ${label}`, dueDate: d.expirationDate, dueOdometer: null, leadDays: d.leadDays ?? 30, leadKm: null, state: st.status };
}
async function sync(existing, desired, vehicleId) {
  const keys2 = new Set(desired.map((d) => d.dedupeKey));
  for (const old of existing) {
    if (GENERATED.includes(old.sourceTable) && !keys2.has(old.dedupeKey)) await db.reminders.delete(old.id);
  }
  for (const d of desired) {
    const found = existing.find((e) => e.dedupeKey === d.dedupeKey) || await db.reminders.where("dedupeKey").equals(d.dedupeKey).first();
    if (found) await db.reminders.update(found.id, { ...d, vehicleId, updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
    else await db.reminders.add({ ...d, id: uuid(), vehicleId, createdAt: (/* @__PURE__ */ new Date()).toISOString() });
  }
}
async function recalculateOwner(today = todayISO()) {
  const docs = await db.documents.filter((d) => !d.vehicleId && !!d.expirationDate).toArray();
  const existing = await db.reminders.filter((r) => !r.vehicleId).toArray();
  await db.transaction("rw", db.reminders, () => sync(existing, docs.map((d) => documentReminder(d, null, today)), null));
}
async function recalculate(vehicleId, today = todayISO()) {
  if (!vehicleId) return;
  const [plans, records, readings, existing, docs] = await Promise.all([
    db.maintenancePlans.where("vehicleId").equals(vehicleId).toArray(),
    db.maintenance.where("vehicleId").equals(vehicleId).toArray(),
    db.odometers.where("vehicleId").equals(vehicleId).toArray(),
    db.reminders.where("vehicleId").equals(vehicleId).toArray(),
    db.documents.where("vehicleId").equals(vehicleId).toArray()
  ]);
  const km = currentOdometer(readings);
  const desired = [];
  for (const p of FEATURES.planReminders ? plans : []) {
    const full = { ...p, ...effectiveLast(p, records) };
    const due = nextDue(full);
    const st = maintenanceStatus(full, km, today);
    desired.push({
      dedupeKey: `plano:${p.id}`,
      sourceTable: "maintenancePlans",
      sourceId: p.id,
      category: "Manutenção",
      description: p.name,
      dueDate: due.dueDate,
      dueOdometer: due.dueOdometer,
      leadDays: p.warnDays ?? null,
      leadKm: p.warnKm ?? null,
      state: st.status
    });
  }
  for (const r of records) {
    if (r.planId || !r.nextDate && !Number.isFinite(r.nextOdometer)) continue;
    const st = dueStatus({ dueDate: r.nextDate, dueOdometer: r.nextOdometer, warnDays: 30, warnKm: 1e3 }, km, today);
    desired.push({
      dedupeKey: `manutencao:${r.id}`,
      sourceTable: "maintenance",
      sourceId: r.id,
      category: "Manutenção",
      description: `Próxima: ${r.name}`,
      dueDate: r.nextDate,
      dueOdometer: r.nextOdometer,
      leadDays: 30,
      leadKm: 1e3,
      state: st.status
    });
  }
  for (const d of docs) if (d.expirationDate) desired.push(documentReminder(d, km, today));
  await db.transaction("rw", db.reminders, async () => {
    await sync(existing, desired, vehicleId);
    for (const m of existing.filter((e) => e.sourceTable === "manual")) {
      const st = dueStatus({ dueDate: m.dueDate, dueOdometer: m.dueOdometer, warnDays: m.leadDays, warnKm: m.leadKm }, km, today);
      if (st.status !== m.state) await db.reminders.update(m.id, { state: st.status });
    }
  });
}
async function recalculateAll() {
  const ids = (await db.vehicles.toArray()).map((v) => v.id);
  for (const id of ids) await recalculate(id);
  await recalculateOwner();
}
async function listAlerts(vehicleId = null) {
  const rows = vehicleId ? [...await db.reminders.where("vehicleId").equals(vehicleId).toArray(), ...await db.reminders.filter((r) => !r.vehicleId).toArray()] : await db.reminders.toArray();
  return rows.filter((r) => r.state && r.state !== STATUS.NONE).sort((a, b) => STATUS_ORDER[a.state] - STATUS_ORDER[b.state] || String(a.dueDate || "9999").localeCompare(String(b.dueDate || "9999")));
}
function validateManual(m) {
  const e = {
    description: required(m.description, "Descrição"),
    dueDate: validDate(m.dueDate, "Data"),
    dueOdometer: positiveNumber(m.dueOdometer, "Quilometragem", { max: 3e6 }),
    leadDays: positiveNumber(m.leadDays, "Antecedência em dias", { allowZero: true, max: 365 }),
    leadKm: positiveNumber(m.leadKm, "Antecedência em km", { allowZero: true, max: 1e5 })
  };
  if (!m.dueDate && !m.dueOdometer) e.dueDate = "Informe uma data, uma quilometragem ou as duas.";
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v));
}
async function saveManual(vehicleId, input) {
  const n = (v) => v === "" || v == null ? null : Number(v);
  const id = uuid();
  await db.reminders.add({
    id,
    vehicleId,
    dedupeKey: `manual:${id}`,
    sourceTable: "manual",
    sourceId: id,
    category: input.category || "Outros lembretes",
    description: String(input.description).trim(),
    dueDate: input.dueDate || null,
    dueOdometer: n(input.dueOdometer),
    leadDays: n(input.leadDays) ?? 7,
    leadKm: n(input.leadKm) ?? 500,
    state: STATUS.NONE,
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  });
  await recalculate(vehicleId);
  return id;
}
var GENERATED, deleteManual;
var init_reminderService = __esm({
  "../../../tmp/meuauto-ixEGPR/js/services/reminderService.js"() {
    init_database();
    init_utils();
    init_calculations();
    init_calculations();
    init_validation();
    init_features();
    GENERATED = ["maintenancePlans", "maintenance", "documents"];
    deleteManual = (id) => db.reminders.delete(id);
  }
});

// ../../../tmp/meuauto-ixEGPR/js/components/odometerModal.js
async function openOdometerModal(vehicleId) {
  const current2 = await getCurrent(vehicleId);
  const fields = String(html`
    <p class="muted">Quilometragem atual registrada: <strong>${formatKm(current2)}</strong></p>
    ${formField({ id: "odometer", label: "Quilometragem no painel", type: "number", required: true, help: "O número do hodômetro, sem pontos.", attrs: { inputmode: "numeric", min: 0, step: 1, autocomplete: "off" } })}
    ${formField({ id: "date", label: "Data da leitura", type: "date", value: todayISO(), required: true, attrs: { max: todayISO() } })}
  `);
  return formModal({
    title: "Atualizar quilometragem",
    fields,
    onReady: (f) => f.querySelector("#odometer").focus(),
    onSubmit: async (form, fd) => {
      const odometer = fd.get("odometer"), date = fd.get("date");
      const errors = {};
      const e1 = !odometer ? "Informe a quilometragem." : positiveNumber(odometer, "Quilometragem", { allowZero: true, max: 3e6 });
      const e2 = !date ? "Informe a data." : validDate(date, "Data", { notFuture: true });
      if (e1) errors.odometer = e1;
      if (e2) errors.date = e2;
      if (Object.keys(errors).length) return { errors };
      let r = await addReading(vehicleId, { odometer: Number(odometer), date, source: "manual" });
      if (r.status === "lower") {
        const ok = await confirmDialog({
          title: "Quilometragem menor que a atual",
          message: `O último registro é ${formatKm(r.current)}. Se aquele valor foi digitado errado, você pode corrigir: os registros maiores deixam de contar, mas continuam no histórico.`,
          confirmLabel: "Corrigir para o novo valor"
        });
        if (!ok) return false;
        r = await addReading(vehicleId, { odometer: Number(odometer), date, source: "manual" }, { correct: true });
      }
      if (r.status === "invalid") return { errors: { odometer: "Quilometragem inválida." } };
      await recalculate(vehicleId);
      toast(`Quilometragem atualizada para ${formatKm(Number(odometer))}`, { type: "success" });
      return true;
    }
  });
}
var init_odometerModal = __esm({
  "../../../tmp/meuauto-ixEGPR/js/components/odometerModal.js"() {
    init_utils();
    init_formField();
    init_modal();
    init_odometerService();
    init_validation();
    init_toast();
    init_reminderService();
  }
});

// ../../../tmp/meuauto-ixEGPR/js/components/statusBadge.js
function statusBadge(status) {
  return html`<span class="badge badge-${status}">${STATUS_LABEL[status] || status}</span>`;
}
var init_statusBadge = __esm({
  "../../../tmp/meuauto-ixEGPR/js/components/statusBadge.js"() {
    init_utils();
    init_calculations();
  }
});

// ../../../tmp/meuauto-ixEGPR/js/data/catalog.js
var MAINTENANCE_TYPES, MAINTENANCE_CATEGORIES, MANUAL_NOTE, CATALOG, catalogItem;
var init_catalog = __esm({
  "../../../tmp/meuauto-ixEGPR/js/data/catalog.js"() {
    MAINTENANCE_TYPES = ["Preventiva", "Corretiva", "Inspeção", "Emergencial"];
    MAINTENANCE_CATEGORIES = [
      "Motor",
      "Óleo e filtros",
      "Freios",
      "Suspensão",
      "Direção",
      "Pneus",
      "Bateria",
      "Arrefecimento",
      "Transmissão",
      "Elétrica",
      "Ar-condicionado",
      "Outros"
    ];
    MANUAL_NOTE = "Os intervalos variam conforme o veículo e o tipo de uso. Consulte o manual do proprietário ou a sua oficina de confiança antes de definir.";
    CATALOG = [
      {
        key: "oleo-motor",
        name: "Troca de óleo do motor",
        category: "Óleo e filtros",
        whatIs: "O óleo é o líquido que circula dentro do motor.",
        purpose: "Lubrifica as peças que se movem, reduz o atrito, ajuda a resfriar e carrega a sujeira para o filtro.",
        why: "Com o tempo o óleo perde as propriedades. Óleo velho ou baixo aumenta o desgaste e pode danificar o motor.",
        signs: ["Luz do óleo acesa no painel", "Óleo muito escuro ou abaixo do mínimo na vareta", "Motor mais barulhento"]
      },
      {
        key: "filtro-oleo",
        name: "Filtro de óleo",
        category: "Óleo e filtros",
        whatIs: "Um filtro pequeno preso ao motor, por onde o óleo passa.",
        purpose: "Segura as impurezas para que não circulem dentro do motor.",
        why: "Filtro saturado deixa a sujeira passar. Costuma ser trocado junto com o óleo.",
        signs: ["Normalmente não dá sinais: siga a recomendação do manual"]
      },
      {
        key: "filtro-ar-motor",
        name: "Filtro de ar do motor",
        category: "Óleo e filtros",
        whatIs: "Uma peça de papel ou espuma por onde entra o ar que o motor usa.",
        purpose: "Impede que poeira e detritos entrem no motor.",
        why: "Filtro sujo dificulta a respiração do motor e pode aumentar o consumo.",
        signs: ["Perda de força", "Consumo maior que o normal", "Filtro visivelmente escuro"]
      },
      {
        key: "filtro-combustivel",
        name: "Filtro de combustível",
        category: "Óleo e filtros",
        whatIs: "Filtro instalado no caminho entre o tanque e o motor.",
        purpose: "Retém impurezas do combustível.",
        why: "Entupido, atrapalha a chegada de combustível e pode prejudicar a bomba e os bicos injetores.",
        signs: ["Falhas ao acelerar", "Dificuldade para dar partida", 'Motor "engasgando"']
      },
      {
        key: "filtro-cabine",
        name: "Filtro de cabine (ar-condicionado)",
        category: "Ar-condicionado",
        whatIs: "Filtro do ar que entra pela ventilação dentro do carro.",
        purpose: "Segura poeira, pólen e fuligem antes que cheguem aos passageiros.",
        why: "Sujo, reduz a ventilação e pode causar mau cheiro e alergias.",
        signs: ["Cheiro de mofo ao ligar a ventilação", "Ar saindo fraco", "Vidros embaçando com facilidade"]
      },
      {
        key: "pastilhas-freio",
        name: "Pastilhas de freio",
        category: "Freios",
        whatIs: "Peças que apertam o disco de freio quando você pisa no pedal.",
        purpose: "Fazem o veículo diminuir a velocidade e parar.",
        why: "Desgastam com o uso. Pastilha gasta aumenta a distância de frenagem e pode danificar o disco.",
        signs: ["Chiado ou rangido ao frear", "Pedal mais fundo", "Luz de freio no painel em alguns modelos"]
      },
      {
        key: "discos-freio",
        name: "Discos de freio",
        category: "Freios",
        whatIs: "Discos de metal que giram junto com as rodas.",
        purpose: "São a superfície onde as pastilhas atuam para frear.",
        why: "Ficam finos ou empenados com o tempo, o que prejudica a frenagem.",
        signs: ["Volante ou pedal tremendo ao frear", "Riscos profundos no disco", "Ruído metálico"]
      },
      {
        key: "fluido-freio",
        name: "Fluido de freio",
        category: "Freios",
        whatIs: "Líquido que transmite a força do pedal até as rodas.",
        purpose: "Permite que o sistema de freio funcione.",
        why: "Absorve umidade com o tempo e perde eficiência, especialmente em frenagens fortes.",
        signs: ["Nível abaixo do mínimo no reservatório", 'Pedal "esponjoso"', "Fluido escuro"]
      },
      {
        key: "amortecedores",
        name: "Amortecedores",
        category: "Suspensão",
        whatIs: "Peças da suspensão que controlam o sobe e desce das rodas.",
        purpose: "Mantêm os pneus em contato com o chão e dão estabilidade e conforto.",
        why: "Gastos, deixam o carro instável em curvas e frenagens e aceleram o desgaste dos pneus.",
        signs: ["Carro balançando muito após lombadas", "Barulho de batida na suspensão", "Óleo escorrendo no amortecedor"]
      },
      {
        key: "alinhamento",
        name: "Alinhamento",
        category: "Direção",
        whatIs: "Serviço que ajusta os ângulos das rodas.",
        purpose: "Melhora a estabilidade, o comportamento do veículo e o desgaste dos pneus.",
        why: "Buracos e batidas em meio-fio tiram as rodas do lugar.",
        signs: ['Carro "puxando" para um lado', "Volante torto com o carro reto", "Pneus gastando mais de um lado"]
      },
      {
        key: "balanceamento",
        name: "Balanceamento",
        category: "Pneus",
        whatIs: "Serviço que distribui o peso das rodas por igual, com pequenos contrapesos.",
        purpose: "Evita trepidação em velocidade.",
        why: "Rodas desbalanceadas cansam o motorista e desgastam suspensão e pneus.",
        signs: ["Volante vibrando em certas velocidades", "Depois de trocar ou consertar pneus"]
      },
      {
        key: "pneus",
        name: "Pneus",
        category: "Pneus",
        whatIs: "A borracha que faz o contato do veículo com o chão.",
        purpose: "Garantem aderência para acelerar, frear e fazer curvas.",
        why: "Pneu careca ou com pressão errada aumenta o risco de derrapagem e de estouro.",
        signs: ["Sulcos rasos (indicador de desgaste aparecendo)", "Bolhas ou cortes na lateral", "Pressão baixando com frequência"]
      },
      {
        key: "rodizio-pneus",
        name: "Rodízio de pneus",
        category: "Pneus",
        whatIs: "Troca dos pneus de posição entre si.",
        purpose: "Faz os pneus gastarem de forma mais parecida.",
        why: "Os pneus da frente costumam gastar diferente dos de trás.",
        signs: ["Diferença visível de desgaste entre os pneus"]
      },
      {
        key: "bateria",
        name: "Bateria",
        category: "Bateria",
        whatIs: "Fonte de energia que dá a partida no motor e alimenta a parte elétrica com o motor desligado.",
        purpose: "Sem ela o veículo não liga.",
        why: "Perde capacidade com o tempo, principalmente com calor e uso de muitos acessórios.",
        signs: ["Partida fraca ou demorada", "Luzes fracas com o motor desligado", "Luz da bateria no painel"]
      },
      {
        key: "arrefecimento",
        name: "Líquido de arrefecimento",
        category: "Arrefecimento",
        whatIs: "Líquido que circula pelo motor e pelo radiador.",
        purpose: "Controla a temperatura do motor.",
        why: "Nível baixo ou fluido vencido pode causar superaquecimento e danos graves.",
        signs: ["Ponteiro de temperatura subindo", "Nível baixo no reservatório", "Manchas ou vazamento sob o carro"]
      },
      {
        key: "correia-dentada",
        name: "Correia dentada (ou corrente) do motor",
        category: "Motor",
        whatIs: "Correia de borracha dentada, ou corrente de metal, dentro do motor.",
        purpose: "Sincroniza as peças internas do motor.",
        why: "Se uma correia dentada romper, o motor pode sofrer danos caros. A troca segue o manual, por km ou por tempo.",
        signs: ["Normalmente não dá aviso: siga a recomendação do fabricante"]
      },
      {
        key: "correia-acessorios",
        name: "Correia de acessórios",
        category: "Motor",
        whatIs: "Correia externa que movimenta alternador, ar-condicionado e, em alguns carros, a direção.",
        purpose: "Faz esses componentes funcionarem.",
        why: "Ressecada ou frouxa, pode chiar ou romper e desligar esses itens.",
        signs: ["Chiado ao ligar o motor ou o ar", "Rachaduras na correia"]
      },
      {
        key: "velas",
        name: "Velas de ignição",
        category: "Motor",
        whatIs: "Peças que soltam a faísca que queima o combustível no motor (a gasolina, etanol ou GNV).",
        purpose: "Garantem que o motor funcione de forma regular.",
        why: "Gastas, causam falhas, perda de força e aumento de consumo.",
        signs: ["Motor falhando", "Dificuldade na partida", "Consumo maior"]
      },
      {
        key: "oleo-cambio",
        name: "Óleo do câmbio",
        category: "Transmissão",
        whatIs: "Óleo que lubrifica as engrenagens do câmbio.",
        purpose: "Permite trocas de marcha suaves e protege o câmbio.",
        why: "Em câmbios automáticos e CVT, o óleo vencido pode causar trancos e danos caros.",
        signs: ["Trancos nas trocas de marcha", 'Marchas "duras"', "Vazamento sob o câmbio"]
      },
      {
        key: "embreagem",
        name: "Embreagem",
        category: "Transmissão",
        whatIs: "Conjunto que liga e desliga o motor das rodas quando você pisa no pedal (câmbio manual).",
        purpose: "Permite sair com o carro e trocar marchas.",
        why: "Desgasta com o uso, principalmente no trânsito pesado.",
        signs: ["Pedal pesado ou alto", "Motor acelera e o carro não acompanha", "Cheiro de queimado"]
      },
      {
        key: "higienizacao-ar",
        name: "Higienização do ar-condicionado",
        category: "Ar-condicionado",
        whatIs: "Limpeza do sistema do ar-condicionado.",
        purpose: "Elimina fungos e bactérias que se acumulam nos dutos.",
        why: "Melhora a qualidade do ar e evita mau cheiro.",
        signs: ["Cheiro ruim ao ligar o ar", "Alergias ou espirros dentro do carro"]
      },
      {
        key: "palhetas",
        name: "Palhetas do limpador",
        category: "Outros",
        whatIs: "As borrachas do limpador de para-brisa.",
        purpose: "Garantem a visibilidade na chuva.",
        why: "Ressecam com sol e tempo e passam a deixar faixas no vidro.",
        signs: ["Faixas ou ruído ao limpar", "Borracha rachada"]
      },
      {
        key: "revisao",
        name: "Revisão geral",
        category: "Outros",
        whatIs: "Inspeção completa feita por uma oficina, conforme o plano do fabricante.",
        purpose: "Verifica vários itens de uma vez e encontra problemas cedo.",
        why: "Pode ser exigida para manter a garantia do veículo.",
        signs: ["Consulte o manual para saber o que cada revisão inclui"]
      },
      {
        key: "iluminacao",
        name: "Lâmpadas e iluminação",
        category: "Elétrica",
        whatIs: "Faróis, lanternas, luz de freio e setas.",
        purpose: "Você ver e ser visto.",
        why: "Lâmpada queimada reduz a segurança e pode gerar multa.",
        signs: ["Luz apagada ou fraca", "Aviso no painel em alguns modelos"]
      }
    ];
    catalogItem = (key) => CATALOG.find((i) => i.key === key) || null;
  }
});

// ../../../tmp/meuauto-ixEGPR/js/services/maintenanceService.js
function normalizePlan(input) {
  return {
    catalogKey: str(input.catalogKey),
    name: str(input.name),
    category: str(input.category) || "Outros",
    intervalKm: num2(input.intervalKm),
    intervalMonths: num2(input.intervalMonths),
    warnKm: num2(input.warnKm),
    warnDays: num2(input.warnDays),
    baselineDate: str(input.baselineDate),
    baselineOdometer: num2(input.baselineOdometer),
    source: str(input.source) || "usuário",
    notes: str(input.notes)
  };
}
function validatePlan(p) {
  const e = {
    name: required(p.name, "Nome"),
    intervalKm: positiveNumber(p.intervalKm, "Intervalo em km", { max: 5e5 }),
    intervalMonths: positiveNumber(p.intervalMonths, "Intervalo em meses", { max: 240 }),
    warnKm: positiveNumber(p.warnKm, "Aviso em km", { allowZero: true, max: 1e5 }),
    warnDays: positiveNumber(p.warnDays, "Aviso em dias", { allowZero: true, max: 730 }),
    baselineDate: validDate(p.baselineDate, "Data da última vez", { notFuture: true }),
    baselineOdometer: positiveNumber(p.baselineOdometer, "Km da última vez", { allowZero: true, max: 3e6 })
  };
  if (!p.intervalKm && !p.intervalMonths) e.intervalKm = "Informe o intervalo em km, em meses ou os dois.";
  if (!e.warnKm && p.warnKm && p.intervalKm && p.warnKm >= p.intervalKm) e.warnKm = "O aviso precisa ser menor que o intervalo.";
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v));
}
async function savePlan(vehicleId, input, id = null) {
  const data = normalizePlan(input);
  const now = (/* @__PURE__ */ new Date()).toISOString();
  if (id) await db.maintenancePlans.update(id, { ...data, updatedAt: now });
  else {
    id = uuid();
    await db.maintenancePlans.add({ ...data, id, vehicleId, createdAt: now, updatedAt: now });
  }
  await recalculate(vehicleId);
  return id;
}
async function deletePlan(id) {
  const plan = await getPlan(id);
  if (!plan) return;
  await db.transaction("rw", db.maintenancePlans, db.maintenance, async () => {
    await db.maintenance.where("planId").equals(id).modify({ planId: null });
    await db.maintenancePlans.delete(id);
  });
  await recalculate(plan.vehicleId);
}
async function planStatusList(vehicleId, today = todayISO()) {
  const [plans, records, km] = await Promise.all([listPlans(vehicleId), listRecords(vehicleId), getCurrent(vehicleId)]);
  return plans.map((p) => {
    const last = effectiveLast(p, records);
    const full = { ...p, ...last };
    const st = maintenanceStatus(full, km, today);
    return { plan: p, ...last, ...nextDue(full), ...st, catalog: catalogItem(p.catalogKey) };
  }).sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status] || (a.kmLeft ?? Infinity) - (b.kmLeft ?? Infinity) || (a.daysLeft ?? Infinity) - (b.daysLeft ?? Infinity));
}
function normalizeRecord(input) {
  const parts = Array.isArray(input.parts) ? input.parts : String(input.parts || "").split("\n").map((s) => s.trim()).filter(Boolean);
  return {
    planId: str(input.planId),
    catalogKey: str(input.catalogKey),
    name: str(input.name),
    type: str(input.type) || "Preventiva",
    category: str(input.category) || "Outros",
    date: str(input.date),
    odometer: num2(input.odometer),
    cost: num2(input.cost),
    shop: str(input.shop),
    description: str(input.description),
    parts,
    notes: str(input.notes),
    nextDate: str(input.nextDate),
    nextOdometer: num2(input.nextOdometer)
  };
}
function validateRecord(r) {
  const e = {
    name: required(r.name, "Serviço"),
    date: required(r.date, "Data") || validDate(r.date, "Data", { notFuture: true }),
    odometer: positiveNumber(r.odometer, "Quilometragem", { allowZero: true, max: 3e6 }),
    cost: positiveNumber(r.cost, "Valor", { allowZero: true, max: 1e7 }),
    nextDate: validDate(r.nextDate, "Próxima data"),
    nextOdometer: positiveNumber(r.nextOdometer, "Próxima quilometragem", { max: 3e6 })
  };
  if (!e.nextDate && r.nextDate && r.date && r.nextDate <= r.date) e.nextDate = "A próxima data precisa ser depois da data do serviço.";
  if (!e.nextOdometer && r.nextOdometer && r.odometer && r.nextOdometer <= r.odometer) e.nextOdometer = "A próxima quilometragem precisa ser maior que a do serviço.";
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v));
}
async function listRecords(vehicleId) {
  const rows = await db.maintenance.where("vehicleId").equals(vehicleId).toArray();
  return rows.sort((a, b) => String(b.date).localeCompare(String(a.date)) || (b.odometer ?? 0) - (a.odometer ?? 0));
}
async function resolveNext(recordId) {
  const old = await db.maintenance.get(recordId);
  if (!old) return;
  await db.maintenance.update(recordId, { nextDate: null, nextOdometer: null, updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
  await recalculate(old.vehicleId);
}
async function saveRecord(vehicleId, input, id = null) {
  const data = normalizeRecord(input);
  if (data.planId) {
    data.nextDate = null;
    data.nextOdometer = null;
  }
  const now = (/* @__PURE__ */ new Date()).toISOString();
  if (id) await db.maintenance.update(id, { ...data, updatedAt: now });
  else {
    id = uuid();
    await db.maintenance.add({ ...data, id, vehicleId, createdAt: now, updatedAt: now });
  }
  if (Number.isFinite(data.odometer)) {
    const already = await db.odometers.where("vehicleId").equals(vehicleId).filter((r) => r.sourceId === id).first();
    if (!already) await addReading(vehicleId, { odometer: data.odometer, date: data.date || todayISO(), source: "manutencao", sourceId: id });
  }
  await recalculate(vehicleId);
  return id;
}
async function deleteRecord(id) {
  const r = await getRecord(id);
  if (!r) return;
  await db.transaction("rw", db.maintenance, db.odometers, db.expenses, db.attachments, db.occurrences, async () => {
    await deleteAttachmentsOf("maintenance", id);
    await db.occurrences.where("linkedMaintenanceId").equals(id).modify({ linkedMaintenanceId: null });
    await db.maintenance.delete(id);
    await db.odometers.where("vehicleId").equals(r.vehicleId).filter((o) => o.sourceId === id).delete();
    await db.expenses.where("[linkedTable+linkedId]").equals(["maintenance", id]).modify({ linkedTable: null, linkedId: null });
  });
  await recalculate(r.vehicleId);
}
var num2, str, listPlans, getPlan, getRecord;
var init_maintenanceService = __esm({
  "../../../tmp/meuauto-ixEGPR/js/services/maintenanceService.js"() {
    init_database();
    init_utils();
    init_validation();
    init_calculations();
    init_catalog();
    init_odometerService();
    init_reminderService();
    init_attachmentService();
    num2 = (v) => v === "" || v === null || v === void 0 ? null : Number(String(v).replace(",", "."));
    str = (v) => typeof v === "string" ? v.trim() || null : v ?? null;
    listPlans = (vehicleId) => db.maintenancePlans.where("vehicleId").equals(vehicleId).toArray();
    getPlan = (id) => db.maintenancePlans.get(id);
    getRecord = (id) => db.maintenance.get(id);
  }
});

// ../../../tmp/meuauto-ixEGPR/js/components/emptyState.js
function emptyState({ iconName = "info", title, text, actionLabel = "", actionId = "", note = "" }) {
  return html`
    <section class="empty">
      <div class="empty-ico">${raw(icon(iconName, { size: 32 }))}</div>
      <h2>${title}</h2>
      <p>${text}</p>
      ${actionLabel ? html`<button class="btn btn-primary" id="${actionId}" type="button">${actionLabel}</button>` : ""}
      ${note ? html`<p class="empty-note">${note}</p>` : ""}
    </section>`;
}
var init_emptyState = __esm({
  "../../../tmp/meuauto-ixEGPR/js/components/emptyState.js"() {
    init_utils();
    init_icons();
  }
});

// ../../../tmp/meuauto-ixEGPR/js/services/undoService.js
async function capture() {
  const snap = {};
  await db.transaction("r", db.tables, async () => {
    for (const t of db.tables) snap[t.name] = new Map((await t.toArray()).map((r) => [keyOf(t.name, r), r]));
  });
  return snap;
}
async function undoable(fn) {
  const before = await capture();
  const result = await fn();
  const after = await capture();
  const plan = [];
  for (const name of Object.keys(before)) {
    const b = before[name], a = after[name];
    const added = [...a.keys()].filter((k) => !b.has(k));
    const restore = [...b.entries()].filter(([k, row]) => !a.has(k) || fingerprint(a.get(k)) !== fingerprint(row)).map(([, row]) => row);
    if (added.length || restore.length) plan.push({ name, added, restore });
  }
  let used = false;
  return {
    result,
    changed: plan.length > 0,
    async undo() {
      if (used) return false;
      used = true;
      await db.transaction("rw", db.tables, async () => {
        for (const { name, added, restore } of plan) {
          const t = db.table(name);
          if (added.length) await t.bulkDelete(added);
          if (restore.length) await t.bulkPut(restore);
        }
      });
      return true;
    }
  };
}
var keyOf, fingerprint;
var init_undoService = __esm({
  "../../../tmp/meuauto-ixEGPR/js/services/undoService.js"() {
    init_database();
    keyOf = (table, row) => table === "settings" ? row.key : row.id;
    fingerprint = (row) => JSON.stringify(row, (k, v) => v instanceof Blob ? `blob:${v.size}:${v.type}` : v);
  }
});

// ../../../tmp/meuauto-ixEGPR/js/components/undoToast.js
function undoToast(message, handle, { after } = {}) {
  if (!handle?.changed) {
    toast(message, { type: "success" });
    return;
  }
  toast(message, {
    type: "success",
    duration: 7e3,
    replaceable: true,
    action: {
      label: "Desfazer",
      onClick: async () => {
        try {
          await handle.undo();
          toast("Desfeito", { type: "success" });
          await vehiclesChanged();
          after?.();
        } catch {
          toast("Não foi possível desfazer.", { type: "error" });
        }
      }
    }
  });
}
var init_undoToast = __esm({
  "../../../tmp/meuauto-ixEGPR/js/components/undoToast.js"() {
    init_toast();
    init_activeVehicle();
  }
});

// ../../../tmp/meuauto-ixEGPR/js/modules/garage.js
var garage_exports = {};
__export(garage_exports, {
  openVehicleForm: () => openVehicleForm,
  renderGarage: () => renderGarage
});
async function renderGarage(outlet2) {
  releaseUrls();
  if (!getState().dbReady) {
    outlet2.innerHTML = String(emptyState({ iconName: "database", title: "Banco indisponível", text: getState().dbError || "Não foi possível abrir o banco local." }));
    return;
  }
  if (selectedId && await getVehicle(selectedId)) return renderDetail(outlet2, selectedId);
  selectedId = null;
  const list = await listVehicles();
  const active = list.filter((v) => v.status !== "arquivado");
  const archived = list.filter((v) => v.status === "arquivado");
  const rows = await Promise.all(list.map(async (v) => ({ v, km: await getCurrent(v.id), photo: await attachmentUrl(v.photoId) })));
  const byId = Object.fromEntries(rows.map((r) => [r.v.id, r]));
  const activeId = getState().activeVehicleId;
  const card = (v) => {
    const r = byId[v.id];
    return html`
      <li><button class="vcard" type="button" data-open="${v.id}">
        <span class="vthumb">${r.photo ? html`<img src="${r.photo}" alt="">` : raw(icon(v.category === "Motocicleta" ? "car" : "car", { size: 28 }))}</span>
        <span class="vinfo">
          <strong>${displayName(v)}</strong>
          <small>${subtitle(v) || v.category}</small>
          <small>${formatKm(r.km)}${v.plate ? ` · ${v.plate}` : ""}</small>
        </span>
        ${v.id === activeId ? html`<span class="pill-active">Ativo</span>` : ""}
        ${raw(icon("chevron-right", { size: 18 }))}
      </button></li>`;
  };
  outlet2.innerHTML = String(html`
    <header class="page-head row-head">
      <h1>Garagem</h1>
      ${list.length ? html`<button class="btn btn-primary" id="add-vehicle" type="button">${raw(icon("plus", { size: 18 }))} Novo veículo</button>` : ""}
    </header>
    ${active.length ? html`<ul class="vlist">${active.map(card)}</ul>` : emptyState({
    iconName: "car",
    title: list.length ? "Nenhum veículo ativo" : "Sua garagem está vazia",
    text: "Cadastre seu carro, moto ou outro veículo para começar a registrar manutenções, abastecimentos e gastos.",
    actionLabel: "Cadastrar veículo",
    actionId: "add-vehicle"
  })}
    ${archived.length ? html`<h2 class="section-title">Arquivados</h2><ul class="vlist archived">${archived.map(card)}</ul>` : ""}
  `);
  outlet2.querySelector("#add-vehicle")?.addEventListener("click", async () => {
    const id = await openVehicleForm();
    if (id) {
      selectedId = null;
      renderGarage(outlet2);
    }
  });
  outlet2.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", () => {
    selectedId = b.dataset.open;
    renderGarage(outlet2);
  }));
}
async function renderDetail(outlet2, id) {
  const v = await getVehicle(id);
  const [km, readings, photo] = await Promise.all([getCurrent(id), listReadings(id), attachmentUrl(v.photoId)]);
  const isActive = getState().activeVehicleId === id;
  const archived = v.status === "arquivado";
  const profile = categoryProfile(v.category);
  const facts = [
    ["Categoria", v.category],
    ["Marca", v.brand],
    ["Modelo", v.model],
    ["Versão", v.version],
    ["Ano", [v.yearMfg, v.yearModel].filter(Boolean).join("/")],
    ["Placa", v.plate],
    ["Cor", v.color],
    ["Combustível", v.fuelType],
    [profile.engineLabel, v.engine],
    ["Transmissão", v.transmission],
    ["Eixos", v.axles],
    ["Capacidade de carga", v.loadCapacity],
    ["Aquisição", v.acquiredAt ? formatDate(v.acquiredAt) : null],
    ["Valor de aquisição", v.acquiredValue != null ? formatBRL(v.acquiredValue) : null]
  ].filter(([, val]) => val !== null && val !== void 0 && val !== "");
  outlet2.innerHTML = String(html`
    <button class="back" type="button" id="back">${raw(icon("chevron-right", { size: 18 }))} Garagem</button>
    <section class="vhero">
      <div class="vhero-photo">${photo ? html`<img src="${photo}" alt="Foto de ${displayName(v)}">` : raw(icon("car", { size: 56 }))}</div>
      <div class="vhero-text">
        <h1>${displayName(v)}</h1>
        <p>${subtitle(v) || v.category}</p>
        <p class="vhero-km">${formatKm(km)}</p>
        ${archived ? html`<span class="pill-archived">Arquivado</span>` : isActive ? html`<span class="pill-active">Veículo ativo</span>` : ""}
      </div>
    </section>
    <div class="action-row">
      ${!archived && !isActive ? html`<button class="btn btn-primary" id="make-active" type="button">${raw(icon("check", { size: 18 }))} Usar este veículo</button>` : ""}
      ${!archived ? html`<button class="btn" id="update-km" type="button">${raw(icon("gauge", { size: 18 }))} Atualizar km</button>` : ""}
      <button class="btn" id="edit" type="button">Editar</button>
    </div>

    <section class="panel">
      <h2>Dados do veículo</h2>
      ${facts.length ? html`<dl class="kv">${facts.map(([k, val]) => html`<dt>${k}</dt><dd>${val}</dd>`)}</dl>` : html`<p class="muted">Sem outros dados. Toque em Editar para completar.</p>`}
      ${v.notes ? html`<p class="notes">${v.notes}</p>` : ""}
    </section>

    <section class="panel">
      <h2>Histórico de quilometragem</h2>
      ${readings.length ? html`<ol class="timeline">${readings.slice(0, 20).map((r) => html`
        <li class="${r.superseded ? "is-superseded" : ""}">
          <strong>${formatKm(r.odometer)}</strong>
          <small>${formatDate(r.date)} · ${SOURCE_LABEL[r.source] || r.source}${r.superseded ? " · corrigido, não conta" : ""}</small>
        </li>`)}</ol>` : html`<p class="muted">Nenhuma leitura ainda.</p>`}
    </section>

    <section class="panel danger-zone">
      <h2>Arquivar ou excluir</h2>
      <p class="muted">Arquivar esconde o veículo (por exemplo, depois de vendê-lo) e mantém todo o histórico. Excluir apaga o veículo e todos os registros dele.</p>
      <div class="action-row">
        <button class="btn" id="archive" type="button">${archived ? "Restaurar" : "Arquivar"}</button>
        <button class="btn btn-danger-outline" id="delete" type="button">${raw(icon("trash-2", { size: 18 }))} Excluir</button>
      </div>
    </section>
  `);
  const $ = (s) => outlet2.querySelector(s);
  $("#back").addEventListener("click", () => {
    selectedId = null;
    renderGarage(outlet2);
  });
  $("#make-active")?.addEventListener("click", async () => {
    await setActiveVehicle(id);
    toast(`${displayName(v)} agora é o veículo ativo`, { type: "success" });
    await vehiclesChanged();
  });
  $("#update-km")?.addEventListener("click", async () => {
    if (await openOdometerModal(id)) renderDetail(outlet2, id);
  });
  $("#edit").addEventListener("click", async () => {
    if (await openVehicleForm(v)) {
      await vehiclesChanged();
      renderDetail(outlet2, id);
    }
  });
  $("#archive").addEventListener("click", async () => {
    if (archived) {
      await restoreVehicle(id);
      toast("Veículo restaurado", { type: "success" });
    } else {
      const ok = await confirmDialog({ title: "Arquivar veículo?", message: "Ele sai da lista principal e do seletor, mas todo o histórico continua guardado. Você pode restaurar depois.", confirmLabel: "Arquivar" });
      if (!ok) return;
      const h = await undoable(() => archiveVehicle(id));
      undoToast("Veículo arquivado", h);
    }
    await vehiclesChanged();
    renderDetail(outlet2, id);
  });
  $("#delete").addEventListener("click", async () => {
    const counts = await countRelated(id);
    const parts = Object.entries(counts).filter(([, n]) => n > 0).map(([t, n]) => `${n} ${TABLE_LABELS[t].toLowerCase()}`);
    const ok = await confirmDialog({
      title: `Excluir ${displayName(v)}?`,
      message: `Isso apaga o veículo e todos os registros associados${parts.length ? `: ${parts.join(", ")}` : ""}. Não dá para desfazer. Se você só vendeu o veículo, prefira arquivar.`,
      confirmLabel: "Excluir definitivamente",
      danger: true
    });
    if (!ok) return;
    await deleteVehicle(id);
    selectedId = null;
    toast("Veículo excluído", { type: "success" });
    await vehiclesChanged();
    renderGarage(outlet2);
  });
}
function categoryBlock(category2, v = {}) {
  const p = categoryProfile(category2);
  return String(html`
    ${formField({ id: "engine", label: p.engineLabel, value: v.engine, attrs: { placeholder: p.enginePlaceholder } })}
    ${formField({ id: "transmission", label: "Transmissão", value: v.transmission, options: [{ value: "", label: "Não informar" }, ...p.transmissions.map((t) => ({ value: t, label: t }))] })}
    ${p.extras.map((x) => formField({ ...x, value: v[x.id] }))}
  `);
}
async function openVehicleForm(v = null) {
  const editing = !!v;
  v = v || { category: "Automóvel" };
  const km = editing ? await getCurrent(v.id) : null;
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  let photoBlob = null, removePhoto = false;
  const fields = String(html`
    <div class="photo-pick">
      <div class="photo-preview" id="photo-preview">${raw(icon("car", { size: 36 }))}</div>
      <div>
        <label class="btn" for="photo">${raw(icon("upload", { size: 18 }))} ${editing && v.photoId ? "Trocar foto" : "Adicionar foto"}</label>
        <input id="photo" name="photo" type="file" accept="image/*" class="sr-only">
        ${editing && v.photoId ? html`<button type="button" class="link-btn" id="remove-photo">Remover foto</button>` : ""}
        <p class="field-err" id="photo-err" role="alert"></p>
      </div>
    </div>
    ${formField({ id: "name", label: "Nome do veículo", value: v.name, required: true, help: 'Como você chama o veículo. Ex.: "Gol da família".', attrs: { maxlength: 60, autocomplete: "off" } })}
    ${formField({ id: "category", label: "Categoria", value: v.category, required: true, options: VEHICLE_CATEGORIES.map((c) => ({ value: c, label: c })) })}
    <div class="grid-2">
      ${formField({ id: "brand", label: "Marca", value: v.brand, attrs: { maxlength: 40 } })}
      ${formField({ id: "model", label: "Modelo", value: v.model, attrs: { maxlength: 40 } })}
    </div>
    <div class="grid-2">
      ${formField({ id: "yearModel", label: "Ano-modelo", type: "number", value: v.yearModel, attrs: { inputmode: "numeric", min: 1900, max: year + 2 } })}
      ${formField({ id: "plate", label: "Placa", value: v.plate, attrs: { maxlength: 8, autocapitalize: "characters", autocomplete: "off" } })}
    </div>
    ${formField({ id: "fuelType", label: "Combustível", value: v.fuelType, options: [{ value: "", label: "Não informar" }, ...FUEL_TYPES.map((f) => ({ value: f, label: f }))] })}
    ${editing ? html`<p class="muted">Quilometragem atual: <strong>${formatKm(km)}</strong>. Para mudar, use "Atualizar km" na tela do veículo.</p>` : formField({ id: "odometer", label: "Quilometragem atual", type: "number", help: "O número que aparece no painel.", attrs: { inputmode: "numeric", min: 0, step: 1 } })}
    <details class="explain" ${editing ? "open" : ""}><summary>Mais detalhes (opcional)</summary>
      ${formField({ id: "version", label: "Versão", value: v.version, attrs: { maxlength: 40, placeholder: "Ex.: Comfortline" } })}
      <div class="grid-2">
        ${formField({ id: "yearMfg", label: "Ano de fabricação", type: "number", value: v.yearMfg, attrs: { inputmode: "numeric", min: 1900, max: year + 1 } })}
        ${formField({ id: "color", label: "Cor", value: v.color, attrs: { maxlength: 30 } })}
      </div>
      <div id="cat-block">${raw(categoryBlock(v.category, v))}</div>
      <div class="grid-2">
        ${formField({ id: "acquiredAt", label: "Data de aquisição", type: "date", value: v.acquiredAt, attrs: { max: todayISO() } })}
        ${formField({ id: "acquiredValue", label: "Valor de aquisição (R$)", type: "number", value: v.acquiredValue, attrs: { inputmode: "decimal", min: 0, step: "0.01" } })}
      </div>
      ${formField({ id: "notes", label: "Observações", type: "textarea", value: v.notes })}
    </details>
  `);
  return formModal({
    title: editing ? "Editar veículo" : "Novo veículo",
    fields,
    submitLabel: editing ? "Salvar alterações" : "Cadastrar",
    onReady: async (form) => {
      const preview = form.querySelector("#photo-preview");
      if (editing && v.photoId) {
        const url = await attachmentUrl(v.photoId);
        if (url) preview.innerHTML = `<img src="${escapeHtml(url)}" alt="">`;
      }
      form.querySelector("#category").addEventListener("change", (e) => {
        const current2 = Object.fromEntries(new FormData(form));
        form.querySelector("#cat-block").innerHTML = categoryBlock(e.target.value, current2);
      });
      form.querySelector("#photo").addEventListener("change", async (e) => {
        const file = e.target.files[0];
        const err = form.querySelector("#photo-err");
        err.textContent = "";
        const problem = validateImageFile(file);
        if (problem) {
          err.textContent = problem;
          return;
        }
        try {
          photoBlob = await resizeImage(file);
          removePhoto = false;
          const url = URL.createObjectURL(photoBlob);
          preview.innerHTML = `<img src="${escapeHtml(url)}" alt="">`;
        } catch (ex) {
          err.textContent = ex.message;
        }
      });
      form.querySelector("#remove-photo")?.addEventListener("click", (e) => {
        removePhoto = true;
        photoBlob = null;
        preview.innerHTML = icon("car", { size: 36 });
        e.target.remove();
      });
      if (!editing) form.querySelector("#name").focus();
    },
    onSubmit: async (form, fd) => {
      const input = Object.fromEntries(fd);
      delete input.photo;
      const odometer = input.odometer;
      delete input.odometer;
      const data = normalize(input);
      const { ok, errors } = validate(data, { odometer });
      if (!ok) {
        if (Object.keys(errors).some((k) => form.querySelector(`details #${k}`))) form.querySelector("details").open = true;
        return { errors, message: "Confira os campos destacados." };
      }
      let id = v.id;
      try {
        if (editing) await updateVehicle(id, input, { photoBlob, removePhoto });
        else id = await createVehicle(input, { odometer, photoBlob });
      } catch (err) {
        if (err?.name === "QuotaExceededError" || err?.inner?.name === "QuotaExceededError") throw new Error("Sem espaço no aparelho para salvar. Tente sem foto ou libere espaço.");
        throw err;
      }
      if (!editing && !getState().activeVehicleId) await setActiveVehicle(id);
      await vehiclesChanged();
      toast(editing ? "Alterações salvas" : "Veículo cadastrado", { type: "success" });
      return id;
    }
  });
}
var selectedId;
var init_garage = __esm({
  "../../../tmp/meuauto-ixEGPR/js/modules/garage.js"() {
    init_utils();
    init_icons();
    init_state();
    init_emptyState();
    init_formField();
    init_modal();
    init_undoService();
    init_undoToast();
    init_toast();
    init_odometerModal();
    init_catalogs();
    init_vehicleService();
    init_odometerService();
    init_attachmentService();
    init_activeVehicle();
    init_migrations();
    selectedId = null;
    addEventListener("hashchange", () => {
      selectedId = null;
    });
  }
});

// ../../../tmp/meuauto-ixEGPR/js/components/attachments.js
async function attachmentsEditor(container, { parentTable, parentId = null, label = "Anexos", hint = "Fotos, PDFs, notas fiscais, comprovantes." }) {
  const pending = [];
  let existing = parentId ? await listAttachments(parentTable, parentId) : [];
  const urls = [];
  const url = (blob) => {
    const u = URL.createObjectURL(blob);
    urls.push(u);
    return u;
  };
  const inputId = `att-${Math.random().toString(36).slice(2, 8)}`;
  const render2 = () => {
    const items = [
      ...existing.map((a) => ({ kind: "saved", a })),
      ...pending.map((p, i) => ({ kind: "new", a: { ...p, id: `p${i}`, size: p.blob.size }, i }))
    ];
    container.innerHTML = `
      <div class="att">
        <div class="att-head"><strong>${escapeHtml(label)}</strong><label class="btn btn-small" for="${inputId}">${icon("paperclip", { size: 16 })} Adicionar</label>
          <input id="${inputId}" type="file" accept="${ACCEPT}" multiple class="sr-only"></div>
        <p class="muted small">${escapeHtml(hint)}</p>
        <p class="field-err att-err" role="alert"></p>
        ${items.length ? `<ul class="att-list">${items.map(({ kind, a, i }) => `
          <li>
            <button type="button" class="att-thumb" data-view="${kind}:${kind === "new" ? i : escapeHtml(a.id)}" aria-label="Abrir ${escapeHtml(a.name)}">
              ${isImage(a.mimeType) ? `<img src="${escapeHtml(url(a.blob))}" alt="">` : icon("file-text", { size: 26 })}
            </button>
            <span class="att-name">${escapeHtml(a.name)}<small>${formatBytes(a.size)}${kind === "new" ? " · será salvo" : ""}</small></span>
            <button type="button" class="icon-btn" data-remove="${kind}:${kind === "new" ? i : escapeHtml(a.id)}" aria-label="Remover ${escapeHtml(a.name)}">${icon("trash-2", { size: 18 })}</button>
          </li>`).join("")}</ul>` : ""}
      </div>`;
    container.querySelector("input").addEventListener("change", onPick);
    container.querySelectorAll("[data-remove]").forEach((b) => b.addEventListener("click", () => remove(b.dataset.remove)));
    container.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => {
      const [kind, key] = b.dataset.view.split(":");
      const a = kind === "new" ? pending[Number(key)] : existing.find((x) => x.id === key);
      if (a) viewAttachment(a);
    }));
  };
  async function onPick(e) {
    const err = container.querySelector(".att-err");
    const problems = [];
    for (const file of e.target.files) {
      const p = validateFile(file);
      if (p) {
        problems.push(p);
        continue;
      }
      try {
        pending.push(await prepareFile(file));
      } catch (ex) {
        problems.push(ex.message);
      }
    }
    const warn = await spaceWarning(pending.reduce((s, p) => s + p.blob.size, 0));
    render2();
    container.querySelector(".att-err").textContent = [...problems, warn].filter(Boolean).join(" ");
  }
  async function remove(ref) {
    const [kind, key] = ref.split(":");
    if (kind === "new") {
      pending.splice(Number(key), 1);
      render2();
      return;
    }
    const a = existing.find((x) => x.id === key);
    if (!await confirmDialog({ title: "Excluir anexo?", message: `"${a.name}" será apagado do aparelho.`, confirmLabel: "Excluir", danger: true })) return;
    await deleteAttachment(key);
    existing = existing.filter((x) => x.id !== key);
    toast("Anexo excluído", { type: "success" });
    render2();
  }
  render2();
  return {
    async commit(newParentId, vehicleId = null) {
      for (const p of pending) await saveAttachment({ parentTable, parentId: newParentId, vehicleId, name: p.name, blob: p.blob, mimeType: p.mimeType });
      const n = pending.length;
      pending.length = 0;
      return n;
    },
    release() {
      urls.forEach((u) => URL.revokeObjectURL(u));
    }
  };
}
function viewAttachment(a) {
  const u = URL.createObjectURL(a.blob);
  const box = document.createElement("div");
  box.className = "viewer";
  box.innerHTML = isImage(a.mimeType) ? `<img src="${escapeHtml(u)}" alt="${escapeHtml(a.name)}">` : `<p>${icon("file-text", { size: 20 })} ${escapeHtml(a.name)} · ${formatBytes(a.blob.size)}</p>
       <object data="${escapeHtml(u)}" type="application/pdf" class="pdf-frame" aria-label="${escapeHtml(a.name)}"><p class="muted">Pré-visualização indisponível neste navegador.</p></object>`;
  const links = document.createElement("p");
  links.className = "viewer-links";
  links.innerHTML = `<a class="btn" href="${escapeHtml(u)}" target="_blank" rel="noopener">${icon("external-link", { size: 16 })} Abrir</a>
    <a class="btn" href="${escapeHtml(u)}" download="${escapeHtml(a.name)}">${icon("download", { size: 16 })} Baixar</a>`;
  box.append(links);
  openModal({ title: a.name, body: box, actions: [{ label: "Fechar", value: "ok", variant: "primary" }] }).then(() => URL.revokeObjectURL(u));
}
var isImage;
var init_attachments = __esm({
  "../../../tmp/meuauto-ixEGPR/js/components/attachments.js"() {
    init_utils();
    init_icons();
    init_modal();
    init_toast();
    init_attachmentService();
    isImage = (t) => String(t).startsWith("image/");
  }
});

// ../../../tmp/meuauto-ixEGPR/js/modules/maintenance.js
var maintenance_exports = {};
__export(maintenance_exports, {
  openRecordForm: () => openRecordForm,
  renderMaintenance: () => renderMaintenance
});
async function renderMaintenance(outlet2) {
  const vid = getState().activeVehicleId;
  const vehicle = vid ? await getVehicle(vid) : null;
  if (!vehicle) {
    outlet2.innerHTML = String(html`<header class="page-head"><h1>Manutenção</h1></header>
      ${emptyState({ iconName: "car", title: "Cadastre um veículo primeiro", text: "Os planos e o histórico de manutenção ficam ligados a cada veículo.", actionLabel: "Ir para a garagem", actionId: "go-garage" })}`);
    outlet2.querySelector("#go-garage").addEventListener("click", () => {
      location.hash = "garagem";
    });
    return;
  }
  if (!TABS.some(([k]) => k === tab)) tab = TABS[0][0];
  const [summary, records] = await Promise.all([FEATURES.plansTab ? planStatusList(vid) : [], listRecords(vid)]);
  const recordCount = records.length;
  const lastRecord = records[0];
  const spent = records.reduce((s, r) => s + (Number.isFinite(r.cost) ? r.cost : 0), 0);
  const nLate = summary.filter((p) => p.status === "vencido").length;
  const nWarn = summary.filter((p) => p.status === "atencao").length;
  const headline = nLate ? `${nLate} ${nLate === 1 ? "item vencido" : "itens vencidos"}` : nWarn ? `${nWarn} ${nWarn === 1 ? "item vence" : "itens vencem"} em breve` : summary.length ? "Tudo em dia" : "Nenhum plano ainda";
  outlet2.innerHTML = String(html`
    <header class="page-head"><h1>Manutenção</h1><p class="muted">${displayName(vehicle)}</p></header>
    ${!FEATURES.maintenanceHero ? html`<div class="action-row"><button class="btn btn-primary" id="new-record" type="button">${raw(icon("plus", { size: 18 }))} Registrar serviço</button></div>` : FEATURES.plansTab ? html`
    <section class="hero-card">
      <small>Planos de manutenção</small>
      <h2>${headline}</h2>
      <small>${summary.length} ${summary.length === 1 ? "plano" : "planos"} · ${recordCount} ${recordCount === 1 ? "serviço registrado" : "serviços registrados"}</small>
      <div class="acts">
        <button class="btn btn-on-dark-primary" id="new-record" type="button">${raw(icon("check", { size: 18 }))} Registrar</button>
        <button class="btn btn-on-dark" id="hero-new-plan" type="button">${raw(icon("plus", { size: 18 }))} Novo plano</button>
      </div>
    </section>` : html`
    <section class="hero-card">
      <small>Serviços de manutenção</small>
      <h2>${recordCount ? `${recordCount} ${recordCount === 1 ? "serviço registrado" : "serviços registrados"}` : "Nenhum serviço ainda"}</h2>
      <small>${lastRecord ? `Último: ${lastRecord.name} em ${formatDate(lastRecord.date)}${spent ? ` · total ${formatBRL(spent)}` : ""}` : "Registre trocas, revisões e consertos com valor, oficina e notas."}</small>
      <div class="acts">
        <button class="btn btn-on-dark-primary" id="new-record" type="button">${raw(icon("plus", { size: 18 }))} Registrar serviço</button>
      </div>
    </section>`}
    <div class="segmented tabs" role="tablist">
      ${TABS.map(([k, l]) => html`<button type="button" role="tab" aria-selected="${tab === k}" data-tab="${k}" class="${tab === k ? "on" : ""}">${l}</button>`)}
    </div>
    <div id="tab-body"></div>`);
  outlet2.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.tab;
    renderMaintenance(outlet2);
  }));
  outlet2.querySelector("#new-record").addEventListener("click", async () => {
    if (await openRecordForm(vid)) renderMaintenance(outlet2);
  });
  outlet2.querySelector("#hero-new-plan")?.addEventListener("click", async () => {
    if (await openPlanForm(vid)) renderMaintenance(outlet2);
  });
  const body = outlet2.querySelector("#tab-body");
  if (tab === "planos") await renderPlans(body, vid, outlet2);
  else if (tab === "historico") await renderHistory(body, vid, outlet2);
  else renderCatalog(body, vid, outlet2);
}
async function renderPlans(body, vid, outlet2) {
  const list = await planStatusList(vid);
  const km = await getCurrent(vid);
  body.innerHTML = String(html`
    ${km === null ? html`<p class="hint">${raw(icon("info", { size: 16 }))} Informe a quilometragem do veículo para o controle por km funcionar.</p>` : ""}
    ${list.length ? html`<ul class="plan-list">${list.map((p) => html`
      <li class="plan plan-${p.status}">
        <button type="button" class="plan-main" data-plan="${p.plan.id}">
          <span class="plan-head"><strong>${p.plan.name}</strong>${statusBadge(p.status)}</span>
          <small>${describeDue(p)}</small>
          <small class="muted">${describeLast(p)}</small>
        </button>
        ${p.status === "vencido" || p.status === "atencao" ? html`<div class="acts plan-acts"><button class="btn ${p.status === "vencido" ? "btn-primary" : ""}" type="button" data-done="${p.plan.id}">${raw(icon("check", { size: 18 }))} Registrar feito</button></div>` : ""}
      </li>`)}</ul>` : emptyState({ iconName: "wrench", title: "Nenhum plano ainda", text: "Um plano diz de quanto em quanto tempo ou quilometragem um item precisa de atenção. O app avisa antes de vencer.", actionLabel: "Criar primeiro plano", actionId: "first-plan" })}
    <details class="explain"><summary>Como funciona o semáforo</summary>
      <p><strong>Em dia</strong>: dentro do intervalo. <strong>Atenção</strong>: chegou na margem de aviso. <strong>Vencido</strong>: passou da data ou da quilometragem, o que vier primeiro. <strong>Sem registro</strong>: falta a data ou o km da última vez.</p>
      <p>${MANUAL_NOTE}</p>
    </details>`);
  const open = async (id, preset) => {
    if (await openPlanForm(vid, id, preset)) renderMaintenance(outlet2);
  };
  body.querySelector("#first-plan")?.addEventListener("click", () => open());
  body.querySelector("#new-plan")?.addEventListener("click", () => open());
  body.querySelectorAll("[data-plan]").forEach((b) => b.addEventListener("click", () => open(b.dataset.plan)));
  body.querySelectorAll("[data-done]").forEach((b) => b.addEventListener("click", async () => {
    const p = list.find((x) => x.plan.id === b.dataset.done);
    if (await openRecordForm(vid, null, { planId: p.plan.id, name: p.plan.name, category: p.plan.category, catalogKey: p.plan.catalogKey })) renderMaintenance(outlet2);
  }));
}
function describeDue(p) {
  const parts = [];
  if (p.dueOdometer !== null && p.dueOdometer !== void 0) {
    parts.push(p.kmLeft === null || p.kmLeft === void 0 ? `Próxima aos ${formatKm(p.dueOdometer)}` : p.kmLeft < 0 ? `Passou ${formatKm(-p.kmLeft)} do limite (${formatKm(p.dueOdometer)})` : `Faltam ${formatKm(p.kmLeft)} (aos ${formatKm(p.dueOdometer)})`);
  }
  if (p.dueDate) {
    parts.push(p.daysLeft < 0 ? `venceu em ${formatDate(p.dueDate)}` : p.daysLeft === 0 ? "vence hoje" : `até ${formatDate(p.dueDate)} (${p.daysLeft} dias)`);
  }
  return parts.length ? parts.join(" · ") : "Informe quando foi feito pela última vez para calcular o próximo.";
}
function describeLast(p) {
  const bits = [p.lastDate ? formatDate(p.lastDate) : null, p.lastOdometer !== null && p.lastOdometer !== void 0 ? formatKm(p.lastOdometer) : null].filter(Boolean);
  const every = [p.plan.intervalKm ? `a cada ${formatKm(p.plan.intervalKm)}` : null, p.plan.intervalMonths ? `a cada ${p.plan.intervalMonths} ${p.plan.intervalMonths === 1 ? "mês" : "meses"}` : null].filter(Boolean).join(" ou ");
  return `${every ? every.charAt(0).toUpperCase() + every.slice(1) : ""}${bits.length ? ` · Última: ${bits.join(", ")}` : ""}`;
}
async function openPlanForm(vid, id = null, preset = null) {
  const plan = id ? await getPlan(id) : { catalogKey: preset?.key || "", name: preset?.name || "", category: preset?.category || "Outros", warnKm: 1e3, warnDays: 30 };
  const options = [{ value: "", label: "Item personalizado" }, ...CATALOG.map((c) => ({ value: c.key, label: c.name }))];
  const fields = String(html`
    ${formField({ id: "catalogKey", label: "Item do catálogo", value: plan.catalogKey, options })}
    ${formField({ id: "name", label: "Nome do plano", value: plan.name, required: true, attrs: { maxlength: 60 } })}
    ${formField({ id: "category", label: "Categoria", value: plan.category, options: MAINTENANCE_CATEGORIES.map((c) => ({ value: c, label: c })) })}
    <p class="hint">${raw(icon("info", { size: 16 }))} ${MANUAL_NOTE}</p>
    <div class="grid-2">
      ${formField({ id: "intervalKm", label: "A cada (km)", type: "number", value: plan.intervalKm, attrs: { inputmode: "numeric", min: 1, step: 1 } })}
      ${formField({ id: "intervalMonths", label: "Ou a cada (meses)", type: "number", value: plan.intervalMonths, attrs: { inputmode: "numeric", min: 1, step: 1 } })}
    </div>
    <div class="grid-2">
      ${formField({ id: "baselineOdometer", label: "Última vez (km)", type: "number", value: plan.baselineOdometer, help: "Se não lembrar, deixe em branco.", attrs: { inputmode: "numeric", min: 0, step: 1 } })}
      ${formField({ id: "baselineDate", label: "Última vez (data)", type: "date", value: plan.baselineDate, attrs: { max: todayISO() } })}
    </div>
    <div class="grid-2">
      ${formField({ id: "warnKm", label: "Avisar antes (km)", type: "number", value: plan.warnKm, attrs: { inputmode: "numeric", min: 0, step: 1 } })}
      ${formField({ id: "warnDays", label: "Avisar antes (dias)", type: "number", value: plan.warnDays, attrs: { inputmode: "numeric", min: 0, step: 1 } })}
    </div>
    ${formField({ id: "source", label: "De onde veio o intervalo", value: plan.source || "usuário", options: [{ value: "usuário", label: "Defini eu mesmo" }, { value: "manual do veículo", label: "Manual do veículo" }, { value: "oficina", label: "Recomendação da oficina" }] })}
    <div id="catalog-info"></div>
    ${id ? html`<button type="button" class="btn btn-danger-outline" id="delete-plan">${raw(icon("trash-2", { size: 18 }))} Excluir plano</button>` : ""}
  `);
  let deleted = false;
  const result = await formModal({
    title: id ? "Editar plano" : "Novo plano de manutenção",
    fields,
    onReady: (form) => {
      const info = form.querySelector("#catalog-info");
      const show = (key) => {
        const c = catalogItem(key);
        info.innerHTML = c ? catalogCard(c, true) : "";
      };
      show(plan.catalogKey);
      form.querySelector("#catalogKey").addEventListener("change", (e) => {
        const c = catalogItem(e.target.value);
        if (c) {
          form.querySelector("#name").value = c.name;
          form.querySelector("#category").value = c.category;
        }
        show(e.target.value);
      });
      form.querySelector("#delete-plan")?.addEventListener("click", async () => {
        if (!await confirmDialog({ title: "Excluir plano?", message: "Os serviços já registrados continuam no histórico. Só o plano e seus alertas deixam de existir.", confirmLabel: "Excluir", danger: true })) return;
        const h = await undoable(() => deletePlan(id));
        deleted = true;
        undoToast("Plano excluído", h);
        form.closest("dialog").close();
      });
    },
    onSubmit: async (form, fd) => {
      const data = normalizePlan(Object.fromEntries(fd));
      const errors = validatePlan(data);
      if (Object.keys(errors).length) return { errors, message: "Confira os campos destacados." };
      await savePlan(vid, Object.fromEntries(fd), id);
      toast(id ? "Plano atualizado" : "Plano criado", { type: "success" });
      return true;
    }
  });
  return result || deleted;
}
async function renderHistory(body, vid, outlet2) {
  const records = await listRecords(vid);
  const total = records.reduce((s, r) => s + (r.cost || 0), 0);
  body.innerHTML = String(html`
    ${records.length ? html`
      <p class="muted">${records.length} serviço(s) · total ${formatBRL(total)}</p>
      <ul class="record-list">${records.map((r) => html`
        <li><button type="button" class="record" data-record="${r.id}">
          <span class="record-date">${formatDate(r.date)}</span>
          <span class="record-main"><strong>${r.name}</strong><small>${[r.type, r.category, Number.isFinite(r.odometer) ? formatKm(r.odometer) : null, r.shop].filter(Boolean).join(" · ")}</small></span>
          <span class="record-cost">${Number.isFinite(r.cost) ? formatBRL(r.cost) : ""}</span>
        </button></li>`)}</ul>` : emptyState({ iconName: "wrench", title: "Nenhum serviço registrado", text: "Registre trocas de óleo, revisões, consertos e inspeções para ter o histórico completo do veículo.", actionLabel: "Registrar serviço", actionId: "first-record" })}`);
  body.querySelector("#first-record")?.addEventListener("click", async () => {
    if (await openRecordForm(vid)) renderMaintenance(outlet2);
  });
  body.querySelectorAll("[data-record]").forEach((b) => b.addEventListener("click", async () => {
    if (await openRecordForm(vid, b.dataset.record)) renderMaintenance(outlet2);
  }));
}
async function openRecordForm(vid, id = null, preset = {}) {
  const rec = id ? await getRecord(id) : { date: todayISO(), type: "Preventiva", category: "Outros", odometer: await getCurrent(vid), ...preset };
  const plans = await listPlans(vid);
  const fields = String(html`
    ${!FEATURES.plansTab ? html`<input type="hidden" id="planId" name="planId" value="${rec.planId || ""}">` : plans.length ? formField({ id: "planId", label: "Faz parte de um plano?", value: rec.planId || "", help: "Ligar a um plano atualiza o próximo vencimento automaticamente.", options: [{ value: "", label: "Não, serviço avulso" }, ...plans.map((p) => ({ value: p.id, label: p.name }))] }) : ""}
    ${formField({ id: "catalogKey", label: "Item do catálogo (opcional)", value: rec.catalogKey || "", options: [{ value: "", label: "Outro serviço" }, ...CATALOG.map((c) => ({ value: c.key, label: c.name }))] })}
    ${formField({ id: "name", label: "Serviço", value: rec.name, required: true, attrs: { maxlength: 80, placeholder: "Ex.: Troca de óleo e filtro" } })}
    <div class="grid-2">
      ${formField({ id: "type", label: "Tipo", value: rec.type, options: MAINTENANCE_TYPES.map((t) => ({ value: t, label: t })) })}
      ${formField({ id: "category", label: "Categoria", value: rec.category, options: MAINTENANCE_CATEGORIES.map((c) => ({ value: c, label: c })) })}
    </div>
    <div class="grid-2">
      ${formField({ id: "date", label: "Data", type: "date", value: rec.date, required: true, attrs: { max: todayISO() } })}
      ${formField({ id: "odometer", label: "Quilometragem", type: "number", value: rec.odometer, attrs: { inputmode: "numeric", min: 0, step: 1 } })}
    </div>
    <div class="grid-2">
      ${formField({ id: "cost", label: "Valor (R$)", type: "number", value: rec.cost, attrs: { inputmode: "decimal", min: 0, step: "0.01" } })}
      ${formField({ id: "shop", label: "Oficina", value: rec.shop, attrs: { maxlength: 60 } })}
    </div>
    <details class="explain" ${id ? "open" : ""}><summary>Detalhes (opcional)</summary>
      ${formField({ id: "description", label: "O que foi feito", type: "textarea", value: rec.description })}
      ${formField({ id: "parts", label: "Peças utilizadas (uma por linha)", type: "textarea", value: (rec.parts || []).join("\n") })}
      ${formField({ id: "notes", label: "Observações", type: "textarea", value: rec.notes })}
      <div id="next-block" class="grid-2">
        ${formField({ id: "nextDate", label: "Próxima prevista (data)", type: "date", value: rec.nextDate })}
        ${formField({ id: "nextOdometer", label: "Próxima prevista (km)", type: "number", value: rec.nextOdometer, attrs: { inputmode: "numeric", min: 0, step: 1 } })}
      </div>
    </details>
    <div id="att-box"></div>
    ${id ? html`<button type="button" class="btn btn-danger-outline" id="delete-record">${raw(icon("trash-2", { size: 18 }))} Excluir registro</button>` : ""}
  `);
  let deleted = false, editor;
  const result = await formModal({
    title: id ? "Editar serviço" : "Registrar serviço",
    fields,
    onReady: async (form) => {
      editor = await attachmentsEditor(form.querySelector("#att-box"), { parentTable: "maintenance", parentId: id, hint: "Nota fiscal, orçamento, laudo, fotos das peças." });
      const plan = form.querySelector("#planId");
      const next = form.querySelector("#next-block");
      const syncPlan = () => {
        const p = plans.find((x) => x.id === plan?.value);
        next.hidden = !!p;
        if (p && !form.querySelector("#name").value) {
          form.querySelector("#name").value = p.name;
          form.querySelector("#category").value = p.category;
          if (p.catalogKey) form.querySelector("#catalogKey").value = p.catalogKey;
        }
      };
      plan?.addEventListener("change", () => {
        form.querySelector("#name").value = "";
        syncPlan();
      });
      syncPlan();
      form.querySelector("#catalogKey").addEventListener("change", (e) => {
        const c = catalogItem(e.target.value);
        if (c) {
          form.querySelector("#name").value = c.name;
          form.querySelector("#category").value = c.category;
        }
      });
      form.querySelector("#delete-record")?.addEventListener("click", async () => {
        if (!await confirmDialog({ title: "Excluir registro?", message: "O serviço sai do histórico e os alertas são recalculados.", confirmLabel: "Excluir", danger: true })) return;
        const h = await undoable(() => deleteRecord(id));
        deleted = true;
        undoToast("Registro excluído", h);
        form.closest("dialog").close();
      });
    },
    onSubmit: async (form, fd) => {
      const input = Object.fromEntries(fd);
      const data = normalizeRecord(input);
      const errors = validateRecord(data);
      if (Object.keys(errors).length) {
        if (Object.keys(errors).some((k) => form.querySelector(`details #${k}`))) form.querySelector("details").open = true;
        return { errors, message: "Confira os campos destacados." };
      }
      const newId = await saveRecord(vid, input, id);
      await editor.commit(newId, vid);
      if (!id && preset.resolvesRecordId) await resolveNext(preset.resolvesRecordId);
      toast(id ? "Serviço atualizado" : "Serviço registrado", { type: "success" });
      return true;
    }
  });
  editor?.release();
  return result || deleted;
}
function catalogCard(c, compact = false) {
  return String(html`
    <div class="catalog-card ${compact ? "compact" : ""}">
      ${compact ? "" : html`<p class="cat-tag">${c.category}</p>`}
      <p><strong>O que é:</strong> ${c.whatIs}</p>
      <p><strong>Para que serve:</strong> ${c.purpose}</p>
      <p><strong>Por que precisa de atenção:</strong> ${c.why}</p>
      <p><strong>Sinais comuns de desgaste:</strong></p>
      <ul>${c.signs.map((s) => html`<li>${s}</li>`)}</ul>
    </div>`);
}
function renderCatalog(body, vid, outlet2) {
  const groups = MAINTENANCE_CATEGORIES.map((cat) => [cat, CATALOG.filter((c) => c.category === cat)]).filter(([, items]) => items.length);
  body.innerHTML = String(html`
    <p class="muted">Explicações simples dos itens mais comuns. ${MANUAL_NOTE}</p>
    ${groups.map(([cat, items]) => html`
      <h2 class="section-title">${cat}</h2>
      <div class="catalog-list">${items.map((c) => html`
        <details class="explain catalog-item"><summary>${c.name}</summary>
          ${raw(catalogCard(c))}
          ${FEATURES.plansTab ? html`<button class="btn" type="button" data-make-plan="${c.key}">${raw(icon("plus", { size: 18 }))} Criar plano para este item</button>` : ""}
        </details>`)}</div>`)}`);
  body.querySelectorAll("[data-make-plan]").forEach((b) => b.addEventListener("click", async () => {
    if (await openPlanForm(vid, null, catalogItem(b.dataset.makePlan))) {
      tab = "planos";
      renderMaintenance(outlet2);
    }
  }));
}
var ALL_TABS, TABS, tab;
var init_maintenance = __esm({
  "../../../tmp/meuauto-ixEGPR/js/modules/maintenance.js"() {
    init_utils();
    init_icons();
    init_state();
    init_emptyState();
    init_statusBadge();
    init_formField();
    init_modal();
    init_undoService();
    init_undoToast();
    init_toast();
    init_catalog();
    init_maintenanceService();
    init_odometerService();
    init_vehicleService();
    init_attachments();
    init_features();
    ALL_TABS = [["planos", "Planos"], ["historico", "Histórico"], ["catalogo", "Catálogo"]];
    TABS = ALL_TABS.filter(([k]) => k !== "planos" || FEATURES.plansTab);
    tab = TABS[0][0];
  }
});

// ../../../tmp/meuauto-ixEGPR/js/services/occurrenceService.js
async function listOccurrences(vehicleId) {
  return (await db.occurrences.where("vehicleId").equals(vehicleId).toArray()).sort((a, b) => String(b.date).localeCompare(String(a.date)));
}
function normalizeOccurrence(input) {
  return {
    title: str2(input.title),
    type: str2(input.type) || "Observação geral",
    date: str2(input.date),
    odometer: num3(input.odometer),
    description: str2(input.description),
    symptoms: str2(input.symptoms),
    status: str2(input.status) || "Aberta",
    linkedMaintenanceId: str2(input.linkedMaintenanceId)
  };
}
function validateOccurrence(o) {
  const e = {
    title: required(o.title, "Título"),
    date: required(o.date, "Data") || validDate(o.date, "Data", { notFuture: true }),
    odometer: positiveNumber(o.odometer, "Quilometragem", { allowZero: true, max: 3e6 })
  };
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v));
}
async function saveOccurrence(vehicleId, input, id = null) {
  const data = normalizeOccurrence(input);
  if (data.linkedMaintenanceId && data.status === "Aberta") data.status = "Resolvida";
  const now = (/* @__PURE__ */ new Date()).toISOString();
  if (id) await db.occurrences.update(id, { ...data, updatedAt: now });
  else {
    id = uuid();
    await db.occurrences.add({ ...data, id, vehicleId, createdAt: now, updatedAt: now });
  }
  return id;
}
async function deleteOccurrence(id) {
  await db.transaction("rw", db.occurrences, db.attachments, async () => {
    await deleteAttachmentsOf("occurrences", id);
    await db.occurrences.delete(id);
  });
}
var num3, str2, getOccurrence;
var init_occurrenceService = __esm({
  "../../../tmp/meuauto-ixEGPR/js/services/occurrenceService.js"() {
    init_database();
    init_utils();
    init_validation();
    init_attachmentService();
    num3 = (v) => v === "" || v === null || v === void 0 ? null : Number(String(v).replace(",", "."));
    str2 = (v) => typeof v === "string" ? v.trim() || null : v ?? null;
    getOccurrence = (id) => db.occurrences.get(id);
  }
});

// ../../../tmp/meuauto-ixEGPR/js/services/tripService.js
async function listTrips(vehicleId) {
  return (await db.trips.where("vehicleId").equals(vehicleId).toArray()).sort((a, b) => String(b.startDate).localeCompare(String(a.startDate)));
}
function normalizeTrip(input) {
  return {
    destination: str3(input.destination),
    startDate: str3(input.startDate),
    endDate: str3(input.endDate),
    startOdometer: num4(input.startOdometer),
    endOdometer: num4(input.endOdometer),
    notes: str3(input.notes)
  };
}
function validateTrip(t) {
  const e = {
    destination: required(t.destination, "Destino"),
    startDate: required(t.startDate, "Data de saída") || validDate(t.startDate, "Data de saída"),
    endDate: validDate(t.endDate, "Data de retorno"),
    startOdometer: positiveNumber(t.startOdometer, "Km na saída", { allowZero: true, max: 3e6 }),
    endOdometer: positiveNumber(t.endOdometer, "Km na chegada", { allowZero: true, max: 3e6 })
  };
  if (!e.endDate && t.endDate && t.startDate && t.endDate < t.startDate) e.endDate = "O retorno precisa ser depois da saída.";
  if (!e.endOdometer && Number.isFinite(t.endOdometer) && Number.isFinite(t.startOdometer) && t.endOdometer <= t.startOdometer) e.endOdometer = "O km na chegada precisa ser maior que na saída.";
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v));
}
async function saveTrip(vehicleId, input, id = null) {
  const data = normalizeTrip(input);
  const now = (/* @__PURE__ */ new Date()).toISOString();
  if (id) {
    await db.trips.update(id, { ...data, updatedAt: now });
    await db.odometers.where("vehicleId").equals(vehicleId).filter((o) => o.sourceId === id).delete();
  } else {
    id = uuid();
    await db.trips.add({ ...data, id, vehicleId, createdAt: now, updatedAt: now });
  }
  if (Number.isFinite(data.endOdometer)) await addReading(vehicleId, { odometer: data.endOdometer, date: data.endDate || data.startDate, source: "viagem", sourceId: id });
  await recalculate(vehicleId);
  return id;
}
async function deleteTrip(id) {
  const t = await getTrip(id);
  if (!t) return;
  await db.transaction("rw", db.trips, db.odometers, db.expenses, async () => {
    await db.trips.delete(id);
    await db.odometers.where("vehicleId").equals(t.vehicleId).filter((o) => o.sourceId === id).delete();
    await db.expenses.where("vehicleId").equals(t.vehicleId).filter((e) => e.tripId === id).modify({ tripId: null });
  });
  await recalculate(t.vehicleId);
}
async function tripExpenses(vehicleId, tripId) {
  return db.expenses.where("vehicleId").equals(vehicleId).filter((e) => e.tripId === tripId).toArray();
}
var num4, str3, getTrip, tripDistance;
var init_tripService = __esm({
  "../../../tmp/meuauto-ixEGPR/js/services/tripService.js"() {
    init_database();
    init_utils();
    init_validation();
    init_odometerService();
    init_reminderService();
    num4 = (v) => v === "" || v === null || v === void 0 ? null : Number(String(v).replace(",", "."));
    str3 = (v) => typeof v === "string" ? v.trim() || null : v ?? null;
    getTrip = (id) => db.trips.get(id);
    tripDistance = (t) => Number.isFinite(t.startOdometer) && Number.isFinite(t.endOdometer) && t.endOdometer > t.startOdometer ? t.endOdometer - t.startOdometer : null;
  }
});

// ../../../tmp/meuauto-ixEGPR/js/services/documentService.js
async function defaultOwnerId() {
  return (await db.settings.get("defaultOwnerId"))?.value ?? (await db.owners.toCollection().first())?.id ?? null;
}
async function listVehicleDocuments(vehicleId) {
  return (await db.documents.where("vehicleId").equals(vehicleId).toArray()).sort(byExpiration);
}
async function listPersonalDocuments() {
  return (await db.documents.filter((d) => !d.vehicleId).toArray()).sort(byExpiration);
}
function normalizeDocument(input) {
  return {
    type: str4(input.type) || "Outros",
    title: str4(input.title),
    issueDate: str4(input.issueDate),
    expirationDate: str4(input.expirationDate),
    amount: num5(input.amount),
    status: str4(input.status) || "Pendente",
    leadDays: num5(input.leadDays) ?? 30,
    notes: str4(input.notes)
  };
}
function validateDocument(d) {
  const e = {
    title: d.type === "Outros" ? required(d.title, "Nome do documento") : null,
    issueDate: validDate(d.issueDate, "Emissão"),
    expirationDate: validDate(d.expirationDate, "Vencimento"),
    amount: positiveNumber(d.amount, "Valor", { allowZero: true, max: 1e7 }),
    leadDays: positiveNumber(d.leadDays, "Antecedência", { allowZero: true, max: 365 })
  };
  if (!e.expirationDate && d.issueDate && d.expirationDate && d.expirationDate < d.issueDate) e.expirationDate = "O vencimento precisa ser depois da emissão.";
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v));
}
async function saveDocument(vehicleId, input, id = null) {
  const data = normalizeDocument(input);
  const personal = isPersonal(data.type);
  const owner = await defaultOwnerId();
  const placement = { vehicleId: personal ? null : vehicleId, ownerId: owner };
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const before = id ? await getDocument(id) : null;
  if (id) await db.documents.update(id, { ...data, ...placement, updatedAt: now });
  else {
    id = uuid();
    await db.documents.add({ ...data, ...placement, id, createdAt: now, updatedAt: now });
  }
  if (placement.vehicleId) await recalculate(placement.vehicleId);
  if (before?.vehicleId && before.vehicleId !== placement.vehicleId) await recalculate(before.vehicleId);
  await recalculateOwner();
  return id;
}
async function deleteDocument(id) {
  const d = await getDocument(id);
  if (!d) return;
  await db.transaction("rw", db.documents, db.attachments, async () => {
    await deleteAttachmentsOf("documents", id);
    await db.documents.delete(id);
  });
  if (d.vehicleId) await recalculate(d.vehicleId);
  await recalculateOwner();
}
function documentLabel(d) {
  return d.type === "Outros" ? d.title || "Documento" : d.title ? `${d.type} · ${d.title}` : d.type;
}
var num5, str4, isPersonal, byExpiration, getDocument;
var init_documentService = __esm({
  "../../../tmp/meuauto-ixEGPR/js/services/documentService.js"() {
    init_database();
    init_utils();
    init_validation();
    init_catalogs();
    init_attachmentService();
    init_reminderService();
    num5 = (v) => v === "" || v === null || v === void 0 ? null : Number(String(v).replace(",", "."));
    str4 = (v) => typeof v === "string" ? v.trim() || null : v ?? null;
    isPersonal = (type2) => PERSONAL_DOCUMENTS.includes(type2);
    byExpiration = (a, b) => String(a.expirationDate || "9999").localeCompare(String(b.expirationDate || "9999"));
    getDocument = (id) => db.documents.get(id);
  }
});

// ../../../tmp/meuauto-ixEGPR/js/services/fuelService.js
async function listFuel(vehicleId) {
  const rows = await db.fuelRecords.where("vehicleId").equals(vehicleId).toArray();
  return rows.sort((a, b) => String(b.date).localeCompare(String(a.date)) || (b.odometer ?? 0) - (a.odometer ?? 0));
}
function normalizeFuel(input) {
  const values = completeFuelValues({ liters: num6(input.liters), pricePerLiter: num6(input.pricePerLiter), total: num6(input.total) }) || {};
  return {
    date: str5(input.date),
    odometer: num6(input.odometer),
    fuelType: str5(input.fuelType) || "Gasolina",
    liters: values.liters ?? num6(input.liters),
    pricePerLiter: values.pricePerLiter ?? num6(input.pricePerLiter),
    total: values.total ?? num6(input.total),
    fullTank: input.fullTank === true || input.fullTank === "on" || input.fullTank === "true",
    station: str5(input.station),
    notes: str5(input.notes)
  };
}
async function validateFuel(vehicleId, f, id = null) {
  const unit = isElectric(f.fuelType) ? "kWh" : "Litros";
  const e = {
    date: required(f.date, "Data") || validDate(f.date, "Data", { notFuture: true }),
    odometer: required(f.odometer, "Quilometragem") || positiveNumber(f.odometer, "Quilometragem", { allowZero: true, max: 3e6 }),
    liters: required(f.liters, unit) || positiveNumber(f.liters, unit, { max: 1500 }),
    pricePerLiter: positiveNumber(f.pricePerLiter, "Preço", { max: 100 }),
    total: positiveNumber(f.total, "Valor total", { max: 1e5 })
  };
  if (!f.total && !f.pricePerLiter && !e.liters) e.total = "Informe o valor total ou o preço por litro.";
  if (f.liters && f.pricePerLiter && f.total && Math.abs(f.liters * f.pricePerLiter - f.total) > Math.max(1, f.total * 0.02)) {
    e.total = "Litros × preço não bate com o total. Confira os valores.";
  }
  if (!e.odometer && !e.date && Number.isFinite(f.odometer)) {
    const others = (await db.fuelRecords.where("vehicleId").equals(vehicleId).toArray()).filter((r) => r.id !== id);
    const prev = others.filter((r) => r.date <= f.date).sort((a, b) => b.odometer - a.odometer)[0];
    const next = others.filter((r) => r.date > f.date).sort((a, b) => a.odometer - b.odometer)[0];
    if (prev && f.odometer <= prev.odometer) e.odometer = `Precisa ser maior que ${prev.odometer.toLocaleString("pt-BR")} km, do abastecimento de ${prev.date.split("-").reverse().join("/")}.`;
    else if (next && f.odometer >= next.odometer) e.odometer = `Precisa ser menor que ${next.odometer.toLocaleString("pt-BR")} km, do abastecimento de ${next.date.split("-").reverse().join("/")}.`;
  }
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v));
}
async function saveFuel(vehicleId, input, id = null) {
  const data = normalizeFuel(input);
  const now = (/* @__PURE__ */ new Date()).toISOString();
  await db.transaction("rw", db.fuelRecords, db.odometers, async () => {
    if (id) {
      await db.fuelRecords.update(id, { ...data, updatedAt: now });
      await db.odometers.where("vehicleId").equals(vehicleId).filter((o) => o.sourceId === id).delete();
    } else {
      id = uuid();
      await db.fuelRecords.add({ ...data, id, vehicleId, createdAt: now, updatedAt: now });
    }
    if (Number.isFinite(data.odometer)) await addReading(vehicleId, { odometer: data.odometer, date: data.date || todayISO(), source: "abastecimento", sourceId: id });
  });
  await recalculate(vehicleId);
  return id;
}
async function deleteFuel(id) {
  const r = await getFuel(id);
  if (!r) return;
  await db.transaction("rw", db.fuelRecords, db.odometers, db.expenses, async () => {
    await db.fuelRecords.delete(id);
    await db.odometers.where("vehicleId").equals(r.vehicleId).filter((o) => o.sourceId === id).delete();
    await db.expenses.where("[linkedTable+linkedId]").equals(["fuelRecords", id]).modify({ linkedTable: null, linkedId: null });
  });
  await recalculate(r.vehicleId);
}
function fuelStats(records) {
  const liquid = records.filter((r) => !isElectric(r.fuelType));
  const electric = records.filter((r) => isElectric(r.fuelType));
  const eco = fuelEconomy(liquid);
  const ecoE = fuelEconomy(electric);
  const totalSpent = records.reduce((s, r) => s + (r.total || 0), 0);
  const distance = eco.segments.reduce((s, x) => s + x.distance, 0) + ecoE.segments.reduce((s, x) => s + x.distance, 0);
  return {
    economy: eco,
    economyElectric: ecoE,
    avgPrice: averagePricePerLiter(liquid),
    totalSpent,
    count: records.length,
    partials: records.filter((r) => !r.fullTank).length,
    // Custo de combustível por km: total gasto nos trechos medidos / distância medida.
    fuelCostPerKm: (() => {
      if (!distance) return null;
      let cost = 0;
      for (const group of [liquid, electric]) {
        const sorted = [...group].sort((a, b) => a.odometer - b.odometer);
        let started = false, acc = 0;
        for (const r of sorted) {
          if (!started) {
            if (r.fullTank) started = true;
            continue;
          }
          acc += r.total || 0;
          if (r.fullTank) {
            cost += acc;
            acc = 0;
          }
        }
      }
      return costPerKm(cost, distance);
    })()
  };
}
var num6, str5, getFuel;
var init_fuelService = __esm({
  "../../../tmp/meuauto-ixEGPR/js/services/fuelService.js"() {
    init_database();
    init_utils();
    init_validation();
    init_calculations();
    init_odometerService();
    init_reminderService();
    init_catalogs();
    num6 = (v) => v === "" || v === null || v === void 0 ? null : Number(String(v).replace(",", "."));
    str5 = (v) => typeof v === "string" ? v.trim() || null : v ?? null;
    getFuel = (id) => db.fuelRecords.get(id);
  }
});

// ../../../tmp/meuauto-ixEGPR/js/modules/fuel.js
var fuel_exports = {};
__export(fuel_exports, {
  noVehicle: () => noVehicle,
  openFuelForm: () => openFuelForm,
  renderFuel: () => renderFuel
});
async function renderFuel(outlet2) {
  const vid = getState().activeVehicleId;
  const vehicle = vid ? await getVehicle(vid) : null;
  if (!vehicle) return noVehicle(outlet2, "Abastecimento");
  const records = await listFuel(vid);
  const st = fuelStats(records);
  const unit = st.economy.average ? "km/L" : st.economyElectric.average ? "km/kWh" : "km/L";
  const avg = st.economy.average ?? st.economyElectric.average;
  outlet2.innerHTML = String(html`
    <header class="page-head"><h1>Abastecimento</h1><p class="muted">${displayName(vehicle)}</p></header>
    <section class="hero-card">
      <small>Consumo médio</small>
      <h2>${avg ? `${formatNumber(avg)} ${unit}` : records.length ? "Ainda sem média" : "Nenhum abastecimento"}</h2>
      <small>${avg ? `Medido em ${st.economy.segments.length + st.economyElectric.segments.length} trecho(s) entre tanques cheios` : "Precisa de dois abastecimentos com tanque cheio"}</small>
      <div class="acts">
        <button class="btn btn-on-dark-primary" id="new-fuel" type="button">${raw(icon("plus", { size: 18 }))} Abastecer</button>
        <a class="btn btn-on-dark" href="#relatorios">${raw(icon("chart-column", { size: 18 }))} Relatórios</a>
      </div>
    </section>
    ${records.length ? html`
      <section class="cards two">
        <div class="card stat"><h2>${raw(icon("fuel", { size: 16 }))} Preço médio</h2>
          <p class="big">${st.avgPrice ? formatBRL(st.avgPrice) : "—"}</p><small>por litro, pelo volume</small></div>
        <div class="card stat"><h2>${raw(icon("wallet", { size: 16 }))} Custo por km</h2>
          <p class="big">${st.fuelCostPerKm ? formatBRL(st.fuelCostPerKm) : "—"}</p><small>${st.fuelCostPerKm ? "só combustível" : "após consumo medido"}</small></div>
      </section>
      <h3 class="section-title">Histórico (${records.length})</h3>
      <ul class="record-list">${records.map((r) => html`
        <li><button type="button" class="record" data-fuel="${r.id}">
          <span class="record-date">${formatDate(r.date)}</span>
          <span class="record-main"><strong>${formatNumber(r.liters, isElectric(r.fuelType) ? 1 : 2)} ${isElectric(r.fuelType) ? "kWh" : "L"} · ${r.fuelType}</strong>
            <small>${formatKm(r.odometer)} · ${r.fullTank ? "Tanque cheio" : "Parcial"}${r.station ? ` · ${r.station}` : ""}</small></span>
          <span class="record-cost">${formatBRL(r.total)}</span>
        </button></li>`)}</ul>
      <details class="explain"><summary>Como o consumo é calculado</summary>
        <p>O app só mede o consumo entre dois abastecimentos com tanque cheio: divide os km rodados entre eles pelos litros colocados no segundo e nos parciais do meio. Abastecimentos parciais contam nos gastos, mas sozinhos não dão uma média confiável.</p>
        <p>Se você usa gasolina e etanol no mesmo carro, a média mistura os dois.</p>
      </details>` : emptyState({ iconName: "fuel", title: "Nenhum abastecimento", text: "Registre cada abastecimento. Encha o tanque sempre que puder para o consumo ser calculado com precisão.", actionLabel: "Registrar abastecimento", actionId: "first-fuel" })}`);
  const open = async (id) => {
    if (await openFuelForm(vid, id)) renderFuel(outlet2);
  };
  outlet2.querySelector("#new-fuel").addEventListener("click", () => open());
  outlet2.querySelector("#first-fuel")?.addEventListener("click", () => open());
  outlet2.querySelectorAll("[data-fuel]").forEach((b) => b.addEventListener("click", () => open(b.dataset.fuel)));
}
async function openFuelForm(vid, id = null) {
  const vehicle = await getVehicle(vid);
  const last = (await listFuel(vid))[0];
  const defaultType = vehicle?.fuelType && FUEL_RECORD_TYPES.includes(vehicle.fuelType) ? vehicle.fuelType : last?.fuelType || (vehicle?.fuelType === "Diesel" ? "Diesel" : "Gasolina");
  const rec = id ? await getFuel(id) : { date: todayISO(), fuelType: defaultType, fullTank: true, odometer: "" };
  const current2 = await getCurrent(vid);
  const fields = String(html`
    <div class="grid-2">
      ${formField({ id: "date", label: "Data", type: "date", value: rec.date, required: true, attrs: { max: todayISO() } })}
      ${formField({ id: "fuelType", label: "Combustível", value: rec.fuelType, options: FUEL_RECORD_TYPES.map((t) => ({ value: t, label: t })) })}
    </div>
    ${formField({ id: "odometer", label: "Quilometragem no painel", type: "number", value: rec.odometer, required: true, help: current2 !== null && !id ? `Última registrada: ${formatKm(current2)}` : "", attrs: { inputmode: "numeric", min: 0, step: 1 } })}
    <div class="grid-3">
      ${formField({ id: "liters", label: "Litros", type: "number", value: rec.liters, required: true, attrs: { inputmode: "decimal", min: 0, step: "0.001" } })}
      ${formField({ id: "pricePerLiter", label: "Preço/L (R$)", type: "number", value: rec.pricePerLiter, attrs: { inputmode: "decimal", min: 0, step: "0.001" } })}
      ${formField({ id: "total", label: "Total (R$)", type: "number", value: rec.total, attrs: { inputmode: "decimal", min: 0, step: "0.01" } })}
    </div>
    <p class="muted small">Preencha dois dos três valores; o terceiro é calculado.</p>
    <label class="check"><input type="checkbox" name="fullTank" id="fullTank" ${rec.fullTank ? "checked" : ""}><span><strong>Completei o tanque</strong><small>Necessário para calcular o consumo.</small></span></label>
    <details class="explain" ${id ? "open" : ""}><summary>Mais (opcional)</summary>
      ${formField({ id: "station", label: "Posto", value: rec.station, attrs: { maxlength: 60 } })}
      ${formField({ id: "notes", label: "Observações", type: "textarea", value: rec.notes })}
    </details>
    ${id ? html`<button type="button" class="btn btn-danger-outline" id="delete-fuel">${raw(icon("trash-2", { size: 18 }))} Excluir abastecimento</button>` : ""}`);
  let deleted = false;
  const result = await formModal({
    title: id ? "Editar abastecimento" : "Registrar abastecimento",
    fields,
    onReady: (form) => {
      const $ = (s) => form.querySelector(s);
      const syncUnit = () => {
        const e = isElectric($("#fuelType").value);
        $("label[for=liters]").textContent = e ? "kWh *" : "Litros *";
        $("label[for=pricePerLiter]").textContent = e ? "Preço/kWh (R$)" : "Preço/L (R$)";
      };
      $("#fuelType").addEventListener("change", syncUnit);
      syncUnit();
      let autoTotal = !rec.total;
      $("#total").addEventListener("input", () => {
        autoTotal = !$("#total").value;
      });
      const calc = () => {
        const L = Number($("#liters").value), P = Number($("#pricePerLiter").value);
        if (autoTotal && L > 0 && P > 0) $("#total").value = (L * P).toFixed(2);
      };
      $("#liters").addEventListener("input", calc);
      $("#pricePerLiter").addEventListener("input", calc);
      if (!id) $("#odometer").focus();
      $("#delete-fuel")?.addEventListener("click", async () => {
        if (!await confirmDialog({ title: "Excluir abastecimento?", message: "O consumo e os gastos serão recalculados.", confirmLabel: "Excluir", danger: true })) return;
        const h = await undoable(() => deleteFuel(id));
        deleted = true;
        undoToast("Abastecimento excluído", h);
        form.closest("dialog").close();
      });
    },
    onSubmit: async (form, fd) => {
      const input = Object.fromEntries(fd);
      input.fullTank = form.querySelector("#fullTank").checked;
      const data = normalizeFuel(input);
      const errors = await validateFuel(vid, data, id);
      if (Object.keys(errors).length) return { errors, message: "Confira os campos destacados." };
      await saveFuel(vid, input, id);
      toast(id ? "Abastecimento atualizado" : "Abastecimento registrado", { type: "success" });
      return true;
    }
  });
  return result || deleted;
}
function noVehicle(outlet2, title) {
  outlet2.innerHTML = String(html`<header class="page-head"><h1>${title}</h1></header>
    ${emptyState({ iconName: "car", title: "Cadastre um veículo primeiro", text: "Cada registro fica ligado a um veículo, para os dados nunca se misturarem.", actionLabel: "Ir para a garagem", actionId: "go-garage" })}`);
  outlet2.querySelector("#go-garage").addEventListener("click", () => {
    location.hash = "garagem";
  });
}
var init_fuel = __esm({
  "../../../tmp/meuauto-ixEGPR/js/modules/fuel.js"() {
    init_utils();
    init_icons();
    init_state();
    init_emptyState();
    init_formField();
    init_modal();
    init_undoService();
    init_undoToast();
    init_toast();
    init_catalogs();
    init_fuelService();
    init_odometerService();
    init_vehicleService();
  }
});

// ../../../tmp/meuauto-ixEGPR/js/modules/diary.js
var diary_exports = {};
__export(diary_exports, {
  openOccurrenceForm: () => openOccurrenceForm,
  renderDiary: () => renderDiary
});
async function renderDiary(outlet2) {
  const vid = getState().activeVehicleId;
  const vehicle = vid ? await getVehicle(vid) : null;
  if (!vehicle) return noVehicle(outlet2, "Diário");
  outlet2.innerHTML = String(html`
    <header class="page-head row-head">
      <div><h1>Diário</h1><p class="muted">${displayName(vehicle)}</p></div>
      <button class="btn btn-primary" id="new-occ" type="button">${raw(icon("plus", { size: 18 }))} Ocorrência</button>
    </header>
    <div class="segmented tabs">${[["ocorrencias", "Ocorrências"], ["linha", "Linha do tempo"]].map(([k, l]) => html`<button type="button" data-view="${k}" class="${view === k ? "on" : ""}" aria-pressed="${view === k}">${l}</button>`)}</div>
    <div id="diary-body"></div>`);
  outlet2.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => {
    view = b.dataset.view;
    renderDiary(outlet2);
  }));
  outlet2.querySelector("#new-occ").addEventListener("click", async () => {
    if (await openOccurrenceForm(vid)) renderDiary(outlet2);
  });
  const body = outlet2.querySelector("#diary-body");
  if (view === "ocorrencias") await renderOccurrences(body, vid, outlet2);
  else await renderTimeline(body, vid, outlet2);
}
async function renderOccurrences(body, vid, outlet2) {
  const list = await listOccurrences(vid);
  const clips = await countByParent("occurrences", list.map((o) => o.id));
  const maint = Object.fromEntries((await db.maintenance.where("vehicleId").equals(vid).toArray()).map((m) => [m.id, m]));
  body.innerHTML = String(html`
    ${list.length ? html`<ul class="record-list">${list.map((o) => html`
      <li><button type="button" class="record occ occ-${o.status === "Resolvida" ? "done" : "open"}" data-occ="${o.id}">
        <span class="record-date">${formatDate(o.date)}</span>
        <span class="record-main"><strong>${o.title}</strong>
          <small>${[o.type, Number.isFinite(o.odometer) ? formatKm(o.odometer) : null].filter(Boolean).join(" · ")}</small>
          ${o.linkedMaintenanceId && maint[o.linkedMaintenanceId] ? html`<small>${raw(icon("wrench", { size: 13 }))} Resolvida em: ${maint[o.linkedMaintenanceId].name}</small>` : ""}</span>
        <span class="doc-side"><span class="occ-status">${o.status}</span>${clips[o.id] ? raw(`<span class="clip">${icon("paperclip", { size: 14 })}${clips[o.id]}</span>`) : ""}</span>
      </button></li>`)}</ul>` : emptyState({ iconName: "notebook-pen", title: "Nenhuma ocorrência", text: "Anote ruídos, vibrações, buracos, luzes no painel e outros acontecimentos. Ajuda a explicar ao mecânico quando um problema começou.", actionLabel: "Registrar ocorrência", actionId: "first-occ" })}`);
  body.querySelector("#first-occ")?.addEventListener("click", async () => {
    if (await openOccurrenceForm(vid)) renderDiary(outlet2);
  });
  body.querySelectorAll("[data-occ]").forEach((b) => b.addEventListener("click", async () => {
    if (await openOccurrenceForm(vid, b.dataset.occ)) renderDiary(outlet2);
  }));
}
async function renderTimeline(body, vid, outlet2) {
  var _a2;
  const [occ, maint, trips, fuel, docs] = await Promise.all([
    db.occurrences.where("vehicleId").equals(vid).toArray(),
    db.maintenance.where("vehicleId").equals(vid).toArray(),
    db.trips.where("vehicleId").equals(vid).toArray(),
    db.fuelRecords.where("vehicleId").equals(vid).toArray(),
    db.documents.where("vehicleId").equals(vid).toArray()
  ]);
  const events = [
    ...occ.map((o) => ({ kind: "occurrence", date: o.date, icon: "notebook-pen", title: o.title, sub: [o.type, o.status].join(" · ") })),
    ...maint.map((m) => ({ kind: "maintenance", date: m.date, icon: "wrench", title: m.name, sub: [m.type, Number.isFinite(m.odometer) ? formatKm(m.odometer) : null, Number.isFinite(m.cost) ? formatBRL(m.cost) : null].filter(Boolean).join(" · ") })),
    ...trips.map((t) => ({ kind: "trip", date: t.startDate, icon: "route", title: `Viagem: ${t.destination}`, sub: tripDistance(t) ? formatKm(tripDistance(t)) : "" })),
    ...fuel.map((f) => ({ kind: "fuel", date: f.date, icon: "fuel", title: "Abastecimento", sub: `${formatBRL(f.total)} · ${formatKm(f.odometer)}` })),
    ...docs.filter((d) => d.issueDate).map((d) => ({ kind: "document", date: d.issueDate, icon: "file-text", title: documentLabel(d), sub: d.expirationDate ? `Vence em ${formatDate(d.expirationDate)}` : "" }))
  ].filter((e) => e.date && (filter === "tudo" || e.kind === filter)).sort((a, b) => b.date.localeCompare(a.date));
  const byYear2 = {};
  for (const e of events) (byYear2[_a2 = e.date.slice(0, 4)] || (byYear2[_a2] = [])).push(e);
  body.innerHTML = String(html`
    <div class="chips">${FILTERS.map(([k, l]) => html`<button type="button" class="chip ${filter === k ? "on" : ""}" data-filter="${k}" aria-pressed="${filter === k}">${l}</button>`)}</div>
    ${events.length ? Object.entries(byYear2).sort((a, b) => b[0].localeCompare(a[0])).map(([y, list]) => html`
      <h2 class="section-title">${y}</h2>
      <ol class="timeline big">${list.map((e) => html`<li class="tl-${e.kind}"><span class="tl-ico">${raw(icon(e.icon, { size: 16 }))}</span><strong>${e.title}</strong><small>${formatDate(e.date)}${e.sub ? ` · ${e.sub}` : ""}</small></li>`)}</ol>`) : html`<p class="muted">Nada para mostrar com este filtro.</p>`}`);
  body.querySelectorAll("[data-filter]").forEach((b) => b.addEventListener("click", () => {
    filter = b.dataset.filter;
    renderDiary(outlet2);
  }));
}
async function openOccurrenceForm(vid, id = null) {
  const o = id ? await getOccurrence(id) : { date: todayISO(), type: "Observação geral", status: "Aberta", odometer: await getCurrent(vid) };
  const maint = (await db.maintenance.where("vehicleId").equals(vid).toArray()).filter((m) => !o.date || m.date >= o.date || m.id === o.linkedMaintenanceId).sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const fields = String(html`
    ${formField({ id: "title", label: "Título", value: o.title, required: true, attrs: { maxlength: 80, placeholder: "Ex.: Barulho na roda dianteira" } })}
    <div class="grid-2">
      ${formField({ id: "type", label: "Tipo", value: o.type, options: OCCURRENCE_TYPES.map((t) => ({ value: t, label: t })) })}
      ${formField({ id: "status", label: "Situação", value: o.status, options: OCCURRENCE_STATUS.map((t) => ({ value: t, label: t })) })}
    </div>
    <div class="grid-2">
      ${formField({ id: "date", label: "Data", type: "date", value: o.date, required: true, attrs: { max: todayISO() } })}
      ${formField({ id: "odometer", label: "Quilometragem", type: "number", value: o.odometer, attrs: { inputmode: "numeric", min: 0, step: 1 } })}
    </div>
    ${formField({ id: "description", label: "O que aconteceu", type: "textarea", value: o.description })}
    ${formField({ id: "symptoms", label: "Sintomas", type: "textarea", value: o.symptoms, help: "Quando acontece? Em que velocidade? Com o motor frio ou quente?" })}
    ${maint.length ? formField({ id: "linkedMaintenanceId", label: "Resolvida por qual manutenção?", value: o.linkedMaintenanceId || "", options: [{ value: "", label: "Nenhuma ainda" }, ...maint.map((m) => ({ value: m.id, label: `${formatDate(m.date)} · ${m.name}` }))] }) : ""}
    <div id="att-box"></div>
    ${id ? html`<button type="button" class="btn btn-danger-outline" id="delete-occ">${raw(icon("trash-2", { size: 18 }))} Excluir ocorrência</button>` : ""}`);
  let deleted = false, editor;
  const result = await formModal({
    title: id ? "Editar ocorrência" : "Nova ocorrência",
    fields,
    onReady: async (form) => {
      editor = await attachmentsEditor(form.querySelector("#att-box"), { parentTable: "occurrences", parentId: id, label: "Fotos", hint: "Fotos do problema, do painel ou do local." });
      if (!id) form.querySelector("#title").focus();
      form.querySelector("#delete-occ")?.addEventListener("click", async () => {
        if (!await confirmDialog({ title: "Excluir ocorrência?", message: "A ocorrência e as fotos dela serão apagadas.", confirmLabel: "Excluir", danger: true })) return;
        const h = await undoable(() => deleteOccurrence(id));
        deleted = true;
        undoToast("Ocorrência excluída", h);
        form.closest("dialog").close();
      });
    },
    onSubmit: async (form, fd) => {
      const input = Object.fromEntries(fd);
      const errors = validateOccurrence(normalizeOccurrence(input));
      if (Object.keys(errors).length) return { errors, message: "Confira os campos destacados." };
      const newId = await saveOccurrence(vid, input, id);
      await editor.commit(newId, vid);
      toast(id ? "Ocorrência atualizada" : "Ocorrência registrada", { type: "success" });
      return true;
    }
  });
  editor?.release();
  return result || deleted;
}
var view, filter, FILTERS;
var init_diary = __esm({
  "../../../tmp/meuauto-ixEGPR/js/modules/diary.js"() {
    init_database();
    init_utils();
    init_icons();
    init_state();
    init_emptyState();
    init_formField();
    init_modal();
    init_undoService();
    init_undoToast();
    init_toast();
    init_attachments();
    init_catalogs();
    init_occurrenceService();
    init_attachmentService();
    init_odometerService();
    init_vehicleService();
    init_tripService();
    init_documentService();
    init_fuel();
    view = "ocorrencias";
    filter = "tudo";
    FILTERS = [["tudo", "Tudo"], ["occurrence", "Ocorrências"], ["maintenance", "Manutenções"], ["trip", "Viagens"], ["fuel", "Abastecimentos"], ["document", "Documentos"]];
  }
});

// ../../../tmp/meuauto-ixEGPR/js/modules/documents.js
var documents_exports = {};
__export(documents_exports, {
  openDocumentForm: () => openDocumentForm,
  renderDocuments: () => renderDocuments
});
async function renderDocuments(outlet2) {
  const vid = getState().activeVehicleId;
  const vehicle = vid ? await getVehicle(vid) : null;
  const [vdocs, pdocs] = await Promise.all([vehicle ? listVehicleDocuments(vid) : [], listPersonalDocuments()]);
  const clips = await countByParent("documents", [...vdocs, ...pdocs].map((d) => d.id));
  const today = todayISO();
  const item = (d) => {
    const st = dueStatus({ dueDate: d.expirationDate, warnDays: d.leadDays ?? 30 }, null, today);
    return html`<li><button type="button" class="record doc doc-${st.status}" data-doc="${d.id}">
      <span class="record-main"><strong>${documentLabel(d)}</strong>
        <small>${[d.expirationDate ? st.daysLeft < 0 ? `Venceu em ${formatDate(d.expirationDate)}` : `Vence em ${formatDate(d.expirationDate)}` : "Sem vencimento", d.status, Number.isFinite(d.amount) ? formatBRL(d.amount) : null].filter(Boolean).join(" · ")}</small></span>
      <span class="doc-side">${d.expirationDate ? statusBadge(st.status) : ""}${clips[d.id] ? raw(`<span class="clip">${icon("paperclip", { size: 14 })}${clips[d.id]}</span>`) : ""}</span>
    </button></li>`;
  };
  outlet2.innerHTML = String(html`
    <header class="page-head row-head">
      <div><h1>Documentos</h1>${vehicle ? html`<p class="muted">${displayName(vehicle)}</p>` : ""}</div>
      <button class="btn btn-primary" id="new-doc" type="button">${raw(icon("plus", { size: 18 }))} Documento</button>
    </header>
    ${vehicle ? html`<h2 class="section-title">Do veículo</h2>
      ${vdocs.length ? html`<ul class="record-list">${vdocs.map(item)}</ul>` : html`<p class="muted">Nenhum documento deste veículo. Cadastre IPVA, licenciamento e seguro para ser avisado antes do vencimento.</p>`}` : ""}
    <h2 class="section-title">Pessoais</h2>
    ${pdocs.length ? html`<ul class="record-list">${pdocs.map(item)}</ul>` : html`<p class="muted">A CNH fica aqui, ligada a você e não a um veículo.</p>`}
    <details class="explain"><summary>Sobre a situação dos documentos</summary>
      <p>O MeuAuto não consulta Detran, Senatran nem seguradoras. A situação mostrada é a que você informou, e os avisos se baseiam na data de vencimento que você cadastrou.</p>
    </details>`);
  const open = async (id) => {
    if (await openDocumentForm(vid, id)) renderDocuments(outlet2);
  };
  outlet2.querySelector("#new-doc").addEventListener("click", () => open());
  outlet2.querySelectorAll("[data-doc]").forEach((b) => b.addEventListener("click", () => open(b.dataset.doc)));
}
async function openDocumentForm(vid, id = null) {
  const d = id ? await getDocument(id) : { type: vid ? "IPVA" : "CNH", status: "Pendente", leadDays: 30 };
  const types = vid ? DOCUMENT_TYPES : ["CNH"];
  const fields = String(html`
    ${formField({ id: "type", label: "Tipo", value: d.type, options: types.map((t) => ({ value: t, label: t === "CNH" ? "CNH (pessoal)" : t })) })}
    ${formField({ id: "title", label: "Nome ou detalhe", value: d.title, help: 'Ex.: "Seguradora X", "Multa por velocidade", "2026".', attrs: { maxlength: 60 } })}
    <div class="grid-2">
      ${formField({ id: "issueDate", label: "Emissão", type: "date", value: d.issueDate })}
      ${formField({ id: "expirationDate", label: "Vencimento", type: "date", value: d.expirationDate })}
    </div>
    <div class="grid-2">
      ${formField({ id: "amount", label: "Valor (R$)", type: "number", value: d.amount, attrs: { inputmode: "decimal", min: 0, step: "0.01" } })}
      ${formField({ id: "status", label: "Situação", value: d.status, options: DOCUMENT_STATUS.map((s) => ({ value: s, label: s })) })}
    </div>
    ${formField({ id: "leadDays", label: "Avisar quantos dias antes", type: "number", value: d.leadDays ?? 30, attrs: { inputmode: "numeric", min: 0, max: 365 } })}
    ${formField({ id: "notes", label: "Observações", type: "textarea", value: d.notes })}
    <div id="att-box"></div>
    <p class="muted small">O valor do documento não entra nos gastos automaticamente. Para contar, registre o pagamento em Gastos.</p>
    ${id ? html`<button type="button" class="btn btn-danger-outline" id="delete-doc">${raw(icon("trash-2", { size: 18 }))} Excluir documento</button>` : ""}`);
  let deleted = false, editor;
  const result = await formModal({
    title: id ? "Editar documento" : "Novo documento",
    fields,
    onReady: async (form) => {
      editor = await attachmentsEditor(form.querySelector("#att-box"), { parentTable: "documents", parentId: id, label: "Anexo (PDF ou foto)", hint: "Guarde a foto ou o PDF do documento." });
      form.querySelector("#delete-doc")?.addEventListener("click", async () => {
        if (!await confirmDialog({ title: "Excluir documento?", message: "O documento, seus anexos e alertas serão apagados.", confirmLabel: "Excluir", danger: true })) return;
        const h = await undoable(() => deleteDocument(id));
        deleted = true;
        undoToast("Documento excluído", h);
        form.closest("dialog").close();
      });
    },
    onSubmit: async (form, fd) => {
      const input = Object.fromEntries(fd);
      const errors = validateDocument(normalizeDocument(input));
      if (Object.keys(errors).length) return { errors, message: "Confira os campos destacados." };
      const newId = await saveDocument(vid, input, id);
      await editor.commit(newId, isPersonal(input.type) ? null : vid);
      toast(id ? "Documento atualizado" : "Documento salvo", { type: "success" });
      return true;
    }
  });
  editor?.release();
  return result || deleted;
}
var init_documents = __esm({
  "../../../tmp/meuauto-ixEGPR/js/modules/documents.js"() {
    init_utils();
    init_icons();
    init_state();
    init_emptyState();
    init_statusBadge();
    init_formField();
    init_modal();
    init_undoService();
    init_undoToast();
    init_toast();
    init_attachments();
    init_catalogs();
    init_documentService();
    init_attachmentService();
    init_vehicleService();
    init_calculations();
  }
});

// ../../../tmp/meuauto-ixEGPR/js/services/expenseService.js
async function listExpenses(vehicleId) {
  const rows = await db.expenses.where("vehicleId").equals(vehicleId).toArray();
  return rows.sort((a, b) => String(b.date).localeCompare(String(a.date)));
}
function normalizeExpense(input) {
  const [linkedTable, linkedId] = String(input.link || "").split(":");
  return {
    description: str6(input.description),
    category: str6(input.category) || "Outros",
    date: str6(input.date),
    amount: num7(input.amount),
    paymentMethod: str6(input.paymentMethod),
    notes: str6(input.notes),
    linkedTable: linkedId ? linkedTable : null,
    linkedId: linkedId || null,
    tripId: str6(input.tripId)
  };
}
function validateExpense(x) {
  const e = {
    description: required(x.description, "Descrição"),
    date: required(x.date, "Data") || validDate(x.date, "Data"),
    amount: required(x.amount, "Valor") || positiveNumber(x.amount, "Valor", { max: 1e7 })
  };
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v));
}
async function saveExpense(vehicleId, input, id = null) {
  const data = normalizeExpense(input);
  const now = (/* @__PURE__ */ new Date()).toISOString();
  if (id) await db.expenses.update(id, { ...data, updatedAt: now });
  else {
    id = uuid();
    await db.expenses.add({ ...data, id, vehicleId, createdAt: now, updatedAt: now });
  }
  return id;
}
async function deleteExpense(id) {
  await db.transaction("rw", db.expenses, db.attachments, async () => {
    await deleteAttachmentsOf("expenses", id);
    await db.expenses.delete(id);
  });
}
async function linkOptions(vehicleId) {
  const [m, f] = await Promise.all([
    db.maintenance.where("vehicleId").equals(vehicleId).toArray(),
    db.fuelRecords.where("vehicleId").equals(vehicleId).toArray()
  ]);
  const fmt = (d) => d ? d.split("-").reverse().join("/") : "";
  return [
    ...m.map((r) => ({ value: `maintenance:${r.id}`, label: `Manutenção · ${r.name} · ${fmt(r.date)}`, date: r.date })),
    ...f.map((r) => ({ value: `fuelRecords:${r.id}`, label: `Abastecimento · ${fmt(r.date)} · ${r.liters ?? ""} L`, date: r.date }))
  ].sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 40);
}
var num7, str6, getExpense;
var init_expenseService = __esm({
  "../../../tmp/meuauto-ixEGPR/js/services/expenseService.js"() {
    init_database();
    init_utils();
    init_validation();
    init_attachmentService();
    num7 = (v) => v === "" || v === null || v === void 0 ? null : Number(String(v).replace(",", "."));
    str6 = (v) => typeof v === "string" ? v.trim() || null : v ?? null;
    getExpense = (id) => db.expenses.get(id);
  }
});

// ../../../tmp/meuauto-ixEGPR/js/periods.js
function periodRange(key, today = todayISO()) {
  const monthStart = today.slice(0, 7) + "-01";
  switch (key) {
    case "mes":
      return { from: monthStart, to: today };
    case "3m":
      return { from: addMonths(monthStart, -2), to: today };
    case "12m":
      return { from: addMonths(monthStart, -11), to: today };
    case "ano":
      return { from: today.slice(0, 4) + "-01-01", to: today };
    default:
      return { from: null, to: today };
  }
}
var PERIODS;
var init_periods = __esm({
  "../../../tmp/meuauto-ixEGPR/js/periods.js"() {
    init_utils();
    PERIODS = [
      ["mes", "Este mês"],
      ["3m", "3 meses"],
      ["12m", "12 meses"],
      ["ano", "Este ano"],
      ["tudo", "Tudo"]
    ];
  }
});

// ../../../tmp/meuauto-ixEGPR/js/modules/expenses.js
var expenses_exports = {};
__export(expenses_exports, {
  openExpenseForm: () => openExpenseForm,
  renderExpenses: () => renderExpenses
});
async function renderExpenses(outlet2) {
  const vid = getState().activeVehicleId;
  const vehicle = vid ? await getVehicle(vid) : null;
  if (!vehicle) return noVehicle(outlet2, "Gastos");
  const [fuel, maintenance, expenses] = await Promise.all([
    db.fuelRecords.where("vehicleId").equals(vid).toArray(),
    db.maintenance.where("vehicleId").equals(vid).toArray(),
    listExpenses(vid)
  ]);
  const { from, to } = periodRange(period);
  const costs = filterPeriod(unifiedCosts({ fuel, maintenance, expenses }), from, to);
  const linked = filterPeriod(expenses.filter((e) => e.linkedTable).map((e) => ({ ...e, source: "expenses", linked: true })), from, to);
  const cats = byCategory(costs);
  const total = Object.values(cats).reduce((s, v) => s + v, 0);
  const max = Math.max(1, ...Object.values(cats));
  const shown = [...costs, ...linked].filter((i) => !category || i.category === category).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const labelOf = (i) => i.source === "fuelRecords" ? "Abastecimento" : i.source === "maintenance" ? maintenance.find((m) => m.id === i.id)?.name || "Manutenção" : expenses.find((e) => e.id === i.id)?.description || i.description || "Despesa";
  outlet2.innerHTML = String(html`
    <header class="page-head"><h1>Gastos</h1><p class="muted">${displayName(vehicle)}</p></header>
    <div class="segmented tabs scroll-tabs">${PERIODS.map(([k, l]) => html`<button type="button" data-period="${k}" class="${period === k ? "on" : ""}" aria-pressed="${period === k}">${l}</button>`)}</div>
    <section class="hero-card">
      <small>Total no período</small>
      <h2>${formatBRL(total)}</h2>
      <small>${shown.length} ${shown.length === 1 ? "lançamento" : "lançamentos"}${category ? ` em ${category}` : ""}</small>
      <div class="acts">
        <button class="btn btn-on-dark-primary" id="new-expense" type="button">${raw(icon("plus", { size: 18 }))} Nova despesa</button>
        <a class="btn btn-on-dark" href="#relatorios">${raw(icon("chart-column", { size: 18 }))} Relatórios</a>
      </div>
    </section>
    <section class="card">
      <b class="item-title">Por categoria</b>
      ${total ? html`<ul class="bars">${Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([c, v]) => html`
        <li><button type="button" class="bar-row ${category === c ? "on" : ""}" data-cat="${c}">
          <span class="bar-label">${c}</span><span class="bar-track"><span style="width:${(v / max * 100).toFixed(1)}%"></span></span><span class="bar-value">${formatBRL(v)}</span>
        </button></li>`)}</ul>
        ${category ? html`<button class="link-btn" type="button" data-cat="">Mostrar todas as categorias</button>` : html`<p class="muted small">Toque numa categoria para filtrar a lista.</p>`}` : html`<p class="muted">Nenhum gasto neste período.</p>`}
    </section>
    ${shown.length ? html`<h3 class="section-title">Lançamentos</h3><ul class="record-list">${shown.map((i) => html`
      <li><button type="button" class="record ${i.linked ? "is-linked" : ""}" data-src="${i.source}" data-id="${i.id}">
        <span class="record-date">${formatDate(i.date)}</span>
        <span class="record-main"><strong>${labelOf(i)}</strong><small>${i.category}${i.linked ? " · vinculada a outro registro, não somada" : ""}</small></span>
        <span class="record-cost">${formatBRL(i.amount)}</span>
      </button></li>`)}</ul>` : emptyState({ iconName: "wallet", title: "Nada por aqui", text: "Despesas como seguro, IPVA, pedágio e lavagem aparecem aqui, junto com abastecimentos e manutenções." })}
    <details class="explain"><summary>Como os gastos são somados</summary>
      <p>Abastecimentos entram como Combustível e serviços de manutenção como Manutenção, direto dos seus registros. Uma despesa vinculada a um desses registros (por exemplo, a nota da oficina) aparece na lista, mas não é somada de novo.</p>
    </details>`);
  outlet2.querySelectorAll("[data-period]").forEach((b) => b.addEventListener("click", () => {
    period = b.dataset.period;
    renderExpenses(outlet2);
  }));
  outlet2.querySelectorAll("[data-cat]").forEach((b) => b.addEventListener("click", () => {
    category = category === b.dataset.cat ? "" : b.dataset.cat;
    renderExpenses(outlet2);
  }));
  outlet2.querySelector("#new-expense").addEventListener("click", async () => {
    if (await openExpenseForm(vid)) renderExpenses(outlet2);
  });
  outlet2.querySelectorAll("[data-src]").forEach((b) => b.addEventListener("click", async () => {
    const { src, id } = b.dataset;
    let changed;
    if (src === "expenses") changed = await openExpenseForm(vid, id);
    else if (src === "fuelRecords") changed = await openFuelForm(vid, id);
    else {
      const { openRecordForm: openRecordForm2 } = await Promise.resolve().then(() => (init_maintenance(), maintenance_exports));
      changed = await openRecordForm2(vid, id);
    }
    if (changed) renderExpenses(outlet2);
  }));
}
async function openExpenseForm(vid, id = null) {
  const x = id ? await getExpense(id) : { date: todayISO(), category: "Outros" };
  const links = await linkOptions(vid);
  const trips = await listTrips(vid);
  const current2 = x.linkedId ? `${x.linkedTable}:${x.linkedId}` : "";
  const fields = String(html`
    ${formField({ id: "description", label: "Descrição", value: x.description, required: true, attrs: { maxlength: 80, placeholder: "Ex.: Seguro anual" } })}
    <div class="grid-2">
      ${formField({ id: "category", label: "Categoria", value: x.category, options: EXPENSE_CATEGORIES.map((c) => ({ value: c, label: c })) })}
      ${formField({ id: "amount", label: "Valor (R$)", type: "number", value: x.amount, required: true, attrs: { inputmode: "decimal", min: 0, step: "0.01" } })}
    </div>
    <div class="grid-2">
      ${formField({ id: "date", label: "Data", type: "date", value: x.date, required: true })}
      ${formField({ id: "paymentMethod", label: "Pagamento", value: x.paymentMethod || "", options: [{ value: "", label: "Não informar" }, ...PAYMENT_METHODS.map((p) => ({ value: p, label: p }))] })}
    </div>
    <details class="explain" ${id ? "open" : ""}><summary>Mais (opcional)</summary>
      ${links.length ? formField({ id: "link", label: "Vincular a um registro", value: current2, help: "Use para guardar, por exemplo, a nota de uma manutenção já registrada. O valor não é somado duas vezes.", options: [{ value: "", label: "Não vincular" }, ...links] }) : ""}
      ${trips.length ? formField({ id: "tripId", label: "Faz parte de uma viagem?", value: x.tripId || "", options: [{ value: "", label: "Não" }, ...trips.map((t) => ({ value: t.id, label: `${t.destination} · ${formatDate(t.startDate)}` }))] }) : ""}
      ${formField({ id: "notes", label: "Observações", type: "textarea", value: x.notes })}
    </details>
    <div id="att-box"></div>
    ${id ? html`<button type="button" class="btn btn-danger-outline" id="delete-expense">${raw(icon("trash-2", { size: 18 }))} Excluir despesa</button>` : ""}`);
  let deleted = false, editor;
  const result = await formModal({
    title: id ? "Editar despesa" : "Nova despesa",
    fields,
    onReady: async (form) => {
      editor = await attachmentsEditor(form.querySelector("#att-box"), { parentTable: "expenses", parentId: id, label: "Comprovantes", hint: "Nota fiscal, recibo ou boleto pago." });
      if (!id) form.querySelector("#description").focus();
      form.querySelector("#delete-expense")?.addEventListener("click", async () => {
        if (!await confirmDialog({ title: "Excluir despesa?", message: "Ela sai dos gastos e relatórios.", confirmLabel: "Excluir", danger: true })) return;
        const h = await undoable(() => deleteExpense(id));
        deleted = true;
        undoToast("Despesa excluída", h);
        form.closest("dialog").close();
      });
    },
    onSubmit: async (form, fd) => {
      const input = Object.fromEntries(fd);
      const errors = validateExpense(normalizeExpense(input));
      if (Object.keys(errors).length) return { errors, message: "Confira os campos destacados." };
      const newId = await saveExpense(vid, input, id);
      await editor.commit(newId, vid);
      toast(id ? "Despesa atualizada" : "Despesa registrada", { type: "success" });
      return true;
    }
  });
  editor?.release();
  return result || deleted;
}
var period, category;
var init_expenses = __esm({
  "../../../tmp/meuauto-ixEGPR/js/modules/expenses.js"() {
    init_database();
    init_utils();
    init_icons();
    init_state();
    init_emptyState();
    init_formField();
    init_modal();
    init_undoService();
    init_undoToast();
    init_toast();
    init_catalogs();
    init_expenseService();
    init_vehicleService();
    init_calculations();
    init_periods();
    init_fuel();
    init_attachments();
    init_tripService();
    period = "mes";
    category = "";
  }
});

// ../../../tmp/meuauto-ixEGPR/js/app.js
init_database();
init_state();

// ../../../tmp/meuauto-ixEGPR/js/router.js
var routes = /* @__PURE__ */ new Map();
var outlet;
var onChange;
var current = null;
function defineRoute(name, render2) {
  routes.set(name, render2);
}
function startRouter({ container, fallback, afterRender }) {
  outlet = container;
  onChange = afterRender;
  const go = () => navigate(location.hash.replace(/^#\/?/, "") || fallback, fallback);
  addEventListener("hashchange", go);
  go();
}
async function rerender() {
  if (current) await navigate(current);
}
async function navigate(name, fallback) {
  const render2 = routes.get(name) || routes.get(fallback);
  current = routes.has(name) ? name : fallback;
  outlet.setAttribute("aria-busy", "true");
  try {
    await render2(outlet);
  } catch (err) {
    console.error(err);
    outlet.innerHTML = '<section class="empty"><h2>Algo deu errado</h2><p>Esta tela não pôde ser aberta. Tente de novo; seus dados não foram alterados.</p></section>';
  } finally {
    outlet.removeAttribute("aria-busy");
    onChange?.(current);
    outlet.focus({ preventScroll: true });
    scrollTo(0, 0);
  }
}

// ../../../tmp/meuauto-ixEGPR/js/components/navigation.js
init_icons();
init_utils();
var PRIMARY = [
  { route: "inicio", label: "Início", icon: "house" },
  { route: "manutencao", label: "Manutenção", icon: "wrench" },
  { route: "abastecer", label: "Abastecer", icon: "fuel" },
  { route: "gastos", label: "Gastos", icon: "wallet" },
  { route: "mais", label: "Mais", icon: "ellipsis" }
];
var SECONDARY = [
  { route: "garagem", label: "Garagem", icon: "car", desc: "Seus veículos, cadastro e arquivo" },
  { route: "documentos", label: "Documentos", icon: "file-text", desc: "IPVA, licenciamento, seguro, CNH" },
  { route: "diario", label: "Diário", icon: "notebook-pen", desc: "Ruídos, impactos, luzes no painel" },
  { route: "viagens", label: "Viagens", icon: "map-pin", desc: "Destino, km rodados e despesas" },
  { route: "relatorios", label: "Relatórios", icon: "chart-column", desc: "Gastos, consumo e custo por km" },
  { route: "alertas", label: "Alertas", icon: "bell", desc: "Tudo que vence em breve" },
  { route: "backup", label: "Backup", icon: "shield-check", desc: "Salvar e restaurar todos os dados" },
  { route: "configuracoes", label: "Configurações", icon: "settings", desc: "Tema, armazenamento e banco de dados" }
];
function renderNavigation(container) {
  const item = (n) => `<a class="nav-item" href="#${n.route}" data-route="${n.route}">${icon(n.icon)}<span>${escapeHtml(n.label)}</span></a>`;
  container.innerHTML = `
    <nav class="bottom-nav" aria-label="Navegação principal">${PRIMARY.map(item).join("")}</nav>
    <nav class="side-nav" aria-label="Navegação">
      ${PRIMARY.filter((n) => n.route !== "mais").map(item).join("")}
      <hr>
      ${SECONDARY.map(item).join("")}
    </nav>`;
}
function markActive(route) {
  const secondary = SECONDARY.some((n) => n.route === route);
  document.querySelectorAll(".nav-item").forEach((a) => {
    const r = a.dataset.route;
    const inBottom = a.closest(".bottom-nav");
    const active = r === route || inBottom && secondary && r === "mais";
    a.toggleAttribute("aria-current", active);
    if (active) a.setAttribute("aria-current", "page");
  });
}

// ../../../tmp/meuauto-ixEGPR/js/components/vehicleSelector.js
init_database();
init_state();
init_activeVehicle();
init_utils();
init_icons();
async function renderVehicleSelector(container) {
  let vehicles = [];
  if (getState().dbReady) {
    vehicles = (await db.vehicles.toArray()).filter((v) => v.status !== "arquivado");
  }
  if (!vehicles.length) {
    container.innerHTML = `<a class="vehicle-pill is-empty" href="#garagem">${icon("car", { size: 18 })}<span>Nenhum veículo</span></a>`;
    return;
  }
  const active = getState().activeVehicleId;
  container.innerHTML = `
    <label class="sr-only" for="vehicle-select">Veículo ativo</label>
    <div class="vehicle-pill">${icon("car", { size: 18 })}
      <select id="vehicle-select">
        ${vehicles.map((v) => `<option value="${escapeHtml(v.id)}" ${v.id === active ? "selected" : ""}>${escapeHtml(v.name || `${v.brand || ""} ${v.model || ""}`.trim() || "Sem nome")}</option>`).join("")}
      </select>
    </div>`;
  container.querySelector("select").addEventListener("change", async (e) => {
    await setActiveVehicle(e.target.value);
  });
}

// ../../../tmp/meuauto-ixEGPR/js/app.js
init_toast();
init_settingsService();

// ../../../tmp/meuauto-ixEGPR/js/theme.js
var COLORS = { light: "#f6f5f3", dark: "#000000" };
function applyTheme(mode) {
  const root = document.documentElement;
  const forced = mode === "light" || mode === "dark";
  if (forced) root.dataset.mode = mode;
  else delete root.dataset.mode;
  document.querySelectorAll("meta[name=theme-color]").forEach((m) => {
    if (m.dataset.media === void 0) m.dataset.media = m.getAttribute("media") || "";
    const dark = forced ? mode === "dark" : m.dataset.media.includes("dark");
    if (forced) m.removeAttribute("media");
    else m.setAttribute("media", m.dataset.media);
    m.setAttribute("content", dark ? COLORS.dark : COLORS.light);
  });
}

// ../../../tmp/meuauto-ixEGPR/js/app.js
init_icons();

// ../../../tmp/meuauto-ixEGPR/js/modules/dashboard.js
init_database();
init_state();
init_utils();
init_icons();
init_settingsService();
init_vehicleService();
init_odometerService();
init_attachmentService();
init_calculations();
init_odometerModal();
init_statusBadge();
init_maintenanceService();
init_reminderService();

// ../../../tmp/meuauto-ixEGPR/js/services/backupService.js
init_database();
init_migrations();

// ../../../tmp/meuauto-ixEGPR/js/version.js
var APP_VERSION = "0.8.5";

// ../../../tmp/meuauto-ixEGPR/js/zip.js
var textEncoder = new TextEncoder();
var textDecoder = new TextDecoder("utf-8", { fatal: false });
var CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(bytes) {
  let c = 4294967295;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 255] ^ c >>> 8;
  return (c ^ 4294967295) >>> 0;
}
function dosDateTime(date) {
  const d = date instanceof Date && !Number.isNaN(date.getTime()) ? date : /* @__PURE__ */ new Date();
  const year = Math.max(1980, d.getFullYear());
  return {
    time: d.getHours() << 11 | d.getMinutes() << 5 | Math.floor(d.getSeconds() / 2),
    date: year - 1980 << 9 | d.getMonth() + 1 << 5 | d.getDate()
  };
}
var ZipError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "ZipError";
  }
};
var toBytes = (data) => typeof data === "string" ? textEncoder.encode(data) : data instanceof Uint8Array ? data : new Uint8Array(data);
function createZip(entries, { date = /* @__PURE__ */ new Date() } = {}) {
  const { time, date: dosDate } = dosDateTime(date);
  const parts = [];
  const central = [];
  let offset = 0;
  const names = /* @__PURE__ */ new Set();
  for (const entry of entries) {
    if (names.has(entry.name)) throw new ZipError(`Nome repetido no ZIP: ${entry.name}`);
    names.add(entry.name);
    const name = textEncoder.encode(entry.name);
    const data = toBytes(entry.data);
    const crc = crc32(data);
    if (data.length >= 4294967295 || offset >= 4294967295) throw new ZipError("Backup grande demais para o formato ZIP simples (limite de 4 GB).");
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 67324752, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 2048, true);
    local.setUint16(8, 0, true);
    local.setUint16(10, time, true);
    local.setUint16(12, dosDate, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, name.length, true);
    local.setUint16(28, 0, true);
    parts.push(new Uint8Array(local.buffer), name, data);
    const cd = new DataView(new ArrayBuffer(46));
    cd.setUint32(0, 33639248, true);
    cd.setUint16(4, 20, true);
    cd.setUint16(6, 20, true);
    cd.setUint16(8, 2048, true);
    cd.setUint16(10, 0, true);
    cd.setUint16(12, time, true);
    cd.setUint16(14, dosDate, true);
    cd.setUint32(16, crc, true);
    cd.setUint32(20, data.length, true);
    cd.setUint32(24, data.length, true);
    cd.setUint16(28, name.length, true);
    cd.setUint32(42, offset, true);
    central.push(new Uint8Array(cd.buffer), name);
    offset += 30 + name.length + data.length;
  }
  const cdSize = central.reduce((s, p) => s + p.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 101010256, true);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, cdSize, true);
  end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: "application/zip" });
}
async function inflateRaw(bytes, expected) {
  if (typeof DecompressionStream !== "function") throw new ZipError("Este navegador não consegue abrir ZIP compactado. Use o arquivo gerado pelo próprio MeuAuto.");
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  const reader = stream.getReader();
  const out = new Uint8Array(expected);
  let pos = 0;
  for (; ; ) {
    const { done, value } = await reader.read();
    if (done) break;
    if (pos + value.length > expected) {
      reader.cancel();
      throw new ZipError("Conteúdo do ZIP maior do que o declarado.");
    }
    out.set(value, pos);
    pos += value.length;
  }
  if (pos !== expected) throw new ZipError("Conteúdo do ZIP incompleto.");
  return out;
}
async function readZip(input, { maxEntries = 2e4, maxTotalBytes = 2 * 1024 ** 3 } = {}) {
  const buf = input instanceof Uint8Array ? input : input instanceof ArrayBuffer ? new Uint8Array(input) : new Uint8Array(await input.arrayBuffer());
  if (buf.length < 22 || buf[0] !== 80 || buf[1] !== 75) throw new ZipError("O arquivo não é um ZIP.");
  const view2 = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 65535); i--) {
    if (view2.getUint32(i, true) === 101010256) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new ZipError("ZIP danificado ou incompleto.");
  const count = view2.getUint16(eocd + 10, true);
  const cdSize = view2.getUint32(eocd + 12, true);
  const cdOffset = view2.getUint32(eocd + 16, true);
  if (count === 65535 || cdOffset === 4294967295) throw new ZipError("ZIP64 não é suportado.");
  if (count > maxEntries) throw new ZipError("O ZIP tem arquivos demais.");
  if (cdOffset + cdSize > eocd) throw new ZipError("ZIP danificado ou incompleto.");
  const files = /* @__PURE__ */ new Map();
  let p = cdOffset, total = 0;
  for (let n = 0; n < count; n++) {
    if (p + 46 > eocd || view2.getUint32(p, true) !== 33639248) throw new ZipError("ZIP danificado (diretório central).");
    const flags = view2.getUint16(p + 8, true);
    const method = view2.getUint16(p + 10, true);
    const crc = view2.getUint32(p + 16, true);
    const compSize = view2.getUint32(p + 20, true);
    const size = view2.getUint32(p + 24, true);
    const nameLen = view2.getUint16(p + 28, true);
    const extraLen = view2.getUint16(p + 30, true);
    const commentLen = view2.getUint16(p + 32, true);
    const localOffset = view2.getUint32(p + 42, true);
    const name = textDecoder.decode(buf.subarray(p + 46, p + 46 + nameLen));
    p += 46 + nameLen + extraLen + commentLen;
    if (flags & 1) throw new ZipError("ZIP protegido por senha não é suportado.");
    if (name.endsWith("/")) continue;
    total += size;
    if (total > maxTotalBytes) throw new ZipError("O conteúdo do ZIP é grande demais.");
    if (localOffset + 30 > buf.length || view2.getUint32(localOffset, true) !== 67324752) throw new ZipError("ZIP danificado (cabeçalho local).");
    const start = localOffset + 30 + view2.getUint16(localOffset + 26, true) + view2.getUint16(localOffset + 28, true);
    if (start + compSize > buf.length) throw new ZipError("ZIP incompleto: o arquivo foi cortado.");
    const raw2 = buf.subarray(start, start + compSize);
    let data;
    if (method === 0) {
      if (compSize !== size) throw new ZipError("ZIP danificado (tamanhos).");
      data = raw2;
    } else if (method === 8) {
      data = await inflateRaw(raw2, size);
    } else {
      throw new ZipError("Tipo de compressão do ZIP não suportado.");
    }
    if (crc32(data) !== crc) throw new ZipError(`Arquivo corrompido dentro do ZIP: ${name}`);
    files.set(name, data);
  }
  return files;
}
var zipText = (bytes) => textDecoder.decode(bytes);

// ../../../tmp/meuauto-ixEGPR/js/services/backupService.js
init_reminderService();
init_utils();
var BACKUP_FORMAT = "meuauto-backup";
var BACKUP_FORMAT_VERSION = 1;
var BACKUP_TABLES = Object.keys(TABLE_LABELS);
var MAX_BACKUP_BYTES = 1024 ** 3;
var BACKUP_REMINDER_DAYS = 30;
function backupAgeDays(lastBackupAt, today = todayISO()) {
  const d = new Date(lastBackupAt);
  return Number.isNaN(d.getTime()) ? Infinity : daysBetween(toISODate(d), today);
}
function backupStatus(lastBackupAt, today = todayISO()) {
  if (!lastBackupAt) return { level: "sem-registro", text: "Você ainda não fez nenhum backup dos seus dados." };
  const days = backupAgeDays(lastBackupAt, today);
  if (days > BACKUP_REMINDER_DAYS) return { level: "atencao", text: `Seu último backup foi há ${days} dias.` };
  return null;
}
var BackupError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "BackupError";
  }
};
var EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif", "application/pdf": "pdf" };
var extFor = (mime) => EXT[mime] || "bin";
var pad2 = (n) => String(n).padStart(2, "0");
function backupFileName(date = /* @__PURE__ */ new Date()) {
  return `meuauto-backup-${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}-${pad2(date.getHours())}${pad2(date.getMinutes())}.zip`;
}
async function blobBytes(blob) {
  if (!blob) return null;
  return new Uint8Array(await blob.arrayBuffer());
}
async function createBackup({ now = /* @__PURE__ */ new Date() } = {}) {
  const tables = {};
  await db.transaction("r", db.tables, async () => {
    for (const name of BACKUP_TABLES) tables[name] = await db.table(name).toArray();
  });
  const files = [];
  let attachmentBytes = 0;
  const missing = [];
  tables.attachments = await Promise.all(tables.attachments.map(async (a) => {
    const { blob: blob2, ...meta } = a;
    const bytes = await blobBytes(blob2);
    if (!bytes) {
      missing.push(a.id);
      return { ...meta, file: null };
    }
    const file = `attachments/${a.id}.${extFor(a.mimeType)}`;
    files.push({ name: file, data: bytes });
    attachmentBytes += bytes.length;
    return { ...meta, size: bytes.length, file };
  }));
  const counts = Object.fromEntries(BACKUP_TABLES.map((t) => [t, tables[t].length]));
  const manifest = {
    format: BACKUP_FORMAT,
    formatVersion: BACKUP_FORMAT_VERSION,
    app: "MeuAuto",
    appVersion: APP_VERSION,
    schemaVersion: LATEST_VERSION,
    createdAt: now.toISOString(),
    counts,
    attachmentFiles: files.length,
    attachmentBytes,
    attachmentsWithoutContent: missing.length
  };
  const blob = createZip([
    { name: "manifest.json", data: JSON.stringify(manifest, null, 2) },
    { name: "data.json", data: JSON.stringify({ tables }) },
    { name: "LEIA-ME.txt", data: README_TXT },
    ...files
  ], { date: now });
  return { blob, fileName: backupFileName(now), manifest };
}
var README_TXT = `Backup do MeuAuto
=================
Este arquivo guarda todos os dados do app: veículos, quilometragens, manutenções,
planos, abastecimentos, despesas, documentos, diário, viagens, alertas, configurações
e anexos (fotos e PDFs na pasta attachments).

Para restaurar: abra o MeuAuto > Mais > Configurações > Backup > Restaurar backup
e escolha este arquivo .zip. O app mostra um resumo e pede confirmação antes de
substituir os dados do aparelho.

Não edite os arquivos dentro do ZIP: o app confere a integridade de cada um.
`;
async function markBackupDone(date = /* @__PURE__ */ new Date()) {
  await db.settings.put({ key: "lastBackupAt", value: date.toISOString() });
}
function parseJson(bytes, label) {
  try {
    return JSON.parse(zipText(bytes));
  } catch {
    throw new BackupError(`O ${label} dentro do backup está danificado.`);
  }
}
var isPlainObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
function upgradeBackupData(formatVersion, tables) {
  return tables;
}
async function readBackup(file) {
  if (!file || !file.size) throw new BackupError("O arquivo está vazio.");
  if (file.size > MAX_BACKUP_BYTES) throw new BackupError("O arquivo é grande demais para ser um backup do MeuAuto (mais de 1 GB).");
  let entries;
  try {
    entries = await readZip(file);
  } catch (e) {
    if (e instanceof ZipError) throw new BackupError(e.message === "O arquivo não é um ZIP." ? "Este arquivo não é um backup do MeuAuto. Escolha o arquivo .zip gerado pelo app." : e.message);
    throw new BackupError("Não foi possível ler o arquivo.");
  }
  if (!entries.has("manifest.json")) throw new BackupError("Este ZIP não é um backup do MeuAuto (falta o manifest.json).");
  const manifest = parseJson(entries.get("manifest.json"), "manifest.json");
  if (!isPlainObject(manifest) || manifest.format !== BACKUP_FORMAT) throw new BackupError("Este ZIP não é um backup do MeuAuto.");
  if (!Number.isInteger(manifest.formatVersion) || manifest.formatVersion < 1) throw new BackupError("A versão do backup é inválida.");
  if (manifest.formatVersion > BACKUP_FORMAT_VERSION || Number.isInteger(manifest.schemaVersion) && manifest.schemaVersion > LATEST_VERSION) {
    throw new BackupError(`Este backup foi feito por uma versão mais nova do MeuAuto (${manifest.appVersion || "?"}). Atualize o app antes de restaurar.`);
  }
  if (!entries.has("data.json")) throw new BackupError("O backup está incompleto (falta o data.json).");
  const data = parseJson(entries.get("data.json"), "data.json");
  if (!isPlainObject(data) || !isPlainObject(data.tables)) throw new BackupError("O conteúdo do backup não tem o formato esperado.");
  const warnings = [];
  const tables = upgradeBackupData(manifest.formatVersion, data.tables);
  const unknown = Object.keys(tables).filter((t) => !BACKUP_TABLES.includes(t));
  if (unknown.length) warnings.push(`Partes desconhecidas foram ignoradas: ${unknown.join(", ")}.`);
  const clean = {};
  for (const name of BACKUP_TABLES) {
    const rows = tables[name] ?? [];
    if (!Array.isArray(rows)) throw new BackupError(`A parte "${TABLE_LABELS[name]}" do backup está danificada.`);
    const keyField = name === "settings" ? "key" : "id";
    const seen = /* @__PURE__ */ new Set();
    for (const r of rows) {
      if (!isPlainObject(r) || typeof r[keyField] !== "string" || !r[keyField]) throw new BackupError(`Há um registro sem identificação em "${TABLE_LABELS[name]}".`);
      if (seen.has(r[keyField])) throw new BackupError(`Há registros repetidos em "${TABLE_LABELS[name]}".`);
      seen.add(r[keyField]);
    }
    const expected = manifest.counts?.[name];
    if (Number.isInteger(expected) && expected !== rows.length) throw new BackupError(`O backup está incompleto: "${TABLE_LABELS[name]}" deveria ter ${expected} registros e tem ${rows.length}.`);
    clean[name] = rows;
  }
  const dedupe = /* @__PURE__ */ new Set();
  for (const r of clean.reminders) {
    if (r.dedupeKey == null) continue;
    if (dedupe.has(r.dedupeKey)) throw new BackupError("Há alertas duplicados no backup.");
    dedupe.add(r.dedupeKey);
  }
  const vehicleIds = new Set(clean.vehicles.map((v) => v.id));
  let orphans = 0;
  for (const name of BACKUP_TABLES) {
    if (name === "vehicles" || name === "settings" || name === "owners") continue;
    orphans += clean[name].filter((r) => r.vehicleId && !vehicleIds.has(r.vehicleId)).length;
  }
  if (orphans) warnings.push(`${orphans} registro(s) apontam para um veículo que não está no backup. Eles serão restaurados assim mesmo.`);
  const files = /* @__PURE__ */ new Map();
  let withoutContent = 0;
  for (const a of clean.attachments) {
    if (!a.file) {
      withoutContent++;
      continue;
    }
    const bytes = entries.get(a.file);
    if (!bytes) throw new BackupError(`O backup está incompleto: falta o arquivo do anexo "${a.name || a.id}".`);
    if (Number.isFinite(a.size) && a.size !== bytes.length) throw new BackupError(`O anexo "${a.name || a.id}" está com tamanho diferente do registrado.`);
    files.set(a.id, bytes);
  }
  if (withoutContent) warnings.push(`${withoutContent} anexo(s) já estavam sem conteúdo quando o backup foi feito.`);
  return { manifest, tables: clean, files, warnings };
}
async function backupSummary(parsed) {
  const current2 = Object.fromEntries(await Promise.all(BACKUP_TABLES.map(async (t) => [t, await db.table(t).count()])));
  const rows = BACKUP_TABLES.filter((t) => t !== "settings" && t !== "owners").map((t) => ({ table: t, label: TABLE_LABELS[t], backup: parsed.tables[t].length, current: current2[t] }));
  const vehicles = parsed.tables.vehicles.map((v) => v.name || [v.brand, v.model].filter(Boolean).join(" ") || "Veículo sem nome");
  const attachmentBytes = [...parsed.files.values()].reduce((s, b) => s + b.length, 0);
  const currentHasData = rows.some((r) => r.current > 0);
  return { createdAt: parsed.manifest.createdAt, appVersion: parsed.manifest.appVersion, rows, vehicles, attachmentBytes, currentHasData, warnings: parsed.warnings };
}
async function restoreBackup(parsed, { now = /* @__PURE__ */ new Date() } = {}) {
  const attachments = parsed.tables.attachments.map((a) => {
    const { file, ...meta } = a;
    const bytes = parsed.files.get(a.id);
    return bytes ? { ...meta, blob: new Blob([bytes], { type: a.mimeType || "application/octet-stream" }) } : { ...meta, blob: null };
  });
  const rowsFor = (name) => name === "attachments" ? attachments : parsed.tables[name];
  try {
    await db.transaction("rw", db.tables, async () => {
      for (const name of BACKUP_TABLES) {
        const table = db.table(name);
        await table.clear();
        const rows = rowsFor(name);
        if (rows.length) await table.bulkAdd(rows);
      }
      await db.settings.put({ key: "lastBackupAt", value: parsed.manifest.createdAt || now.toISOString() });
      await db.settings.put({ key: "restoredAt", value: now.toISOString() });
    });
  } catch (e) {
    console.warn("Restauração desfeita:", e?.name);
    const quota = e?.name === "QuotaExceededError" || e?.inner?.name === "QuotaExceededError";
    throw new BackupError(quota ? "Não há espaço suficiente no aparelho para restaurar este backup. Nada foi alterado." : "A restauração falhou e foi desfeita. Seus dados atuais não foram alterados.");
  }
  await ensureDefaults();
  await recalculateAll();
}

// ../../../tmp/meuauto-ixEGPR/js/modules/dashboard.js
init_features();
async function renderDashboard(outlet2) {
  releaseUrls();
  const { dbReady, activeVehicleId } = getState();
  const vehicle = dbReady && activeVehicleId ? await getVehicle(activeVehicleId) : null;
  if (!vehicle) return renderWelcome(outlet2);
  return renderVehicleDashboard(outlet2, vehicle);
}
async function renderWelcome(outlet2) {
  const { dbReady } = getState();
  outlet2.innerHTML = String(html`
    <section class="hero">
      <div class="hero-text">
        <p class="hero-kicker">MeuAuto</p>
        <h1>A vida do seu carro, organizada no seu celular.</h1>
        <p>Manutenções, abastecimentos, gastos e documentos, tudo guardado só neste aparelho e funcionando sem internet.</p>
        ${dbReady ? html`<button class="btn btn-light" id="first-vehicle" type="button">${raw(icon("plus", { size: 18 }))} Cadastrar meu veículo</button>` : html`<p><strong>${getState().dbError || "Banco local indisponível."}</strong></p>`}
      </div>
      <div class="hero-art" aria-hidden="true">${raw(carArt())}</div>
    </section>
    <section class="cards">
      ${[
    ["wrench", "Manutenção sem susto", "Planos por km e por data, com aviso antes de vencer."],
    ["fuel", "Consumo confiável", "Média calculada só entre tanques cheios."],
    ["shield-check", "Seus dados, só seus", "Sem cadastro, sem servidor, sem anúncios."]
  ].map(([i, t, d]) => html`<article class="card"><h2>${raw(icon(i, { size: 18 }))} ${t}</h2><p class="muted">${d}</p></article>`)}
    </section>
  `);
  outlet2.querySelector("#first-vehicle")?.addEventListener("click", async () => {
    const { openVehicleForm: openVehicleForm2 } = await Promise.resolve().then(() => (init_garage(), garage_exports));
    await openVehicleForm2();
  });
}
async function renderVehicleDashboard(outlet2, v) {
  const id = v.id;
  await recalculate(id);
  const month = todayISO().slice(0, 7);
  const [km, readings, photo, fuel, maintenance, expenses, plans, documents, lastBackup] = await Promise.all([
    getCurrent(id),
    listReadings(id),
    attachmentUrl(v.photoId),
    db.fuelRecords.where("vehicleId").equals(id).toArray(),
    db.maintenance.where("vehicleId").equals(id).toArray(),
    db.expenses.where("vehicleId").equals(id).toArray(),
    planStatusList(id),
    db.documents.filter((d) => d.vehicleId === id || !d.vehicleId).toArray(),
    getSetting("lastBackupAt", null)
  ]);
  const occurrences = await db.occurrences.where("vehicleId").equals(id).toArray();
  const openOcc = occurrences.filter((o) => o.status !== "Resolvida");
  const alertsList = await listAlerts(id);
  const cost = monthlyCost({ fuel, maintenance, expenses }, month);
  const economy = fuelEconomy(fuel);
  const lastReading = readings.find((r) => !r.superseded);
  const staleDays = lastReading ? daysBetween(lastReading.date, todayISO()) : null;
  const monthName = (/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR", { month: "long" });
  const alerts = [];
  if (km === null) alerts.push({ level: "atencao", text: "Informe a quilometragem atual para acompanhar manutenções.", action: "km" });
  else if (staleDays > 30) alerts.push({ level: "atencao", text: `A quilometragem não é atualizada há ${staleDays} dias.`, action: "km" });
  const shownAbove = FEATURES.plansTab ? ["maintenancePlans"] : ["maintenance", "manual"];
  const overdue = alertsList.filter((a) => a.state === "vencido" && !shownAbove.includes(a.sourceTable));
  const warn = alertsList.filter((a) => a.state === "atencao" && !shownAbove.includes(a.sourceTable));
  if (overdue.length) alerts.push({ level: "vencido", text: overdue.length === 1 ? `${overdue[0].description} está vencido.` : `${overdue.length} itens vencidos.`, action: "alerts" });
  if (warn.length) alerts.push({ level: "atencao", text: warn.length === 1 ? `${warn[0].description} vence em breve.` : `${warn.length} itens vencem em breve.`, action: "alerts" });
  if (FEATURES.plansTab && !plans.length) alerts.push({ level: "sem-registro", text: "Nenhum plano de manutenção configurado ainda.", action: "plans" });
  else if (FEATURES.plansTab && plans.every((p) => p.status === "sem-registro")) alerts.push({ level: "sem-registro", text: "Informe quando cada item foi feito pela última vez para o app calcular os vencimentos.", action: "plans" });
  if (openOcc.length) alerts.push({ level: "atencao", text: openOcc.length === 1 ? `Ocorrência em aberto: ${openOcc[0].title}.` : `${openOcc.length} ocorrências em aberto no diário.`, action: "diary" });
  const backup = backupStatus(lastBackup, todayISO());
  if (backup) alerts.push({ ...backup, action: "backup" });
  const activity = [
    ...readings.filter((r) => r.source !== "manutencao" && r.source !== "abastecimento").map((r) => ({ date: r.date, at: r.createdAt, text: `${formatKm(r.odometer)} · ${SOURCE_LABEL[r.source] || r.source}${r.superseded ? " (corrigido)" : ""}` })),
    ...maintenance.map((m) => ({ date: m.date, at: m.createdAt, text: `${m.name}${Number.isFinite(m.cost) ? ` · ${formatBRL(m.cost)}` : ""}` })),
    ...fuel.map((f) => ({ date: f.date, at: f.createdAt, text: `Abastecimento · ${formatBRL(f.total)}` })),
    ...expenses.map((e) => ({ date: e.date, at: e.createdAt, text: `${e.description} · ${formatBRL(e.amount)}` })),
    ...occurrences.map((o) => ({ date: o.date, at: o.createdAt, text: `${o.title} · ${o.status}` }))
  ].sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.at).localeCompare(String(a.at))).slice(0, 10);
  const upcomingDocs = documents.filter((d) => d.expirationDate && daysBetween(todayISO(), d.expirationDate) <= (d.leadDays ?? 30)).sort((a, b) => a.expirationDate.localeCompare(b.expirationDate));
  const dueItems = FEATURES.plansTab ? plans.map((p) => ({ key: p.plan.id, name: p.name, status: p.status, dueDate: p.dueDate, dueOdometer: p.dueOdometer, daysLeft: p.daysLeft, kmLeft: p.kmLeft, preset: { planId: p.plan.id, name: p.name, category: p.plan.category, catalogKey: p.plan.catalogKey } })) : alertsList.filter((a) => a.sourceTable === "maintenance" || a.sourceTable === "manual").map((a) => ({
    key: a.id,
    name: String(a.description).replace(/^Próxima: /, ""),
    status: a.state,
    dueDate: a.dueDate,
    dueOdometer: a.dueOdometer,
    daysLeft: a.dueDate ? daysBetween(todayISO(), a.dueDate) : null,
    kmLeft: Number.isFinite(a.dueOdometer) && km !== null ? a.dueOdometer - km : null,
    preset: { name: String(a.description).replace(/^Próxima: /, ""), resolvesRecordId: a.sourceTable === "maintenance" ? a.sourceId : null }
  }));
  const late = dueItems.filter((p) => p.status === "vencido");
  const upcoming = dueItems.filter((p) => p.status !== "vencido" && (p.dueDate || Number.isFinite(p.dueOdometer)));
  const next = upcoming[0] || null;
  const rest = upcoming.slice(1);
  const history = activity;
  const initial = (displayName(v).trim()[0] || "V").toUpperCase();
  outlet2.innerHTML = String(html`
    ${photo ? html`
    <a class="vbanner" href="#garagem" aria-label="Abrir ${displayName(v)} na garagem">
      <img src="${photo}" alt="Foto de ${displayName(v)}">
      <span class="vbanner-text"><strong>${displayName(v)}</strong><small>${[subtitle(v) || v.category, v.plate].filter(Boolean).join(" · ")}</small></span>
    </a>` : html`
    <header class="vhead">
      <button class="vhead-av" type="button" id="photo-btn" aria-label="Abrir ${displayName(v)} na garagem">${photo ? html`<img src="${photo}" alt="">` : initial}</button>
      <div class="vhead-text">
        <h1>${displayName(v)}</h1>
        <p>${[subtitle(v) || v.category, v.plate].filter(Boolean).join(" · ")}</p>
      </div>
    </header>`}

    ${late.map((p) => html`
      <section class="card late">
        <span class="tag">${lateText(p)}</span>
        <b class="item-title">${p.name}</b>
        <small>${dueInfo(p)}</small>
        <div class="acts">
          <button class="btn btn-primary" type="button" data-done="${p.key}">${raw(icon("check", { size: 18 }))} Registrar feito</button>
          <a class="btn" href="${FEATURES.plansTab ? "#manutencao" : "#alertas"}">${FEATURES.plansTab ? "Ver plano" : "Ver alerta"}</a>
        </div>
      </section>`)}

    ${next ? html`
      <section class="hero-card">
        <small>Próxima manutenção · ${relText(next)}</small>
        <h2>${next.name}</h2>
        <small>${dueInfo(next)}</small>
        <div class="acts">
          <button class="btn btn-on-dark-primary" type="button" data-done="${next.key}">${raw(icon("check", { size: 18 }))} Registrar feito</button>
          <button class="btn btn-on-dark" type="button" data-km>${raw(icon("gauge", { size: 18 }))} Atualizar km</button>
        </div>
      </section>` : html`
      <section class="hero-card">
        <small>Quilometragem atual${lastReading ? ` · atualizada em ${formatDate(lastReading.date)}` : ""}</small>
        <h2>${km === null ? "Não informada" : formatKm(km)}</h2>
        <small>${!FEATURES.plansTab ? "Ao registrar um serviço, informe a próxima data ou km prevista para ela aparecer aqui." : plans.length ? "Nenhum plano com vencimento calculado ainda." : "Crie um plano para ver aqui a próxima manutenção."}</small>
        <div class="acts">
          <button class="btn btn-on-dark-primary" type="button" data-km>${raw(icon("gauge", { size: 18 }))} Atualizar km</button>
          <a class="btn btn-on-dark" href="#manutencao">${!FEATURES.plansTab ? "Manutenção" : plans.length ? "Ver planos" : "Criar plano"}</a>
        </div>
      </section>`}

    <section class="cards two">
      <a class="card stat" href="#gastos">
        <h2>${raw(icon("wallet", { size: 16 }))} Gastos do mês</h2>
        <p class="big">${formatBRL(cost.total)}</p>
        <small>${cost.total ? `Combustível ${formatBRL(cost.fuel)} · Manutenção ${formatBRL(cost.maintenance)} · Outros ${formatBRL(cost.expenses)}` : "Nenhum gasto neste mês."}</small>
      </a>
      <a class="card stat" href="#relatorios">
        <h2>${raw(icon("fuel", { size: 16 }))} Consumo</h2>
        <p class="big">${economy.average ? `${formatNumber(economy.average)} km/L` : "—"}</p>
        <small>${economy.average ? `${economy.segments.length} trecho(s) entre tanques cheios` : "Depois de dois tanques cheios"}</small>
      </a>
    </section>

    <button class="card km-row" type="button" data-km>
      <span class="row"><b>${raw(icon("gauge", { size: 18 }))} ${km === null ? "Informar quilometragem" : formatKm(km)}</b><span class="muted">${lastReading ? `Atualizada em ${formatDate(lastReading.date)}` : "Toque para informar"} ›</span></span>
    </button>

    ${alerts.length ? html`
      <section class="card">
        <b class="item-title">Situação geral</b>
        <ul class="alerts">${alerts.map((a) => html`
          <li>${statusBadge(a.level)}<span>${a.text}</span>${a.action === "km" ? html`<button class="link-btn" type="button" data-km>Atualizar</button>` : a.action === "alerts" ? html`<a class="link-btn" href="#alertas">Ver</a>` : a.action === "plans" ? html`<a class="link-btn" href="#manutencao">Configurar</a>` : a.action === "diary" ? html`<a class="link-btn" href="#diario">Ver</a>` : a.action === "backup" ? html`<a class="link-btn" href="#backup">Fazer backup</a>` : ""}</li>`)}</ul>
      </section>` : ""}

    <h3 class="section-title">Ações rápidas</h3>
    <div class="quick-grid">
      <button class="quick-btn" type="button" id="quick-maint" style="--tint: var(--t-maint)">${raw(icon("wrench"))}<span>Manutenção</span></button>
      <button class="quick-btn" type="button" id="quick-fuel" style="--tint: var(--t-fuel)">${raw(icon("fuel"))}<span>Abastecimento</span></button>
      <button class="quick-btn" type="button" id="quick-expense" style="--tint: var(--t-money)">${raw(icon("wallet"))}<span>Despesa</span></button>
      <button class="quick-btn" type="button" data-km style="--tint: var(--t-km)">${raw(icon("gauge"))}<span>Quilometragem</span></button>
      <button class="quick-btn" type="button" id="quick-occ" style="--tint: var(--t-diary)">${raw(icon("notebook-pen"))}<span>Ocorrência</span></button>
      <button class="quick-btn" type="button" id="quick-doc" style="--tint: var(--t-doc)">${raw(icon("file-text"))}<span>Documento</span></button>
    </div>

    <div class="tabs" role="tablist" aria-label="Lista">
      <button type="button" role="tab" class="on" aria-selected="true" data-tab="prox">Próximas (${rest.length + upcomingDocs.length})</button>
      <button type="button" role="tab" aria-selected="false" data-tab="hist">Histórico (${history.length})</button>
    </div>
    <div data-panel="prox">
      ${rest.length || upcomingDocs.length ? html`
        ${rest.map((p) => html`<div class="card item"><span class="row"><b>${p.name}</b>${statusBadge(p.status)}</span><small>${relText(p)} · ${dueInfo(p)}</small></div>`)}
        ${upcomingDocs.map((d) => {
    const dl = daysBetween(todayISO(), d.expirationDate);
    return html`<a class="card item" href="#documentos"><span class="row"><b>${d.type === "Outros" ? d.title || "Documento" : d.type}${d.vehicleId ? "" : " (pessoal)"}</b>${statusBadge(dl < 0 ? "vencido" : "atencao")}</span><small>${dl < 0 ? `Venceu em ${formatDate(d.expirationDate)}` : `Vence em ${formatDate(d.expirationDate)} · ${dayWord(dl)}`}</small></a>`;
  })}` : html`<p class="muted pad">Nenhuma outra manutenção ou documento a vencer.</p>`}
    </div>
    <div data-panel="hist" hidden>
      ${history.length ? history.map((a) => html`<div class="card item"><b>${a.text}</b><small>${formatDate(a.date)}</small></div>`) : html`<p class="muted pad">Nada registrado ainda.</p>`}
    </div>
  `);
  outlet2.querySelectorAll("[data-tab]").forEach((t) => t.addEventListener("click", () => {
    outlet2.querySelectorAll("[data-tab]").forEach((o) => {
      const on = o === t;
      o.classList.toggle("on", on);
      o.setAttribute("aria-selected", String(on));
    });
    outlet2.querySelectorAll("[data-panel]").forEach((pn) => {
      pn.hidden = pn.dataset.panel !== t.dataset.tab;
    });
  }));
  outlet2.querySelector("#photo-btn")?.addEventListener("click", () => {
    location.hash = "#garagem";
  });
  outlet2.querySelectorAll("[data-done]").forEach((b) => b.addEventListener("click", async () => {
    const p = dueItems.find((x) => x.key === b.dataset.done);
    const { openRecordForm: openRecordForm2 } = await Promise.resolve().then(() => (init_maintenance(), maintenance_exports));
    if (await openRecordForm2(id, null, p.preset)) renderVehicleDashboard(outlet2, v);
  }));
  const openKm = async () => {
    if (await openOdometerModal(id)) renderVehicleDashboard(outlet2, v);
  };
  outlet2.querySelectorAll("[data-km]").forEach((b) => b.addEventListener("click", openKm));
  outlet2.querySelector("#quick-occ").addEventListener("click", async () => {
    const { openOccurrenceForm: openOccurrenceForm2 } = await Promise.resolve().then(() => (init_diary(), diary_exports));
    if (await openOccurrenceForm2(id)) renderVehicleDashboard(outlet2, v);
  });
  outlet2.querySelector("#quick-doc").addEventListener("click", async () => {
    const { openDocumentForm: openDocumentForm2 } = await Promise.resolve().then(() => (init_documents(), documents_exports));
    if (await openDocumentForm2(id)) renderVehicleDashboard(outlet2, v);
  });
  outlet2.querySelector("#quick-fuel").addEventListener("click", async () => {
    const { openFuelForm: openFuelForm2 } = await Promise.resolve().then(() => (init_fuel(), fuel_exports));
    if (await openFuelForm2(id)) renderVehicleDashboard(outlet2, v);
  });
  outlet2.querySelector("#quick-expense").addEventListener("click", async () => {
    const { openExpenseForm: openExpenseForm2 } = await Promise.resolve().then(() => (init_expenses(), expenses_exports));
    if (await openExpenseForm2(id)) renderVehicleDashboard(outlet2, v);
  });
  outlet2.querySelector("#quick-maint").addEventListener("click", async () => {
    const { openRecordForm: openRecordForm2 } = await Promise.resolve().then(() => (init_maintenance(), maintenance_exports));
    if (await openRecordForm2(id)) renderVehicleDashboard(outlet2, v);
  });
}
var dayWord = (n) => n === 0 ? "hoje" : n === 1 ? "amanhã" : `em ${n} dias`;
function relText(p) {
  const parts = [];
  if (Number.isFinite(p.daysLeft)) parts.push(p.daysLeft === 0 ? "Hoje" : p.daysLeft === 1 ? "Amanhã" : `Em ${p.daysLeft} dias`);
  if (Number.isFinite(p.kmLeft)) parts.push(`${parts.length ? "ou faltam" : "Faltam"} ${formatKm(p.kmLeft)}`);
  return parts.join(" ") || "Sem referência";
}
function lateText(p) {
  if (Number.isFinite(p.daysLeft) && p.daysLeft < 0) return p.daysLeft === -1 ? "Vencido há 1 dia" : `Vencido há ${-p.daysLeft} dias`;
  if (Number.isFinite(p.kmLeft) && p.kmLeft < 0) return `Vencido · passou ${formatKm(-p.kmLeft)}`;
  return "Vencido";
}
function dueInfo(p) {
  return [p.dueDate ? formatDate(p.dueDate) : null, Number.isFinite(p.dueOdometer) ? formatKm(p.dueOdometer) : null].filter(Boolean).join(" ou ") || "Sem data de referência";
}
function carArt() {
  return `<svg viewBox="0 0 320 170" width="100%" height="100%">
    <ellipse cx="160" cy="150" rx="140" ry="10" fill="rgba(0,0,0,.18)"/>
    <path d="M30 118c0-14 8-22 22-25l38-8 34-30c8-7 17-10 28-10h58c12 0 22 5 30 13l26 27 30 6c12 3 20 12 20 25v12c0 6-4 10-10 10H40c-6 0-10-4-10-10z" fill="var(--hero-car)"/>
    <path d="M132 58c5-5 11-7 18-7h28v34h-73zM190 51h22c9 0 16 3 22 9l24 25h-68z" fill="var(--hero-glass)"/>
    <rect x="262" y="104" width="22" height="8" rx="4" fill="var(--accent)"/>
    <rect x="38" y="106" width="16" height="7" rx="3.5" fill="#fff" opacity=".85"/>
    <circle cx="92" cy="138" r="24" fill="#16191d"/><circle cx="92" cy="138" r="11" fill="#c9d1d6"/>
    <circle cx="240" cy="138" r="24" fill="#16191d"/><circle cx="240" cy="138" r="11" fill="#c9d1d6"/>
  </svg>`;
}

// ../../../tmp/meuauto-ixEGPR/js/modules/settings.js
init_state();
init_utils();
init_icons();
init_settingsService();

// ../../../tmp/meuauto-ixEGPR/js/services/storageService.js
init_database();
init_state();
async function estimate() {
  try {
    if (!navigator.storage?.estimate) return null;
    const { usage, quota } = await navigator.storage.estimate();
    return { usage, quota };
  } catch {
    return null;
  }
}
async function isPersisted() {
  try {
    return navigator.storage?.persisted ? await navigator.storage.persisted() : null;
  } catch {
    return null;
  }
}
async function requestPersist() {
  try {
    return navigator.storage?.persist ? await navigator.storage.persist() : null;
  } catch {
    return null;
  }
}
async function tableCounts() {
  if (!getState().dbReady) return null;
  const entries = await Promise.all(db.tables.map(async (t) => [t.name, await t.count()]));
  return Object.fromEntries(entries);
}
function isStandalone() {
  return matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
}

// ../../../tmp/meuauto-ixEGPR/js/modules/settings.js
init_migrations();
init_toast();
async function renderSettings(outlet2) {
  const theme = await getSetting("theme", "auto");
  const [est, persisted, counts] = await Promise.all([estimate(), isPersisted(), tableCounts()]);
  const { dbReady, dbError } = getState();
  const pct = est && est.quota ? Math.min(100, est.usage / est.quota * 100) : null;
  outlet2.innerHTML = String(html`
    <header class="page-head"><h1>Configurações</h1></header>

    <section class="panel notice">
      <h2>${raw(icon("shield-check", { size: 20 }))} Seus dados ficam só neste aparelho</h2>
      <p>O MeuAuto não tem servidor, cadastro nem envio de dados. Tudo é salvo no navegador deste aparelho. Se você limpar os dados do navegador, trocar de celular ou o navegador precisar de espaço, as informações podem ser perdidas. Faça backups periódicos.</p>
      <p><a class="btn btn-light" href="#backup">Ir para o backup</a></p>
    </section>

    <section class="panel">
      <h2>Aparência</h2>
      <div class="segmented" role="radiogroup" aria-label="Tema">
        ${[["auto", "Automático"], ["light", "Claro"], ["dark", "Escuro"]].map(([v, l]) => html`
          <label><input type="radio" name="theme" value="${v}" ${theme === v ? "checked" : ""}><span>${l}</span></label>`)}
      </div>
      <p class="muted">Automático segue o tema do sistema do aparelho.</p>
    </section>

    <section class="panel">
      <h2>${raw(icon("hard-drive", { size: 20 }))} Armazenamento</h2>
      ${est ? html`
        <div class="meter" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct?.toFixed(1) ?? 0}" aria-label="Espaço usado">
          <span style="width:${Math.max(pct ?? 0, 1).toFixed(1)}%"></span>
        </div>
        <p>${formatBytes(est.usage)} usados de cerca de ${formatBytes(est.quota)} disponíveis para o app.</p>` : html`<p class="muted">Este navegador não informa o espaço disponível.</p>`}
      <dl class="kv">
        <dt>Proteção contra limpeza automática</dt>
        <dd>${persisted === true ? "Ativada" : persisted === false ? "Não ativada" : "Não suportada"}</dd>
        <dt>App instalado na tela inicial</dt>
        <dd>${isStandalone() ? "Sim" : "Não"}</dd>
      </dl>
      ${persisted === false ? html`<button class="btn" id="persist-btn" type="button">Pedir proteção ao navegador</button>` : ""}
      <details class="explain"><summary>O que é isso?</summary>
        <p>Os navegadores podem apagar dados de sites quando falta espaço ou, no iPhone, quando o site fica dias sem uso. Instalar o app na tela inicial e ativar a proteção reduz esse risco, mas não substitui o backup.</p>
      </details>
    </section>

    <section class="panel">
      <h2>${raw(icon("database", { size: 20 }))} Banco de dados</h2>
      ${dbReady ? html`
        <p>IndexedDB aberto, esquema versão ${LATEST_VERSION}.</p>
        <table class="db-table"><thead><tr><th>Tabela</th><th>Registros</th></tr></thead><tbody>
          ${Object.entries(TABLE_LABELS).map(([k, l]) => html`<tr><td>${l} <code>${k}</code></td><td>${counts?.[k] ?? 0}</td></tr>`)}
        </tbody></table>` : html`<p class="bad">Banco indisponível. ${dbError || ""}</p>`}
    </section>

    <section class="panel">
      <h2>Sobre</h2>
      <dl class="kv"><dt>Versão</dt><dd>${APP_VERSION}</dd><dt>Funciona sem internet</dt><dd>Sim, depois da primeira abertura</dd></dl>
      <p class="muted">Ícones: Lucide (ISC). Banco: Dexie.js (Apache 2.0). Fontes: Inter e Fraunces (OFL). Sem telemetria.</p>
    </section>
  `);
  outlet2.querySelectorAll("input[name=theme]").forEach((r) => r.addEventListener("change", async (e) => {
    await setSetting("theme", e.target.value);
    applyTheme(e.target.value);
    toast("Tema alterado", { type: "success" });
  }));
  outlet2.querySelector("#persist-btn")?.addEventListener("click", async () => {
    const ok = await requestPersist();
    toast(ok ? "Proteção ativada" : "O navegador não concedeu a proteção. Instalar o app na tela inicial costuma ajudar.", { type: ok ? "success" : "info", duration: 6e3 });
    renderSettings(outlet2);
  });
}

// ../../../tmp/meuauto-ixEGPR/js/modules/more.js
init_icons();
init_utils();
function renderMore(outlet2) {
  outlet2.innerHTML = `
    <header class="page-head"><h1>Mais</h1></header>
    <ul class="list-links">
      ${SECONDARY.map((n) => `
        <li><a href="#${n.route}">
          <span class="ll-ico">${icon(n.icon)}</span>
          <span class="ll-text"><strong>${escapeHtml(n.label)}</strong><small>${escapeHtml(n.desc)}</small></span>
          ${icon("chevron-right", { size: 18 })}
        </a></li>`).join("")}
    </ul>`;
}

// ../../../tmp/meuauto-ixEGPR/js/app.js
init_garage();
init_maintenance();

// ../../../tmp/meuauto-ixEGPR/js/modules/alerts.js
init_utils();
init_icons();
init_state();
init_emptyState();
init_statusBadge();
init_formField();
init_modal();
init_undoService();
init_undoToast();
init_toast();
init_reminderService();
init_vehicleService();

// ../../../tmp/meuauto-ixEGPR/js/ics.js
var pad3 = (n) => String(n).padStart(2, "0");
var esc = (s) => String(s ?? "").replace(/\\/g, "\\\\").replace(/;/g, ";").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
function fold(line) {
  const out = [];
  let rest = line;
  while (rest.length > 74) {
    out.push(rest.slice(0, 74));
    rest = " " + rest.slice(74);
  }
  out.push(rest);
  return out.join("\r\n");
}
function stamp(d = /* @__PURE__ */ new Date()) {
  return `${d.getUTCFullYear()}${pad3(d.getUTCMonth() + 1)}${pad3(d.getUTCDate())}T${pad3(d.getUTCHours())}${pad3(d.getUTCMinutes())}${pad3(d.getUTCSeconds())}Z`;
}
function buildIcs(events, now = /* @__PURE__ */ new Date()) {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MeuAuto//Lembretes//PT-BR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  for (const e of events) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date || "")) continue;
    const [y, m, d] = e.date.split("-").map(Number);
    const next = new Date(y, m - 1, d + 1);
    lines.push(
      "BEGIN:VEVENT",
      `UID:${esc(e.uid)}@meuauto`,
      `DTSTAMP:${stamp(now)}`,
      `DTSTART;VALUE=DATE:${e.date.replace(/-/g, "")}`,
      `DTEND;VALUE=DATE:${next.getFullYear()}${pad3(next.getMonth() + 1)}${pad3(next.getDate())}`,
      `SUMMARY:${esc(e.title)}`
    );
    if (e.description) lines.push(`DESCRIPTION:${esc(e.description)}`);
    const days = Number(e.alarmDays);
    if (days >= 0) lines.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(e.title)}`, days === 0 ? "TRIGGER:PT9H" : `TRIGGER:-P${days - 1}DT15H`, "END:VALARM");
    lines.push("END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

// ../../../tmp/meuauto-ixEGPR/js/modules/alerts.js
var scope = "ativo";
async function renderAlerts(outlet2) {
  const vid = getState().activeVehicleId;
  if (getState().dbReady) await recalculateAll();
  const vehicles = await listVehicles();
  const names = Object.fromEntries(vehicles.map((v) => [v.id, displayName(v)]));
  const alerts = await listAlerts(scope === "ativo" ? vid : null);
  const withDate = alerts.filter((a) => a.dueDate);
  outlet2.innerHTML = String(html`
    <header class="page-head row-head">
      <h1>Alertas</h1>
      ${vid ? html`<button class="btn btn-primary" id="new-reminder" type="button">${raw(icon("plus", { size: 18 }))} Lembrete</button>` : ""}
    </header>
    ${vehicles.length > 1 ? html`<div class="segmented tabs">
      ${[["ativo", "Veículo ativo"], ["todos", "Todos os veículos"]].map(([k, l]) => html`<button type="button" data-scope="${k}" class="${scope === k ? "on" : ""}" aria-pressed="${scope === k}">${l}</button>`)}
    </div>` : ""}
    ${alerts.length ? html`<ul class="alert-list">${alerts.map((a) => html`
      <li class="alert-item alert-${a.state}">
        <div class="alert-head">${statusBadge(a.state)}<small>${a.category}</small></div>
        <strong>${a.description}</strong>
        <small>${[a.dueDate ? `Data: ${formatDate(a.dueDate)}` : null, Number.isFinite(a.dueOdometer) ? `Km: ${formatKm(a.dueOdometer)}` : null, scope === "todos" ? names[a.vehicleId] : null].filter(Boolean).join(" · ")}</small>
        <div class="alert-actions">
          ${a.sourceTable !== "manual" ? html`<a class="link-btn" href="#manutencao">Ver manutenção</a>` : html`<button class="link-btn" type="button" data-del="${a.id}">Excluir</button>`}
          ${a.dueDate ? html`<button class="link-btn" type="button" data-ics="${a.id}">Adicionar ao calendário</button>` : ""}
        </div>
      </li>`)}</ul>` : emptyState({ iconName: "bell", title: "Nenhum alerta", text: vid ? "Quando um serviço com próxima data prevista, um documento ou um lembrete chegar perto do vencimento, ele aparece aqui." : "Cadastre um veículo para começar." })}
    ${withDate.length > 1 ? html`<button class="btn" id="export-all" type="button">${raw(icon("download", { size: 18 }))} Exportar todos para o calendário</button>` : ""}
    <details class="explain"><summary>Sobre os avisos</summary>
      <p>O MeuAuto não tem servidor, então não consegue mandar notificações com o app fechado. Os alertas aparecem aqui e no Início sempre que você abre o app.</p>
      <p>Para ser lembrado mesmo sem abrir o app, adicione os alertas com data ao calendário do celular. Alertas só por quilometragem dependem de você atualizar o km.</p>
    </details>`);
  outlet2.querySelectorAll("[data-scope]").forEach((b) => b.addEventListener("click", () => {
    scope = b.dataset.scope;
    renderAlerts(outlet2);
  }));
  outlet2.querySelector("#new-reminder")?.addEventListener("click", async () => {
    if (await openReminderForm(vid)) renderAlerts(outlet2);
  });
  outlet2.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", async () => {
    if (!await confirmDialog({ title: "Excluir lembrete?", message: "Ele deixa de aparecer nos alertas.", confirmLabel: "Excluir", danger: true })) return;
    const h = await undoable(() => deleteManual(b.dataset.del));
    undoToast("Lembrete excluído", h);
    renderAlerts(outlet2);
  }));
  const toEvent = (a) => ({ uid: a.dedupeKey, date: a.dueDate, title: `${a.description} · ${names[a.vehicleId] || "MeuAuto"}`, description: `${a.category}${Number.isFinite(a.dueOdometer) ? ` · ou aos ${formatKm(a.dueOdometer)}` : ""}. Gerado pelo MeuAuto.`, alarmDays: a.leadDays ?? 7 });
  outlet2.querySelectorAll("[data-ics]").forEach((b) => b.addEventListener("click", () => {
    const a = alerts.find((x) => x.id === b.dataset.ics);
    exportIcs(buildIcs([toEvent(a)]), `lembrete-${a.dueDate}.ics`);
  }));
  outlet2.querySelector("#export-all")?.addEventListener("click", () => exportIcs(buildIcs(withDate.map(toEvent)), "meuauto-lembretes.ics"));
}
function exportIcs(text, filename) {
  try {
    const url = URL.createObjectURL(new Blob([text], { type: "text/calendar;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: filename });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5e3);
    toast("Arquivo de calendário gerado. Abra-o para adicionar ao seu calendário.", { type: "success", duration: 5e3 });
  } catch {
  }
  const box = document.createElement("div");
  box.innerHTML = `<p class="muted">Se o download não começou, copie o texto abaixo, salve num arquivo terminado em .ics e abra-o.</p><textarea class="ics-text" readonly rows="6"></textarea><button type="button" class="btn" id="copy-ics">Copiar</button>`;
  box.querySelector("textarea").value = text;
  box.querySelector("#copy-ics").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text);
      toast("Copiado", { type: "success" });
    } catch {
      box.querySelector("textarea").select();
      toast("Selecione e copie o texto manualmente.");
    }
  });
  openModal({ title: "Adicionar ao calendário", body: box, actions: [{ label: "Fechar", value: "ok", variant: "primary" }] });
}
async function openReminderForm(vid) {
  const fields = String(html`
    ${formField({ id: "description", label: "Lembrar de", required: true, attrs: { maxlength: 80, placeholder: "Ex.: Calibrar pneus" } })}
    ${formField({ id: "category", label: "Tipo", value: "Outros lembretes", options: ["Outros lembretes", "Quilometragem", "Revisões", "Manutenção"].map((v) => ({ value: v, label: v })) })}
    <div class="grid-2">
      ${formField({ id: "dueDate", label: "Data", type: "date", attrs: { min: todayISO() } })}
      ${formField({ id: "dueOdometer", label: "Ou aos (km)", type: "number", attrs: { inputmode: "numeric", min: 0, step: 1 } })}
    </div>
    <div class="grid-2">
      ${formField({ id: "leadDays", label: "Avisar antes (dias)", type: "number", value: 7, attrs: { inputmode: "numeric", min: 0 } })}
      ${formField({ id: "leadKm", label: "Avisar antes (km)", type: "number", value: 500, attrs: { inputmode: "numeric", min: 0 } })}
    </div>`);
  return formModal({
    title: "Novo lembrete",
    fields,
    onSubmit: async (form, fd) => {
      const input = Object.fromEntries(fd);
      const errors = validateManual(input);
      if (Object.keys(errors).length) return { errors };
      await saveManual(vid, input);
      toast("Lembrete criado", { type: "success" });
      return true;
    }
  });
}

// ../../../tmp/meuauto-ixEGPR/js/app.js
init_fuel();
init_expenses();

// ../../../tmp/meuauto-ixEGPR/js/modules/reports.js
init_database();
init_utils();
init_icons();
init_state();
init_emptyState();
init_vehicleService();
init_fuelService();
init_calculations();
init_periods();

// ../../../tmp/meuauto-ixEGPR/js/components/chart.js
var loading = null;
function loadChart() {
  if (globalThis.Chart) return Promise.resolve(globalThis.Chart);
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = new URL("./chart.umd.js", import.meta.url).href;
      s.onload = () => resolve(globalThis.Chart);
      s.onerror = () => {
        loading = null;
        reject(new Error("Não foi possível carregar os gráficos."));
      };
      document.head.append(s);
    });
  }
  return loading;
}
var live = /* @__PURE__ */ new Set();
function destroyCharts() {
  live.forEach((c) => c.destroy());
  live.clear();
}
function palette() {
  const cs = getComputedStyle(document.documentElement);
  const probe = document.createElement("span");
  document.body.append(probe);
  const read = (v) => {
    probe.style.color = `var(${v})`;
    return getComputedStyle(probe).color;
  };
  const out = { brand: read("--brand-ink"), accent: read("--accent"), ink: read("--ink"), muted: read("--muted"), line: read("--line") };
  probe.remove();
  return out;
}
async function drawChart(canvas, { type: type2, labels, data, format = (v) => v, label = "" }) {
  const Chart = await loadChart();
  const c = palette();
  Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
  const chart = new Chart(canvas, {
    type: type2,
    data: { labels, datasets: [{ label, data, backgroundColor: c.brand, borderColor: c.brand, pointBackgroundColor: c.accent, pointRadius: 4, pointBorderColor: c.brand, borderWidth: type2 === "line" ? 2.5 : 0, tension: 0, borderRadius: 8, maxBarThickness: 36, spanGaps: true }] },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: matchMedia("(prefers-reduced-motion: reduce)").matches ? false : { duration: 300 },
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: (ctx) => format(ctx.parsed.y) } } },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.muted, maxRotation: 0, autoSkip: true, autoSkipPadding: 8 } },
        y: { beginAtZero: type2 === "bar", grid: { color: c.line }, ticks: { color: c.muted, callback: (v) => format(v) } }
      }
    }
  });
  live.add(chart);
  return chart;
}

// ../../../tmp/meuauto-ixEGPR/js/modules/reports.js
init_fuel();
init_catalogs();
var period2 = "12m";
var MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
var monthLabel = (k) => `${MONTHS[Number(k.slice(5, 7)) - 1]}/${k.slice(2, 4)}`;
async function renderReports(outlet2) {
  destroyCharts();
  const vid = getState().activeVehicleId;
  const vehicle = vid ? await getVehicle(vid) : null;
  if (!vehicle) return noVehicle(outlet2, "Relatórios");
  const [fuel, maintenance, expenses, readings] = await Promise.all([
    db.fuelRecords.where("vehicleId").equals(vid).toArray(),
    db.maintenance.where("vehicleId").equals(vid).toArray(),
    db.expenses.where("vehicleId").equals(vid).toArray(),
    db.odometers.where("vehicleId").equals(vid).toArray()
  ]);
  const all = unifiedCosts({ fuel, maintenance, expenses });
  const { from, to } = periodRange(period2);
  const costs = filterPeriod(all, from, to);
  const total = costs.reduce((s, c) => s + c.amount, 0);
  const lifetime = all.reduce((s, c) => s + c.amount, 0);
  const cats = Object.entries(byCategory(costs)).sort((a, b) => b[1] - a[1]);
  const maxCat = Math.max(1, ...cats.map((c) => c[1]));
  const firstDate = from || costs.map((c) => c.date).sort()[0] || todayISO();
  const months = costs.length ? monthRange(firstDate, to) : [];
  const monthly = byMonth(costs);
  const years = Object.entries(byYear(costs)).sort();
  const distance = distanceInPeriod(readings, from, to);
  const cpk = costPerKm(total, distance);
  const fuelInPeriod = filterPeriod(fuel, from, to);
  const st = fuelStats(fuelInPeriod);
  const segs = [...st.economy.segments].sort((a, b) => a.toOdometer - b.toOdometer);
  const maintInPeriod = filterPeriod(maintenance, from, to);
  const maintByCat = Object.entries(maintInPeriod.reduce((o, m) => ({ ...o, [m.category]: (o[m.category] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]);
  const explain = (text) => html`<details class="explain mini"><summary>Como é calculado</summary><p>${text}</p></details>`;
  if (!all.length && !readings.length) {
    outlet2.innerHTML = String(html`<header class="page-head"><h1>Relatórios</h1><p class="muted">${displayName(vehicle)}</p></header>
      ${emptyState({ iconName: "chart-column", title: "Ainda sem dados", text: "Registre abastecimentos, manutenções e despesas para ver gráficos de gastos, consumo e custo por quilômetro." })}`);
    return;
  }
  outlet2.innerHTML = String(html`
    <header class="page-head"><h1>Relatórios</h1><p class="muted">${displayName(vehicle)}</p></header>
    <div class="segmented tabs scroll-tabs">${PERIODS.map(([k, l]) => html`<button type="button" data-period="${k}" class="${period2 === k ? "on" : ""}" aria-pressed="${period2 === k}">${l}</button>`)}</div>

    <section class="hero-card">
      <small>Gasto no período</small>
      <h2>${formatBRL(total)}</h2>
      <small>${cpk ? `${formatBRL(cpk)} por km · ${formatKm(distance)} rodados` : "Custo por km aparece quando houver km rodados no período"}</small>
    </section>
    <section class="cards two">
      <article class="card stat"><h2>${raw(icon("gauge", { size: 16 }))} Custo por km</h2><p class="big">${cpk ? formatBRL(cpk) : "—"}</p><small>${cpk ? `${formatKm(distance)} rodados` : "sem km no período"}</small></article>
      <article class="card stat"><h2>${raw(icon("car", { size: 16 }))} Total investido</h2><p class="big">${formatBRL(lifetime + (vehicle.acquiredValue || 0))}</p>
        <small>${vehicle.acquiredValue ? `Inclui ${formatBRL(vehicle.acquiredValue)} da compra` : "Desde o primeiro registro"}</small></article>
    </section>
    <details class="explain"><summary>Como os números são calculados</summary>
      <p><strong>Gasto no período</strong>: soma de abastecimentos, serviços de manutenção e despesas avulsas com data dentro do período. Despesas vinculadas a outro registro não entram de novo.</p>
      <p><strong>Custo por km</strong>: gasto total do período dividido pelos km rodados no mesmo período, medidos pelas leituras de quilometragem (abastecimentos, serviços e atualizações).</p>
      <p><strong>Total investido</strong>: valor de aquisição (se informado no cadastro) mais todos os gastos registrados, de qualquer data.</p>
    </details>

    ${months.length ? html`<section class="panel"><h2>Gastos mensais</h2>
      <div class="chart-box"><canvas id="chart-monthly" aria-label="Gráfico de gastos por mês" role="img"></canvas></div>
      ${explain("Cada barra soma os gastos do mês, com as mesmas regras do total.")}</section>` : ""}

    ${cats.length ? html`<section class="panel"><h2>Gastos por categoria</h2>
      <ul class="bars">${cats.map(([c, v]) => html`<li><div class="bar-row static"><span class="bar-label">${c}</span><span class="bar-track"><span style="width:${(v / maxCat * 100).toFixed(1)}%"></span></span><span class="bar-value">${formatBRL(v)} <small>${Math.round(v / total * 100)}%</small></span></div></li>`)}</ul>
      ${explain("Abastecimentos contam como Combustível, serviços como Manutenção e despesas avulsas pela categoria escolhida.")}</section>` : ""}

    ${years.length > 1 ? html`<section class="panel"><h2>Gastos anuais</h2>
      <dl class="kv">${years.map(([y, v]) => html`<dt>${y}</dt><dd>${formatBRL(v)}</dd>`)}</dl></section>` : ""}

    ${st.economy.average ? html`<section class="panel"><h2>Consumo</h2>
      <p class="big-total">${formatNumber(st.economy.average)} km/L <small class="muted">média do período</small></p>
      ${segs.length > 1 ? html`<div class="chart-box"><canvas id="chart-economy" aria-label="Gráfico da evolução do consumo" role="img"></canvas></div>` : html`<p class="muted">A evolução aparece a partir de três abastecimentos com tanque cheio.</p>`}
      ${st.avgPrice ? html`<p class="muted">Preço médio: ${formatBRL(st.avgPrice)} por litro.</p>` : ""}
      ${explain("Km rodados entre dois tanques cheios divididos pelos litros colocados nesse intervalo. Cada ponto do gráfico é um desses trechos. Abastecimentos parciais entram na soma de litros do trecho, mas não geram ponto sozinhos.")}</section>` : fuel.length ? html`<section class="panel"><h2>Consumo</h2><p class="muted">Ainda não há dois abastecimentos com tanque cheio neste período.</p></section>` : ""}

    ${maintInPeriod.length ? html`<section class="panel"><h2>Manutenção</h2>
      <p>${maintInPeriod.length} serviço(s) no período, ${formatBRL(maintInPeriod.reduce((s, m) => s + (m.cost || 0), 0))}.</p>
      <dl class="kv">${maintByCat.map(([c, n]) => html`<dt>${c}</dt><dd>${n}×</dd>`)}</dl>
      <ol class="timeline">${[...maintInPeriod].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6).map((m) => html`<li><strong>${m.name}</strong><small>${formatDate(m.date)}${Number.isFinite(m.cost) ? ` · ${formatBRL(m.cost)}` : ""}</small></li>`)}</ol>
      ${explain("Contagem dos serviços registrados no período, por categoria, e os mais recentes.")}</section>` : ""}
  `);
  outlet2.querySelectorAll("[data-period]").forEach((b) => b.addEventListener("click", () => {
    period2 = b.dataset.period;
    renderReports(outlet2);
  }));
  try {
    const m = outlet2.querySelector("#chart-monthly");
    if (m) await drawChart(m, { type: "bar", labels: months.map(monthLabel), data: months.map((k) => monthly[k] || 0), format: (v) => formatBRL(v) });
    const e = outlet2.querySelector("#chart-economy");
    if (e) await drawChart(e, { type: "line", labels: segs.map((s) => s.toDate ? formatDate(s.toDate).slice(0, 5) : formatKm(s.toOdometer)), data: segs.map((s) => Math.round(s.kmPerLiter * 10) / 10), format: (v) => `${formatNumber(v)} km/L` });
  } catch (err) {
    outlet2.querySelectorAll(".chart-box").forEach((b) => {
      b.innerHTML = `<p class="muted">${err.message}</p>`;
    });
  }
}

// ../../../tmp/meuauto-ixEGPR/js/app.js
init_documents();
init_diary();

// ../../../tmp/meuauto-ixEGPR/js/modules/trips.js
init_utils();
init_icons();
init_state();
init_emptyState();
init_formField();
init_modal();
init_undoService();
init_undoToast();
init_toast();
init_tripService();
init_odometerService();
init_vehicleService();
init_fuel();
async function renderTrips(outlet2) {
  const vid = getState().activeVehicleId;
  const vehicle = vid ? await getVehicle(vid) : null;
  if (!vehicle) return noVehicle(outlet2, "Viagens");
  const trips = await listTrips(vid);
  const costs = {};
  for (const t of trips) costs[t.id] = (await tripExpenses(vid, t.id)).reduce((s, e) => s + (e.amount || 0), 0);
  outlet2.innerHTML = String(html`
    <header class="page-head row-head">
      <div><h1>Viagens</h1><p class="muted">${displayName(vehicle)}</p></div>
      <button class="btn btn-primary" id="new-trip" type="button">${raw(icon("plus", { size: 18 }))} Viagem</button>
    </header>
    ${trips.length ? html`<ul class="record-list">${trips.map((t) => html`
      <li><button type="button" class="record" data-trip="${t.id}">
        <span class="record-date">${formatDate(t.startDate)}</span>
        <span class="record-main"><strong>${t.destination}</strong><small>${[tripDistance(t) ? formatKm(tripDistance(t)) : null, t.endDate && t.endDate !== t.startDate ? `até ${formatDate(t.endDate)}` : null].filter(Boolean).join(" · ") || "Sem km informados"}</small></span>
        <span class="record-cost">${costs[t.id] ? formatBRL(costs[t.id]) : ""}</span>
      </button></li>`)}</ul>
      <p class="muted small">Para ligar uma despesa (pedágio, hotel, estacionamento) a uma viagem, escolha a viagem no formulário da despesa.</p>` : emptyState({ iconName: "route", title: "Nenhuma viagem", text: "Anote destino, datas e quilometragem. O app calcula a distância e soma as despesas da viagem.", actionLabel: "Registrar viagem", actionId: "first-trip" })}`);
  const open = async (id) => {
    if (await openTripForm(vid, id)) renderTrips(outlet2);
  };
  outlet2.querySelector("#new-trip").addEventListener("click", () => open());
  outlet2.querySelector("#first-trip")?.addEventListener("click", () => open());
  outlet2.querySelectorAll("[data-trip]").forEach((b) => b.addEventListener("click", () => open(b.dataset.trip)));
}
async function openTripForm(vid, id = null) {
  const t = id ? await getTrip(id) : { startDate: todayISO(), startOdometer: await getCurrent(vid) };
  const exp = id ? await tripExpenses(vid, id) : [];
  const fields = String(html`
    ${formField({ id: "destination", label: "Destino", value: t.destination, required: true, attrs: { maxlength: 80 } })}
    <div class="grid-2">
      ${formField({ id: "startDate", label: "Saída", type: "date", value: t.startDate, required: true })}
      ${formField({ id: "endDate", label: "Retorno", type: "date", value: t.endDate })}
    </div>
    <div class="grid-2">
      ${formField({ id: "startOdometer", label: "Km na saída", type: "number", value: t.startOdometer, attrs: { inputmode: "numeric", min: 0, step: 1 } })}
      ${formField({ id: "endOdometer", label: "Km na chegada", type: "number", value: t.endOdometer, attrs: { inputmode: "numeric", min: 0, step: 1 } })}
    </div>
    <p class="muted small" id="trip-distance"></p>
    ${formField({ id: "notes", label: "Observações", type: "textarea", value: t.notes })}
    ${exp.length ? html`<h3 class="mini-title">Despesas da viagem</h3><ul class="simple">${exp.map((e) => html`<li>${e.description} · ${formatBRL(e.amount)}</li>`)}</ul>
      <p><strong>Total: ${formatBRL(exp.reduce((s, e) => s + e.amount, 0))}</strong></p>` : ""}
    ${id ? html`<button type="button" class="btn btn-danger-outline" id="delete-trip">${raw(icon("trash-2", { size: 18 }))} Excluir viagem</button>` : ""}`);
  let deleted = false;
  const result = await formModal({
    title: id ? "Editar viagem" : "Nova viagem",
    fields,
    onReady: (form) => {
      const show = () => {
        const d = tripDistance(normalizeTrip({ startOdometer: form.querySelector("#startOdometer").value, endOdometer: form.querySelector("#endOdometer").value }));
        form.querySelector("#trip-distance").textContent = d ? `Distância percorrida: ${formatKm(d)}` : "";
      };
      form.querySelector("#startOdometer").addEventListener("input", show);
      form.querySelector("#endOdometer").addEventListener("input", show);
      show();
      form.querySelector("#delete-trip")?.addEventListener("click", async () => {
        if (!await confirmDialog({ title: "Excluir viagem?", message: "As despesas ligadas a ela continuam nos gastos, sem a ligação.", confirmLabel: "Excluir", danger: true })) return;
        const h = await undoable(() => deleteTrip(id));
        deleted = true;
        undoToast("Viagem excluída", h);
        form.closest("dialog").close();
      });
    },
    onSubmit: async (form, fd) => {
      const input = Object.fromEntries(fd);
      const errors = validateTrip(normalizeTrip(input));
      if (Object.keys(errors).length) return { errors, message: "Confira os campos destacados." };
      await saveTrip(vid, input, id);
      toast(id ? "Viagem atualizada" : "Viagem registrada", { type: "success" });
      return true;
    }
  });
  return result || deleted;
}

// ../../../tmp/meuauto-ixEGPR/js/modules/backup.js
init_utils();
init_icons();
init_settingsService();
init_state();
init_activeVehicle();
init_modal();
init_toast();
init_migrations();
var dateTime = (iso) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "—" : `${d.toLocaleDateString("pt-BR")} às ${d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`;
};
function lastBackupText(last) {
  if (!last) return "Nenhum backup feito ainda.";
  const days = backupAgeDays(last);
  const ago = days <= 0 ? "hoje" : days === 1 ? "ontem" : `há ${days} dias`;
  return `Último backup: ${dateTime(last)} (${ago}).`;
}
async function renderBackup(outlet2) {
  const [last, restoredAt] = await Promise.all([getSetting("lastBackupAt", null), getSetting("restoredAt", null)]);
  const old = !last || backupAgeDays(last) > BACKUP_REMINDER_DAYS;
  outlet2.innerHTML = String(html`
    <header class="page-head"><h1>Backup</h1></header>

    <section class="panel">
      <h2>${raw(icon("download", { size: 20 }))} Fazer backup</h2>
      <p class="${old ? "warn-text" : ""}">${lastBackupText(last)}</p>
      <p class="muted">Gera um arquivo .zip com tudo: veículos, quilometragens, manutenções, planos, abastecimentos, despesas, documentos, diário, viagens, alertas, configurações, fotos e PDFs. Guarde-o fora do celular (Google Drive, e-mail, computador).</p>
      <button class="btn btn-primary" id="bk-export" type="button">${raw(icon("download", { size: 18 }))} Fazer backup agora</button>
    </section>

    <section class="panel">
      <h2>${raw(icon("upload", { size: 20 }))} Restaurar backup</h2>
      <p class="muted">Escolha um arquivo de backup do MeuAuto. Antes de mudar qualquer coisa, o app confere o arquivo e mostra o que tem nele.</p>
      ${restoredAt ? html`<p class="muted">Última restauração neste aparelho: ${dateTime(restoredAt)}.</p>` : ""}
      <label class="btn" id="bk-import-label">${raw(icon("upload", { size: 18 }))} Escolher arquivo de backup
        <input type="file" id="bk-file" accept=".zip,application/zip" class="sr-only">
      </label>
    </section>

    <section class="panel">
      <h2>${raw(icon("info", { size: 20 }))} Como funciona</h2>
      <details class="explain"><summary>O que vai no backup</summary>
        <p>Todos os registros do banco do app, cada tabela completa, e cada anexo como um arquivo separado dentro do .zip (pasta attachments). O arquivo tem um número de versão de formato, para versões futuras do app saberem ler backups antigos.</p>
      </details>
      <details class="explain"><summary>O que acontece ao restaurar</summary>
        <p>1. O app abre o arquivo e confere a integridade de cada parte. Arquivos danificados, incompletos, de outro app ou de uma versão mais nova do MeuAuto são recusados sem mexer nos seus dados.</p>
        <p>2. Você vê um resumo: data do backup, veículos e quantidade de registros, comparados com o que existe hoje no aparelho.</p>
        <p>3. Só depois da sua confirmação os dados atuais são substituídos pelos do backup. Antes disso você pode baixar um backup dos dados atuais.</p>
        <p>4. A substituição acontece numa operação única do banco: se faltar espaço ou qualquer passo falhar, tudo é desfeito e os dados atuais continuam como estavam.</p>
        <p>5. No fim, os alertas são recalculados para a data de hoje.</p>
      </details>
      <details class="explain"><summary>Com que frequência fazer</summary>
        <p>O painel avisa quando você nunca fez backup ou quando o último tem mais de ${BACKUP_REMINDER_DAYS} dias. Faça também antes de trocar de celular ou limpar o navegador. O navegador não garante que os dados fiquem guardados para sempre.</p>
      </details>
    </section>
  `);
  const exportBtn = outlet2.querySelector("#bk-export");
  exportBtn.addEventListener("click", () => exportFlow(exportBtn, () => renderBackup(outlet2)));
  const input = outlet2.querySelector("#bk-file");
  input.addEventListener("change", async () => {
    const file = input.files?.[0];
    input.value = "";
    if (file) await importFlow(file, () => renderBackup(outlet2));
  });
}
function triggerDownload(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  a.rel = "noopener";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 6e4);
}
function canShareFile(file) {
  try {
    return !!navigator.canShare?.({ files: [file] });
  } catch {
    return false;
  }
}
async function busy(button, label, fn) {
  const original = button.innerHTML;
  button.disabled = true;
  button.textContent = label;
  try {
    return await fn();
  } finally {
    button.disabled = false;
    button.innerHTML = original;
  }
}
async function exportFlow(button, after) {
  let result;
  try {
    result = await (button ? busy(button, "Gerando backup…", () => createBackup()) : createBackup());
  } catch (e) {
    console.warn("Falha ao gerar backup:", e?.name);
    toast("Não foi possível gerar o backup. Verifique o espaço do aparelho e tente de novo.", { type: "error", duration: 6e3 });
    return false;
  }
  const { blob, fileName, manifest } = result;
  const file = typeof File === "function" ? new File([blob], fileName, { type: "application/zip" }) : blob;
  const share = canShareFile(file);
  const total = Object.entries(manifest.counts).filter(([t]) => t !== "settings").reduce((s, [, n]) => s + n, 0);
  const body = document.createElement("div");
  body.innerHTML = String(html`
    <p><strong>${fileName}</strong><br><span class="muted">${formatBytes(blob.size)} · ${total} registros · ${manifest.attachmentFiles} anexo(s)</span></p>
    <p class="muted">Salve o arquivo num lugar fora deste aparelho.</p>
    <div class="action-row">
      <button class="btn btn-primary" type="button" data-act="download">${raw(icon("download", { size: 18 }))} Baixar arquivo</button>
      ${share ? html`<button class="btn" type="button" data-act="share">${raw(icon("external-link", { size: 18 }))} Compartilhar</button>` : ""}
    </div>`);
  let delivered = false;
  body.querySelector("[data-act=download]").addEventListener("click", async () => {
    triggerDownload(blob, fileName);
    delivered = true;
    await markBackupDone();
    body.closest("dialog")?.close();
    toast("Backup gerado. Confira se o arquivo foi salvo nos downloads.", { type: "success", duration: 5e3 });
  });
  body.querySelector("[data-act=share]")?.addEventListener("click", async () => {
    try {
      await navigator.share({ files: [file], title: "Backup do MeuAuto" });
      delivered = true;
      await markBackupDone();
      body.closest("dialog")?.close();
      toast("Backup compartilhado.", { type: "success" });
    } catch (e) {
      if (e?.name !== "AbortError") toast('Não foi possível compartilhar. Use "Baixar arquivo".', { type: "error" });
    }
  });
  await openModal({ title: "Backup pronto", body, actions: [{ label: "Fechar", value: "close", variant: "ghost" }] });
  if (delivered) after?.();
  return delivered;
}
async function importFlow(file, after) {
  let parsed;
  try {
    parsed = await readBackup(file);
  } catch (e) {
    const message = e instanceof BackupError ? e.message : "Não foi possível ler o arquivo.";
    await openModal({ title: "Não foi possível usar este arquivo", body: `<p>${escapeHtml(message)}</p><p class="muted">Nada foi alterado nos seus dados.</p>`, actions: [{ label: "Entendi", value: "ok", variant: "primary" }] });
    return;
  }
  const s = await backupSummary(parsed);
  const body = document.createElement("div");
  body.innerHTML = String(html`
    <p>Backup de <strong>${dateTime(s.createdAt)}</strong>${s.appVersion ? html`, MeuAuto ${s.appVersion}` : ""}.</p>
    <p>${s.vehicles.length ? html`Veículos: <strong>${s.vehicles.join(", ")}</strong>.` : "O backup não tem veículos."}</p>
    <table class="db-table"><thead><tr><th>Dados</th><th>No backup</th><th>Hoje</th></tr></thead><tbody>
      ${s.rows.filter((r) => r.backup || r.current).map((r) => html`<tr><td>${r.label}</td><td>${r.backup}</td><td>${r.current}</td></tr>`)}
    </tbody></table>
    <p class="muted">Anexos: ${formatBytes(s.attachmentBytes)}.</p>
    ${s.warnings.map((w) => html`<p class="warn-text">${w}</p>`)}
    <p class="restore-warn">${raw(icon("triangle-alert", { size: 18 }))} ${s.currentHasData ? "Ao restaurar, todos os dados atuais deste aparelho serão substituídos pelos do backup." : "Os dados do backup serão gravados neste aparelho."}</p>
    ${s.currentHasData ? html`<button class="btn" type="button" data-act="save-current">${raw(icon("download", { size: 18 }))} Baixar backup dos dados atuais antes</button>` : ""}`);
  body.querySelector("[data-act=save-current]")?.addEventListener("click", (e) => exportFlow(e.currentTarget));
  const choice = await openModal({
    title: "Restaurar backup?",
    body,
    actions: [{ label: "Cancelar", value: "cancel", variant: "ghost" }, { label: "Restaurar", value: "restore", variant: s.currentHasData ? "danger" : "primary" }]
  });
  if (choice !== "restore") return;
  if (s.currentHasData) {
    const sure = await confirmDialog({
      title: "Substituir os dados atuais?",
      message: "Os dados que estão hoje neste aparelho serão apagados e trocados pelos do backup. Só é possível voltar atrás com outro backup.",
      confirmLabel: "Substituir e restaurar",
      danger: true
    });
    if (!sure) return;
  }
  const overlay = document.createElement("div");
  overlay.className = "busy-overlay";
  overlay.setAttribute("role", "status");
  overlay.textContent = "Restaurando backup…";
  document.body.append(overlay);
  try {
    await restoreBackup(parsed);
  } catch (e) {
    overlay.remove();
    await openModal({ title: "Restauração não concluída", body: `<p>${escapeHtml(e instanceof BackupError ? e.message : "A restauração falhou e foi desfeita. Seus dados atuais não foram alterados.")}</p>`, actions: [{ label: "Entendi", value: "ok", variant: "primary" }] });
    return;
  }
  overlay.remove();
  applyTheme(await getSetting("theme", "auto"));
  setState({ activeVehicleId: await getSetting("activeVehicleId", null) });
  await vehiclesChanged();
  const count = Object.entries(parsed.tables).filter(([t]) => t !== "settings" && TABLE_LABELS[t]).reduce((n, [, rows]) => n + rows.length, 0);
  toast(`Backup restaurado: ${count} registros.`, { type: "success", duration: 5e3 });
  after?.();
}

// ../../../tmp/meuauto-ixEGPR/js/app.js
init_activeVehicle();
async function boot() {
  const result = await openDatabase();
  setState({ dbReady: result.ok, dbError: result.ok ? null : describeDbError(result.error) });
  applyTheme(await getSetting("theme", "auto"));
  setState({ activeVehicleId: await getSetting("activeVehicleId", null) });
  if (result.ok) await ensureActiveVehicle();
  renderNavigation(document.getElementById("nav"));
  renderVehicleSelector(document.getElementById("vehicle-slot"));
  renderOfflineChip();
  await renderLocalDataNotice();
  defineRoute("inicio", renderDashboard);
  defineRoute("configuracoes", renderSettings);
  defineRoute("mais", renderMore);
  defineRoute("garagem", renderGarage);
  defineRoute("manutencao", renderMaintenance);
  defineRoute("alertas", renderAlerts);
  defineRoute("abastecer", renderFuel);
  defineRoute("gastos", renderExpenses);
  defineRoute("relatorios", renderReports);
  defineRoute("documentos", renderDocuments);
  defineRoute("diario", renderDiary);
  defineRoute("viagens", renderTrips);
  defineRoute("backup", renderBackup);
  startRouter({ container: document.getElementById("main"), fallback: "inicio", afterRender: markActive });
  const slot = document.getElementById("vehicle-slot");
  subscribe("activeVehicleId", () => {
    renderVehicleSelector(slot);
    rerender();
  });
  subscribe("vehiclesVersion", () => {
    renderVehicleSelector(slot);
    rerender();
  });
  if (!result.ok) toast(getState().dbError, { type: "error", duration: 8e3 });
  registerServiceWorker();
  document.documentElement.classList.remove("booting");
}
function renderOfflineChip() {
  const chip = document.getElementById("offline-chip");
  const update = () => {
    chip.hidden = getState().online;
    chip.innerHTML = `${icon("wifi-off", { size: 16 })}<span>Sem internet. Tudo continua funcionando.</span>`;
  };
  addEventListener("online", () => setState({ online: true }));
  addEventListener("offline", () => setState({ online: false }));
  subscribe("online", update);
  update();
}
async function renderLocalDataNotice() {
  if (await getSetting("localNoticeDismissed", false)) return;
  const el = document.getElementById("local-notice");
  el.hidden = false;
  el.innerHTML = `${icon("info", { size: 18 })}
    <p>Seus dados ficam só neste aparelho. Faça backups periódicos.</p>
    <button type="button" class="link-btn">Entendi</button>`;
  el.querySelector("button").addEventListener("click", async () => {
    el.hidden = true;
    await setSetting("localNoticeDismissed", true);
  });
}
function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("./sw.js").then((reg) => {
    const offer = (worker) => toast("Nova versão do MeuAuto disponível.", {
      duration: 0,
      action: { label: "Atualizar", onClick: () => worker.postMessage({ type: "SKIP_WAITING" }) }
    });
    if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
    reg.addEventListener("updatefound", () => {
      const w = reg.installing;
      w?.addEventListener("statechange", () => {
        if (w.state === "installed" && navigator.serviceWorker.controller) offer(w);
      });
    });
    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!reloaded) {
        reloaded = true;
        location.reload();
      }
    });
  }).catch(() => {
  });
}
boot();
