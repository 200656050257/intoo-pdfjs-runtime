// ECMAScript Map upsert support for runtimes predating these two methods.
// Loaded in both the PDF.js display module and its independent worker.
if (typeof Map.prototype.getOrInsert !== 'function') {
  Object.defineProperty(Map.prototype, 'getOrInsert', {
    configurable: true, writable: true,
    value(key, value) {
      if (Map.prototype.has.call(this, key)) return Map.prototype.get.call(this, key);
      Map.prototype.set.call(this, key, value);
      return value;
    },
  });
}
if (typeof Map.prototype.getOrInsertComputed !== 'function') {
  Object.defineProperty(Map.prototype, 'getOrInsertComputed', {
    configurable: true, writable: true,
    value(key, compute) {
      if (typeof compute !== 'function') throw new TypeError('Expected a callback');
      if (Map.prototype.has.call(this, key)) return Map.prototype.get.call(this, key);
      const value = compute(key === 0 ? 0 : key);
      Map.prototype.set.call(this, key, value);
      return value;
    },
  });
}

// PDF fingerprints use Uint8Array#toHex in the worker.
if (typeof Uint8Array.prototype.toHex !== 'function') {
  const byteHex = Array.from({length: 256}, (_, byte) => byte.toString(16).padStart(2, '0'));
  const typedArray = Object.getPrototypeOf(Uint8Array.prototype);
  const tag = Object.getOwnPropertyDescriptor(typedArray, Symbol.toStringTag).get;
  Object.defineProperty(Uint8Array.prototype, 'toHex', {
    configurable: true, writable: true,
    value() {
      if (tag.call(this) !== 'Uint8Array') throw new TypeError('Expected a Uint8Array');
      let hex = '';
      for (const byte of Uint8Array.prototype.values.call(this)) hex += byteHex[byte];
      return hex;
    },
  });
}
