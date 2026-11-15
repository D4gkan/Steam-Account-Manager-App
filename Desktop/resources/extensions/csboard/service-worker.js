var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod2) => function __require() {
  return mod2 || (0, cb[__getOwnPropNames(cb)[0]])((mod2 = { exports: {} }).exports, mod2), mod2.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod2, isNodeMode, target) => (target = mod2 != null ? __create(__getProtoOf(mod2)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod2 || !mod2.__esModule ? __defProp(target, "default", { value: mod2, enumerable: true }) : target,
  mod2
));

// <define:__CSBOARD_GATEWAY_HOSTS__>
var define_CSBOARD_GATEWAY_HOSTS_default;
var init_define_CSBOARD_GATEWAY_HOSTS = __esm({
  "<define:__CSBOARD_GATEWAY_HOSTS__>"() {
    define_CSBOARD_GATEWAY_HOSTS_default = ["https://csboard.com", "https://csboard.trade"];
  }
});

// <define:__CSBOARD_GATEWAY_ROOT_JWK__>
var define_CSBOARD_GATEWAY_ROOT_JWK_default;
var init_define_CSBOARD_GATEWAY_ROOT_JWK = __esm({
  "<define:__CSBOARD_GATEWAY_ROOT_JWK__>"() {
    define_CSBOARD_GATEWAY_ROOT_JWK_default = { kty: "EC", crv: "P-256", x: "ByY92Po9GP_WLOMCdZHZv7mP_oqRZNKQ7HwrYSSm_Gc", y: "hTBDSAspSAK4mRfxZGkGBUF4s6WPwgyjNCXy9NwRcvI", kid: "discovery-20260809-99b4e617", alg: "ES256", key_ops: ["verify"], ext: true };
  }
});

// node_modules/base64-js/index.js
var require_base64_js = __commonJS({
  "node_modules/base64-js/index.js"(exports) {
    "use strict";
    init_define_CSBOARD_GATEWAY_HOSTS();
    init_define_CSBOARD_GATEWAY_ROOT_JWK();
    exports.byteLength = byteLength;
    exports.toByteArray = toByteArray;
    exports.fromByteArray = fromByteArray;
    var lookup = [];
    var revLookup = [];
    var Arr = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
    var code = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    for (i = 0, len = code.length; i < len; ++i) {
      lookup[i] = code[i];
      revLookup[code.charCodeAt(i)] = i;
    }
    var i;
    var len;
    revLookup["-".charCodeAt(0)] = 62;
    revLookup["_".charCodeAt(0)] = 63;
    function getLens(b64) {
      var len2 = b64.length;
      if (len2 % 4 > 0) {
        throw new Error("Invalid string. Length must be a multiple of 4");
      }
      var validLen = b64.indexOf("=");
      if (validLen === -1) validLen = len2;
      var placeHoldersLen = validLen === len2 ? 0 : 4 - validLen % 4;
      return [validLen, placeHoldersLen];
    }
    function byteLength(b64) {
      var lens = getLens(b64);
      var validLen = lens[0];
      var placeHoldersLen = lens[1];
      return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
    }
    function _byteLength(b64, validLen, placeHoldersLen) {
      return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
    }
    function toByteArray(b64) {
      var tmp;
      var lens = getLens(b64);
      var validLen = lens[0];
      var placeHoldersLen = lens[1];
      var arr = new Arr(_byteLength(b64, validLen, placeHoldersLen));
      var curByte = 0;
      var len2 = placeHoldersLen > 0 ? validLen - 4 : validLen;
      var i2;
      for (i2 = 0; i2 < len2; i2 += 4) {
        tmp = revLookup[b64.charCodeAt(i2)] << 18 | revLookup[b64.charCodeAt(i2 + 1)] << 12 | revLookup[b64.charCodeAt(i2 + 2)] << 6 | revLookup[b64.charCodeAt(i2 + 3)];
        arr[curByte++] = tmp >> 16 & 255;
        arr[curByte++] = tmp >> 8 & 255;
        arr[curByte++] = tmp & 255;
      }
      if (placeHoldersLen === 2) {
        tmp = revLookup[b64.charCodeAt(i2)] << 2 | revLookup[b64.charCodeAt(i2 + 1)] >> 4;
        arr[curByte++] = tmp & 255;
      }
      if (placeHoldersLen === 1) {
        tmp = revLookup[b64.charCodeAt(i2)] << 10 | revLookup[b64.charCodeAt(i2 + 1)] << 4 | revLookup[b64.charCodeAt(i2 + 2)] >> 2;
        arr[curByte++] = tmp >> 8 & 255;
        arr[curByte++] = tmp & 255;
      }
      return arr;
    }
    function tripletToBase64(num) {
      return lookup[num >> 18 & 63] + lookup[num >> 12 & 63] + lookup[num >> 6 & 63] + lookup[num & 63];
    }
    function encodeChunk(uint8, start, end) {
      var tmp;
      var output = [];
      for (var i2 = start; i2 < end; i2 += 3) {
        tmp = (uint8[i2] << 16 & 16711680) + (uint8[i2 + 1] << 8 & 65280) + (uint8[i2 + 2] & 255);
        output.push(tripletToBase64(tmp));
      }
      return output.join("");
    }
    function fromByteArray(uint8) {
      var tmp;
      var len2 = uint8.length;
      var extraBytes = len2 % 3;
      var parts = [];
      var maxChunkLength = 16383;
      for (var i2 = 0, len22 = len2 - extraBytes; i2 < len22; i2 += maxChunkLength) {
        parts.push(encodeChunk(uint8, i2, i2 + maxChunkLength > len22 ? len22 : i2 + maxChunkLength));
      }
      if (extraBytes === 1) {
        tmp = uint8[len2 - 1];
        parts.push(
          lookup[tmp >> 2] + lookup[tmp << 4 & 63] + "=="
        );
      } else if (extraBytes === 2) {
        tmp = (uint8[len2 - 2] << 8) + uint8[len2 - 1];
        parts.push(
          lookup[tmp >> 10] + lookup[tmp >> 4 & 63] + lookup[tmp << 2 & 63] + "="
        );
      }
      return parts.join("");
    }
  }
});

// node_modules/ieee754/index.js
var require_ieee754 = __commonJS({
  "node_modules/ieee754/index.js"(exports) {
    init_define_CSBOARD_GATEWAY_HOSTS();
    init_define_CSBOARD_GATEWAY_ROOT_JWK();
    exports.read = function(buffer, offset, isLE2, mLen, nBytes) {
      var e, m;
      var eLen = nBytes * 8 - mLen - 1;
      var eMax = (1 << eLen) - 1;
      var eBias = eMax >> 1;
      var nBits = -7;
      var i = isLE2 ? nBytes - 1 : 0;
      var d = isLE2 ? -1 : 1;
      var s = buffer[offset + i];
      i += d;
      e = s & (1 << -nBits) - 1;
      s >>= -nBits;
      nBits += eLen;
      for (; nBits > 0; e = e * 256 + buffer[offset + i], i += d, nBits -= 8) {
      }
      m = e & (1 << -nBits) - 1;
      e >>= -nBits;
      nBits += mLen;
      for (; nBits > 0; m = m * 256 + buffer[offset + i], i += d, nBits -= 8) {
      }
      if (e === 0) {
        e = 1 - eBias;
      } else if (e === eMax) {
        return m ? NaN : (s ? -1 : 1) * Infinity;
      } else {
        m = m + Math.pow(2, mLen);
        e = e - eBias;
      }
      return (s ? -1 : 1) * m * Math.pow(2, e - mLen);
    };
    exports.write = function(buffer, value, offset, isLE2, mLen, nBytes) {
      var e, m, c;
      var eLen = nBytes * 8 - mLen - 1;
      var eMax = (1 << eLen) - 1;
      var eBias = eMax >> 1;
      var rt = mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
      var i = isLE2 ? 0 : nBytes - 1;
      var d = isLE2 ? 1 : -1;
      var s = value < 0 || value === 0 && 1 / value < 0 ? 1 : 0;
      value = Math.abs(value);
      if (isNaN(value) || value === Infinity) {
        m = isNaN(value) ? 1 : 0;
        e = eMax;
      } else {
        e = Math.floor(Math.log(value) / Math.LN2);
        if (value * (c = Math.pow(2, -e)) < 1) {
          e--;
          c *= 2;
        }
        if (e + eBias >= 1) {
          value += rt / c;
        } else {
          value += rt * Math.pow(2, 1 - eBias);
        }
        if (value * c >= 2) {
          e++;
          c /= 2;
        }
        if (e + eBias >= eMax) {
          m = 0;
          e = eMax;
        } else if (e + eBias >= 1) {
          m = (value * c - 1) * Math.pow(2, mLen);
          e = e + eBias;
        } else {
          m = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen);
          e = 0;
        }
      }
      for (; mLen >= 8; buffer[offset + i] = m & 255, i += d, m /= 256, mLen -= 8) {
      }
      e = e << mLen | m;
      eLen += mLen;
      for (; eLen > 0; buffer[offset + i] = e & 255, i += d, e /= 256, eLen -= 8) {
      }
      buffer[offset + i - d] |= s * 128;
    };
  }
});

// node_modules/buffer/index.js
var require_buffer = __commonJS({
  "node_modules/buffer/index.js"(exports) {
    "use strict";
    init_define_CSBOARD_GATEWAY_HOSTS();
    init_define_CSBOARD_GATEWAY_ROOT_JWK();
    var base64 = require_base64_js();
    var ieee754 = require_ieee754();
    var customInspectSymbol = typeof Symbol === "function" && typeof Symbol["for"] === "function" ? Symbol["for"]("nodejs.util.inspect.custom") : null;
    exports.Buffer = Buffer5;
    exports.SlowBuffer = SlowBuffer;
    exports.INSPECT_MAX_BYTES = 50;
    var K_MAX_LENGTH = 2147483647;
    exports.kMaxLength = K_MAX_LENGTH;
    Buffer5.TYPED_ARRAY_SUPPORT = typedArraySupport();
    if (!Buffer5.TYPED_ARRAY_SUPPORT && typeof console !== "undefined" && typeof console.error === "function") {
      console.error(
        "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
      );
    }
    function typedArraySupport() {
      try {
        const arr = new Uint8Array(1);
        const proto = { foo: function() {
          return 42;
        } };
        Object.setPrototypeOf(proto, Uint8Array.prototype);
        Object.setPrototypeOf(arr, proto);
        return arr.foo() === 42;
      } catch (e) {
        return false;
      }
    }
    Object.defineProperty(Buffer5.prototype, "parent", {
      enumerable: true,
      get: function() {
        if (!Buffer5.isBuffer(this)) return void 0;
        return this.buffer;
      }
    });
    Object.defineProperty(Buffer5.prototype, "offset", {
      enumerable: true,
      get: function() {
        if (!Buffer5.isBuffer(this)) return void 0;
        return this.byteOffset;
      }
    });
    function createBuffer(length) {
      if (length > K_MAX_LENGTH) {
        throw new RangeError('The value "' + length + '" is invalid for option "size"');
      }
      const buf = new Uint8Array(length);
      Object.setPrototypeOf(buf, Buffer5.prototype);
      return buf;
    }
    function Buffer5(arg, encodingOrOffset, length) {
      if (typeof arg === "number") {
        if (typeof encodingOrOffset === "string") {
          throw new TypeError(
            'The "string" argument must be of type string. Received type number'
          );
        }
        return allocUnsafe(arg);
      }
      return from(arg, encodingOrOffset, length);
    }
    Buffer5.poolSize = 8192;
    function from(value, encodingOrOffset, length) {
      if (typeof value === "string") {
        return fromString(value, encodingOrOffset);
      }
      if (ArrayBuffer.isView(value)) {
        return fromArrayView(value);
      }
      if (value == null) {
        throw new TypeError(
          "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
        );
      }
      if (isInstance(value, ArrayBuffer) || value && isInstance(value.buffer, ArrayBuffer)) {
        return fromArrayBuffer(value, encodingOrOffset, length);
      }
      if (typeof SharedArrayBuffer !== "undefined" && (isInstance(value, SharedArrayBuffer) || value && isInstance(value.buffer, SharedArrayBuffer))) {
        return fromArrayBuffer(value, encodingOrOffset, length);
      }
      if (typeof value === "number") {
        throw new TypeError(
          'The "value" argument must not be of type number. Received type number'
        );
      }
      const valueOf = value.valueOf && value.valueOf();
      if (valueOf != null && valueOf !== value) {
        return Buffer5.from(valueOf, encodingOrOffset, length);
      }
      const b = fromObject(value);
      if (b) return b;
      if (typeof Symbol !== "undefined" && Symbol.toPrimitive != null && typeof value[Symbol.toPrimitive] === "function") {
        return Buffer5.from(value[Symbol.toPrimitive]("string"), encodingOrOffset, length);
      }
      throw new TypeError(
        "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value
      );
    }
    Buffer5.from = function(value, encodingOrOffset, length) {
      return from(value, encodingOrOffset, length);
    };
    Object.setPrototypeOf(Buffer5.prototype, Uint8Array.prototype);
    Object.setPrototypeOf(Buffer5, Uint8Array);
    function assertSize(size) {
      if (typeof size !== "number") {
        throw new TypeError('"size" argument must be of type number');
      } else if (size < 0) {
        throw new RangeError('The value "' + size + '" is invalid for option "size"');
      }
    }
    function alloc(size, fill, encoding) {
      assertSize(size);
      if (size <= 0) {
        return createBuffer(size);
      }
      if (fill !== void 0) {
        return typeof encoding === "string" ? createBuffer(size).fill(fill, encoding) : createBuffer(size).fill(fill);
      }
      return createBuffer(size);
    }
    Buffer5.alloc = function(size, fill, encoding) {
      return alloc(size, fill, encoding);
    };
    function allocUnsafe(size) {
      assertSize(size);
      return createBuffer(size < 0 ? 0 : checked(size) | 0);
    }
    Buffer5.allocUnsafe = function(size) {
      return allocUnsafe(size);
    };
    Buffer5.allocUnsafeSlow = function(size) {
      return allocUnsafe(size);
    };
    function fromString(string, encoding) {
      if (typeof encoding !== "string" || encoding === "") {
        encoding = "utf8";
      }
      if (!Buffer5.isEncoding(encoding)) {
        throw new TypeError("Unknown encoding: " + encoding);
      }
      const length = byteLength(string, encoding) | 0;
      let buf = createBuffer(length);
      const actual = buf.write(string, encoding);
      if (actual !== length) {
        buf = buf.slice(0, actual);
      }
      return buf;
    }
    function fromArrayLike(array) {
      const length = array.length < 0 ? 0 : checked(array.length) | 0;
      const buf = createBuffer(length);
      for (let i = 0; i < length; i += 1) {
        buf[i] = array[i] & 255;
      }
      return buf;
    }
    function fromArrayView(arrayView) {
      if (isInstance(arrayView, Uint8Array)) {
        const copy = new Uint8Array(arrayView);
        return fromArrayBuffer(copy.buffer, copy.byteOffset, copy.byteLength);
      }
      return fromArrayLike(arrayView);
    }
    function fromArrayBuffer(array, byteOffset, length) {
      if (byteOffset < 0 || array.byteLength < byteOffset) {
        throw new RangeError('"offset" is outside of buffer bounds');
      }
      if (array.byteLength < byteOffset + (length || 0)) {
        throw new RangeError('"length" is outside of buffer bounds');
      }
      let buf;
      if (byteOffset === void 0 && length === void 0) {
        buf = new Uint8Array(array);
      } else if (length === void 0) {
        buf = new Uint8Array(array, byteOffset);
      } else {
        buf = new Uint8Array(array, byteOffset, length);
      }
      Object.setPrototypeOf(buf, Buffer5.prototype);
      return buf;
    }
    function fromObject(obj) {
      if (Buffer5.isBuffer(obj)) {
        const len = checked(obj.length) | 0;
        const buf = createBuffer(len);
        if (buf.length === 0) {
          return buf;
        }
        obj.copy(buf, 0, 0, len);
        return buf;
      }
      if (obj.length !== void 0) {
        if (typeof obj.length !== "number" || numberIsNaN(obj.length)) {
          return createBuffer(0);
        }
        return fromArrayLike(obj);
      }
      if (obj.type === "Buffer" && Array.isArray(obj.data)) {
        return fromArrayLike(obj.data);
      }
    }
    function checked(length) {
      if (length >= K_MAX_LENGTH) {
        throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + K_MAX_LENGTH.toString(16) + " bytes");
      }
      return length | 0;
    }
    function SlowBuffer(length) {
      if (+length != length) {
        length = 0;
      }
      return Buffer5.alloc(+length);
    }
    Buffer5.isBuffer = function isBuffer(b) {
      return b != null && b._isBuffer === true && b !== Buffer5.prototype;
    };
    Buffer5.compare = function compare(a, b) {
      if (isInstance(a, Uint8Array)) a = Buffer5.from(a, a.offset, a.byteLength);
      if (isInstance(b, Uint8Array)) b = Buffer5.from(b, b.offset, b.byteLength);
      if (!Buffer5.isBuffer(a) || !Buffer5.isBuffer(b)) {
        throw new TypeError(
          'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
        );
      }
      if (a === b) return 0;
      let x = a.length;
      let y = b.length;
      for (let i = 0, len = Math.min(x, y); i < len; ++i) {
        if (a[i] !== b[i]) {
          x = a[i];
          y = b[i];
          break;
        }
      }
      if (x < y) return -1;
      if (y < x) return 1;
      return 0;
    };
    Buffer5.isEncoding = function isEncoding(encoding) {
      switch (String(encoding).toLowerCase()) {
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "latin1":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return true;
        default:
          return false;
      }
    };
    Buffer5.concat = function concat2(list, length) {
      if (!Array.isArray(list)) {
        throw new TypeError('"list" argument must be an Array of Buffers');
      }
      if (list.length === 0) {
        return Buffer5.alloc(0);
      }
      let i;
      if (length === void 0) {
        length = 0;
        for (i = 0; i < list.length; ++i) {
          length += list[i].length;
        }
      }
      const buffer = Buffer5.allocUnsafe(length);
      let pos = 0;
      for (i = 0; i < list.length; ++i) {
        let buf = list[i];
        if (isInstance(buf, Uint8Array)) {
          if (pos + buf.length > buffer.length) {
            if (!Buffer5.isBuffer(buf)) buf = Buffer5.from(buf);
            buf.copy(buffer, pos);
          } else {
            Uint8Array.prototype.set.call(
              buffer,
              buf,
              pos
            );
          }
        } else if (!Buffer5.isBuffer(buf)) {
          throw new TypeError('"list" argument must be an Array of Buffers');
        } else {
          buf.copy(buffer, pos);
        }
        pos += buf.length;
      }
      return buffer;
    };
    function byteLength(string, encoding) {
      if (Buffer5.isBuffer(string)) {
        return string.length;
      }
      if (ArrayBuffer.isView(string) || isInstance(string, ArrayBuffer)) {
        return string.byteLength;
      }
      if (typeof string !== "string") {
        throw new TypeError(
          'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof string
        );
      }
      const len = string.length;
      const mustMatch = arguments.length > 2 && arguments[2] === true;
      if (!mustMatch && len === 0) return 0;
      let loweredCase = false;
      for (; ; ) {
        switch (encoding) {
          case "ascii":
          case "latin1":
          case "binary":
            return len;
          case "utf8":
          case "utf-8":
            return utf8ToBytes(string).length;
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return len * 2;
          case "hex":
            return len >>> 1;
          case "base64":
            return base64ToBytes(string).length;
          default:
            if (loweredCase) {
              return mustMatch ? -1 : utf8ToBytes(string).length;
            }
            encoding = ("" + encoding).toLowerCase();
            loweredCase = true;
        }
      }
    }
    Buffer5.byteLength = byteLength;
    function slowToString(encoding, start, end) {
      let loweredCase = false;
      if (start === void 0 || start < 0) {
        start = 0;
      }
      if (start > this.length) {
        return "";
      }
      if (end === void 0 || end > this.length) {
        end = this.length;
      }
      if (end <= 0) {
        return "";
      }
      end >>>= 0;
      start >>>= 0;
      if (end <= start) {
        return "";
      }
      if (!encoding) encoding = "utf8";
      while (true) {
        switch (encoding) {
          case "hex":
            return hexSlice(this, start, end);
          case "utf8":
          case "utf-8":
            return utf8Slice(this, start, end);
          case "ascii":
            return asciiSlice(this, start, end);
          case "latin1":
          case "binary":
            return latin1Slice(this, start, end);
          case "base64":
            return base64Slice(this, start, end);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return utf16leSlice(this, start, end);
          default:
            if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
            encoding = (encoding + "").toLowerCase();
            loweredCase = true;
        }
      }
    }
    Buffer5.prototype._isBuffer = true;
    function swap(b, n, m) {
      const i = b[n];
      b[n] = b[m];
      b[m] = i;
    }
    Buffer5.prototype.swap16 = function swap16() {
      const len = this.length;
      if (len % 2 !== 0) {
        throw new RangeError("Buffer size must be a multiple of 16-bits");
      }
      for (let i = 0; i < len; i += 2) {
        swap(this, i, i + 1);
      }
      return this;
    };
    Buffer5.prototype.swap32 = function swap32() {
      const len = this.length;
      if (len % 4 !== 0) {
        throw new RangeError("Buffer size must be a multiple of 32-bits");
      }
      for (let i = 0; i < len; i += 4) {
        swap(this, i, i + 3);
        swap(this, i + 1, i + 2);
      }
      return this;
    };
    Buffer5.prototype.swap64 = function swap64() {
      const len = this.length;
      if (len % 8 !== 0) {
        throw new RangeError("Buffer size must be a multiple of 64-bits");
      }
      for (let i = 0; i < len; i += 8) {
        swap(this, i, i + 7);
        swap(this, i + 1, i + 6);
        swap(this, i + 2, i + 5);
        swap(this, i + 3, i + 4);
      }
      return this;
    };
    Buffer5.prototype.toString = function toString() {
      const length = this.length;
      if (length === 0) return "";
      if (arguments.length === 0) return utf8Slice(this, 0, length);
      return slowToString.apply(this, arguments);
    };
    Buffer5.prototype.toLocaleString = Buffer5.prototype.toString;
    Buffer5.prototype.equals = function equals(b) {
      if (!Buffer5.isBuffer(b)) throw new TypeError("Argument must be a Buffer");
      if (this === b) return true;
      return Buffer5.compare(this, b) === 0;
    };
    Buffer5.prototype.inspect = function inspect() {
      let str = "";
      const max = exports.INSPECT_MAX_BYTES;
      str = this.toString("hex", 0, max).replace(/(.{2})/g, "$1 ").trim();
      if (this.length > max) str += " ... ";
      return "<Buffer " + str + ">";
    };
    if (customInspectSymbol) {
      Buffer5.prototype[customInspectSymbol] = Buffer5.prototype.inspect;
    }
    Buffer5.prototype.compare = function compare(target, start, end, thisStart, thisEnd) {
      if (isInstance(target, Uint8Array)) {
        target = Buffer5.from(target, target.offset, target.byteLength);
      }
      if (!Buffer5.isBuffer(target)) {
        throw new TypeError(
          'The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof target
        );
      }
      if (start === void 0) {
        start = 0;
      }
      if (end === void 0) {
        end = target ? target.length : 0;
      }
      if (thisStart === void 0) {
        thisStart = 0;
      }
      if (thisEnd === void 0) {
        thisEnd = this.length;
      }
      if (start < 0 || end > target.length || thisStart < 0 || thisEnd > this.length) {
        throw new RangeError("out of range index");
      }
      if (thisStart >= thisEnd && start >= end) {
        return 0;
      }
      if (thisStart >= thisEnd) {
        return -1;
      }
      if (start >= end) {
        return 1;
      }
      start >>>= 0;
      end >>>= 0;
      thisStart >>>= 0;
      thisEnd >>>= 0;
      if (this === target) return 0;
      let x = thisEnd - thisStart;
      let y = end - start;
      const len = Math.min(x, y);
      const thisCopy = this.slice(thisStart, thisEnd);
      const targetCopy = target.slice(start, end);
      for (let i = 0; i < len; ++i) {
        if (thisCopy[i] !== targetCopy[i]) {
          x = thisCopy[i];
          y = targetCopy[i];
          break;
        }
      }
      if (x < y) return -1;
      if (y < x) return 1;
      return 0;
    };
    function bidirectionalIndexOf(buffer, val, byteOffset, encoding, dir) {
      if (buffer.length === 0) return -1;
      if (typeof byteOffset === "string") {
        encoding = byteOffset;
        byteOffset = 0;
      } else if (byteOffset > 2147483647) {
        byteOffset = 2147483647;
      } else if (byteOffset < -2147483648) {
        byteOffset = -2147483648;
      }
      byteOffset = +byteOffset;
      if (numberIsNaN(byteOffset)) {
        byteOffset = dir ? 0 : buffer.length - 1;
      }
      if (byteOffset < 0) byteOffset = buffer.length + byteOffset;
      if (byteOffset >= buffer.length) {
        if (dir) return -1;
        else byteOffset = buffer.length - 1;
      } else if (byteOffset < 0) {
        if (dir) byteOffset = 0;
        else return -1;
      }
      if (typeof val === "string") {
        val = Buffer5.from(val, encoding);
      }
      if (Buffer5.isBuffer(val)) {
        if (val.length === 0) {
          return -1;
        }
        return arrayIndexOf(buffer, val, byteOffset, encoding, dir);
      } else if (typeof val === "number") {
        val = val & 255;
        if (typeof Uint8Array.prototype.indexOf === "function") {
          if (dir) {
            return Uint8Array.prototype.indexOf.call(buffer, val, byteOffset);
          } else {
            return Uint8Array.prototype.lastIndexOf.call(buffer, val, byteOffset);
          }
        }
        return arrayIndexOf(buffer, [val], byteOffset, encoding, dir);
      }
      throw new TypeError("val must be string, number or Buffer");
    }
    function arrayIndexOf(arr, val, byteOffset, encoding, dir) {
      let indexSize = 1;
      let arrLength = arr.length;
      let valLength = val.length;
      if (encoding !== void 0) {
        encoding = String(encoding).toLowerCase();
        if (encoding === "ucs2" || encoding === "ucs-2" || encoding === "utf16le" || encoding === "utf-16le") {
          if (arr.length < 2 || val.length < 2) {
            return -1;
          }
          indexSize = 2;
          arrLength /= 2;
          valLength /= 2;
          byteOffset /= 2;
        }
      }
      function read(buf, i2) {
        if (indexSize === 1) {
          return buf[i2];
        } else {
          return buf.readUInt16BE(i2 * indexSize);
        }
      }
      let i;
      if (dir) {
        let foundIndex = -1;
        for (i = byteOffset; i < arrLength; i++) {
          if (read(arr, i) === read(val, foundIndex === -1 ? 0 : i - foundIndex)) {
            if (foundIndex === -1) foundIndex = i;
            if (i - foundIndex + 1 === valLength) return foundIndex * indexSize;
          } else {
            if (foundIndex !== -1) i -= i - foundIndex;
            foundIndex = -1;
          }
        }
      } else {
        if (byteOffset + valLength > arrLength) byteOffset = arrLength - valLength;
        for (i = byteOffset; i >= 0; i--) {
          let found = true;
          for (let j = 0; j < valLength; j++) {
            if (read(arr, i + j) !== read(val, j)) {
              found = false;
              break;
            }
          }
          if (found) return i;
        }
      }
      return -1;
    }
    Buffer5.prototype.includes = function includes(val, byteOffset, encoding) {
      return this.indexOf(val, byteOffset, encoding) !== -1;
    };
    Buffer5.prototype.indexOf = function indexOf(val, byteOffset, encoding) {
      return bidirectionalIndexOf(this, val, byteOffset, encoding, true);
    };
    Buffer5.prototype.lastIndexOf = function lastIndexOf(val, byteOffset, encoding) {
      return bidirectionalIndexOf(this, val, byteOffset, encoding, false);
    };
    function hexWrite(buf, string, offset, length) {
      offset = Number(offset) || 0;
      const remaining = buf.length - offset;
      if (!length) {
        length = remaining;
      } else {
        length = Number(length);
        if (length > remaining) {
          length = remaining;
        }
      }
      const strLen = string.length;
      if (length > strLen / 2) {
        length = strLen / 2;
      }
      let i;
      for (i = 0; i < length; ++i) {
        const parsed = parseInt(string.substr(i * 2, 2), 16);
        if (numberIsNaN(parsed)) return i;
        buf[offset + i] = parsed;
      }
      return i;
    }
    function utf8Write(buf, string, offset, length) {
      return blitBuffer(utf8ToBytes(string, buf.length - offset), buf, offset, length);
    }
    function asciiWrite(buf, string, offset, length) {
      return blitBuffer(asciiToBytes(string), buf, offset, length);
    }
    function base64Write(buf, string, offset, length) {
      return blitBuffer(base64ToBytes(string), buf, offset, length);
    }
    function ucs2Write(buf, string, offset, length) {
      return blitBuffer(utf16leToBytes(string, buf.length - offset), buf, offset, length);
    }
    Buffer5.prototype.write = function write(string, offset, length, encoding) {
      if (offset === void 0) {
        encoding = "utf8";
        length = this.length;
        offset = 0;
      } else if (length === void 0 && typeof offset === "string") {
        encoding = offset;
        length = this.length;
        offset = 0;
      } else if (isFinite(offset)) {
        offset = offset >>> 0;
        if (isFinite(length)) {
          length = length >>> 0;
          if (encoding === void 0) encoding = "utf8";
        } else {
          encoding = length;
          length = void 0;
        }
      } else {
        throw new Error(
          "Buffer.write(string, encoding, offset[, length]) is no longer supported"
        );
      }
      const remaining = this.length - offset;
      if (length === void 0 || length > remaining) length = remaining;
      if (string.length > 0 && (length < 0 || offset < 0) || offset > this.length) {
        throw new RangeError("Attempt to write outside buffer bounds");
      }
      if (!encoding) encoding = "utf8";
      let loweredCase = false;
      for (; ; ) {
        switch (encoding) {
          case "hex":
            return hexWrite(this, string, offset, length);
          case "utf8":
          case "utf-8":
            return utf8Write(this, string, offset, length);
          case "ascii":
          case "latin1":
          case "binary":
            return asciiWrite(this, string, offset, length);
          case "base64":
            return base64Write(this, string, offset, length);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return ucs2Write(this, string, offset, length);
          default:
            if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
            encoding = ("" + encoding).toLowerCase();
            loweredCase = true;
        }
      }
    };
    Buffer5.prototype.toJSON = function toJSON() {
      return {
        type: "Buffer",
        data: Array.prototype.slice.call(this._arr || this, 0)
      };
    };
    function base64Slice(buf, start, end) {
      if (start === 0 && end === buf.length) {
        return base64.fromByteArray(buf);
      } else {
        return base64.fromByteArray(buf.slice(start, end));
      }
    }
    function utf8Slice(buf, start, end) {
      end = Math.min(buf.length, end);
      const res = [];
      let i = start;
      while (i < end) {
        const firstByte = buf[i];
        let codePoint = null;
        let bytesPerSequence = firstByte > 239 ? 4 : firstByte > 223 ? 3 : firstByte > 191 ? 2 : 1;
        if (i + bytesPerSequence <= end) {
          let secondByte, thirdByte, fourthByte, tempCodePoint;
          switch (bytesPerSequence) {
            case 1:
              if (firstByte < 128) {
                codePoint = firstByte;
              }
              break;
            case 2:
              secondByte = buf[i + 1];
              if ((secondByte & 192) === 128) {
                tempCodePoint = (firstByte & 31) << 6 | secondByte & 63;
                if (tempCodePoint > 127) {
                  codePoint = tempCodePoint;
                }
              }
              break;
            case 3:
              secondByte = buf[i + 1];
              thirdByte = buf[i + 2];
              if ((secondByte & 192) === 128 && (thirdByte & 192) === 128) {
                tempCodePoint = (firstByte & 15) << 12 | (secondByte & 63) << 6 | thirdByte & 63;
                if (tempCodePoint > 2047 && (tempCodePoint < 55296 || tempCodePoint > 57343)) {
                  codePoint = tempCodePoint;
                }
              }
              break;
            case 4:
              secondByte = buf[i + 1];
              thirdByte = buf[i + 2];
              fourthByte = buf[i + 3];
              if ((secondByte & 192) === 128 && (thirdByte & 192) === 128 && (fourthByte & 192) === 128) {
                tempCodePoint = (firstByte & 15) << 18 | (secondByte & 63) << 12 | (thirdByte & 63) << 6 | fourthByte & 63;
                if (tempCodePoint > 65535 && tempCodePoint < 1114112) {
                  codePoint = tempCodePoint;
                }
              }
          }
        }
        if (codePoint === null) {
          codePoint = 65533;
          bytesPerSequence = 1;
        } else if (codePoint > 65535) {
          codePoint -= 65536;
          res.push(codePoint >>> 10 & 1023 | 55296);
          codePoint = 56320 | codePoint & 1023;
        }
        res.push(codePoint);
        i += bytesPerSequence;
      }
      return decodeCodePointsArray(res);
    }
    var MAX_ARGUMENTS_LENGTH = 4096;
    function decodeCodePointsArray(codePoints) {
      const len = codePoints.length;
      if (len <= MAX_ARGUMENTS_LENGTH) {
        return String.fromCharCode.apply(String, codePoints);
      }
      let res = "";
      let i = 0;
      while (i < len) {
        res += String.fromCharCode.apply(
          String,
          codePoints.slice(i, i += MAX_ARGUMENTS_LENGTH)
        );
      }
      return res;
    }
    function asciiSlice(buf, start, end) {
      let ret = "";
      end = Math.min(buf.length, end);
      for (let i = start; i < end; ++i) {
        ret += String.fromCharCode(buf[i] & 127);
      }
      return ret;
    }
    function latin1Slice(buf, start, end) {
      let ret = "";
      end = Math.min(buf.length, end);
      for (let i = start; i < end; ++i) {
        ret += String.fromCharCode(buf[i]);
      }
      return ret;
    }
    function hexSlice(buf, start, end) {
      const len = buf.length;
      if (!start || start < 0) start = 0;
      if (!end || end < 0 || end > len) end = len;
      let out = "";
      for (let i = start; i < end; ++i) {
        out += hexSliceLookupTable[buf[i]];
      }
      return out;
    }
    function utf16leSlice(buf, start, end) {
      const bytes = buf.slice(start, end);
      let res = "";
      for (let i = 0; i < bytes.length - 1; i += 2) {
        res += String.fromCharCode(bytes[i] + bytes[i + 1] * 256);
      }
      return res;
    }
    Buffer5.prototype.slice = function slice(start, end) {
      const len = this.length;
      start = ~~start;
      end = end === void 0 ? len : ~~end;
      if (start < 0) {
        start += len;
        if (start < 0) start = 0;
      } else if (start > len) {
        start = len;
      }
      if (end < 0) {
        end += len;
        if (end < 0) end = 0;
      } else if (end > len) {
        end = len;
      }
      if (end < start) end = start;
      const newBuf = this.subarray(start, end);
      Object.setPrototypeOf(newBuf, Buffer5.prototype);
      return newBuf;
    };
    function checkOffset(offset, ext, length) {
      if (offset % 1 !== 0 || offset < 0) throw new RangeError("offset is not uint");
      if (offset + ext > length) throw new RangeError("Trying to access beyond buffer length");
    }
    Buffer5.prototype.readUintLE = Buffer5.prototype.readUIntLE = function readUIntLE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) checkOffset(offset, byteLength2, this.length);
      let val = this[offset];
      let mul = 1;
      let i = 0;
      while (++i < byteLength2 && (mul *= 256)) {
        val += this[offset + i] * mul;
      }
      return val;
    };
    Buffer5.prototype.readUintBE = Buffer5.prototype.readUIntBE = function readUIntBE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) {
        checkOffset(offset, byteLength2, this.length);
      }
      let val = this[offset + --byteLength2];
      let mul = 1;
      while (byteLength2 > 0 && (mul *= 256)) {
        val += this[offset + --byteLength2] * mul;
      }
      return val;
    };
    Buffer5.prototype.readUint8 = Buffer5.prototype.readUInt8 = function readUInt8(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 1, this.length);
      return this[offset];
    };
    Buffer5.prototype.readUint16LE = Buffer5.prototype.readUInt16LE = function readUInt16LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      return this[offset] | this[offset + 1] << 8;
    };
    Buffer5.prototype.readUint16BE = Buffer5.prototype.readUInt16BE = function readUInt16BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      return this[offset] << 8 | this[offset + 1];
    };
    Buffer5.prototype.readUint32LE = Buffer5.prototype.readUInt32LE = function readUInt32LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return (this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16) + this[offset + 3] * 16777216;
    };
    Buffer5.prototype.readUint32BE = Buffer5.prototype.readUInt32BE = function readUInt32BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return this[offset] * 16777216 + (this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3]);
    };
    Buffer5.prototype.readBigUInt64LE = defineBigIntMethod(function readBigUInt64LE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const lo = first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24;
      const hi = this[++offset] + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + last * 2 ** 24;
      return BigInt(lo) + (BigInt(hi) << BigInt(32));
    });
    Buffer5.prototype.readBigUInt64BE = defineBigIntMethod(function readBigUInt64BE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const hi = first * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
      const lo = this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last;
      return (BigInt(hi) << BigInt(32)) + BigInt(lo);
    });
    Buffer5.prototype.readIntLE = function readIntLE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) checkOffset(offset, byteLength2, this.length);
      let val = this[offset];
      let mul = 1;
      let i = 0;
      while (++i < byteLength2 && (mul *= 256)) {
        val += this[offset + i] * mul;
      }
      mul *= 128;
      if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
      return val;
    };
    Buffer5.prototype.readIntBE = function readIntBE(offset, byteLength2, noAssert) {
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) checkOffset(offset, byteLength2, this.length);
      let i = byteLength2;
      let mul = 1;
      let val = this[offset + --i];
      while (i > 0 && (mul *= 256)) {
        val += this[offset + --i] * mul;
      }
      mul *= 128;
      if (val >= mul) val -= Math.pow(2, 8 * byteLength2);
      return val;
    };
    Buffer5.prototype.readInt8 = function readInt8(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 1, this.length);
      if (!(this[offset] & 128)) return this[offset];
      return (255 - this[offset] + 1) * -1;
    };
    Buffer5.prototype.readInt16LE = function readInt16LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      const val = this[offset] | this[offset + 1] << 8;
      return val & 32768 ? val | 4294901760 : val;
    };
    Buffer5.prototype.readInt16BE = function readInt16BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 2, this.length);
      const val = this[offset + 1] | this[offset] << 8;
      return val & 32768 ? val | 4294901760 : val;
    };
    Buffer5.prototype.readInt32LE = function readInt32LE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16 | this[offset + 3] << 24;
    };
    Buffer5.prototype.readInt32BE = function readInt32BE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return this[offset] << 24 | this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3];
    };
    Buffer5.prototype.readBigInt64LE = defineBigIntMethod(function readBigInt64LE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const val = this[offset + 4] + this[offset + 5] * 2 ** 8 + this[offset + 6] * 2 ** 16 + (last << 24);
      return (BigInt(val) << BigInt(32)) + BigInt(first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24);
    });
    Buffer5.prototype.readBigInt64BE = defineBigIntMethod(function readBigInt64BE(offset) {
      offset = offset >>> 0;
      validateNumber(offset, "offset");
      const first = this[offset];
      const last = this[offset + 7];
      if (first === void 0 || last === void 0) {
        boundsError(offset, this.length - 8);
      }
      const val = (first << 24) + // Overflow
      this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
      return (BigInt(val) << BigInt(32)) + BigInt(this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last);
    });
    Buffer5.prototype.readFloatLE = function readFloatLE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return ieee754.read(this, offset, true, 23, 4);
    };
    Buffer5.prototype.readFloatBE = function readFloatBE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 4, this.length);
      return ieee754.read(this, offset, false, 23, 4);
    };
    Buffer5.prototype.readDoubleLE = function readDoubleLE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 8, this.length);
      return ieee754.read(this, offset, true, 52, 8);
    };
    Buffer5.prototype.readDoubleBE = function readDoubleBE(offset, noAssert) {
      offset = offset >>> 0;
      if (!noAssert) checkOffset(offset, 8, this.length);
      return ieee754.read(this, offset, false, 52, 8);
    };
    function checkInt(buf, value, offset, ext, max, min) {
      if (!Buffer5.isBuffer(buf)) throw new TypeError('"buffer" argument must be a Buffer instance');
      if (value > max || value < min) throw new RangeError('"value" argument is out of bounds');
      if (offset + ext > buf.length) throw new RangeError("Index out of range");
    }
    Buffer5.prototype.writeUintLE = Buffer5.prototype.writeUIntLE = function writeUIntLE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) {
        const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
        checkInt(this, value, offset, byteLength2, maxBytes, 0);
      }
      let mul = 1;
      let i = 0;
      this[offset] = value & 255;
      while (++i < byteLength2 && (mul *= 256)) {
        this[offset + i] = value / mul & 255;
      }
      return offset + byteLength2;
    };
    Buffer5.prototype.writeUintBE = Buffer5.prototype.writeUIntBE = function writeUIntBE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      byteLength2 = byteLength2 >>> 0;
      if (!noAssert) {
        const maxBytes = Math.pow(2, 8 * byteLength2) - 1;
        checkInt(this, value, offset, byteLength2, maxBytes, 0);
      }
      let i = byteLength2 - 1;
      let mul = 1;
      this[offset + i] = value & 255;
      while (--i >= 0 && (mul *= 256)) {
        this[offset + i] = value / mul & 255;
      }
      return offset + byteLength2;
    };
    Buffer5.prototype.writeUint8 = Buffer5.prototype.writeUInt8 = function writeUInt8(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 1, 255, 0);
      this[offset] = value & 255;
      return offset + 1;
    };
    Buffer5.prototype.writeUint16LE = Buffer5.prototype.writeUInt16LE = function writeUInt16LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
      this[offset] = value & 255;
      this[offset + 1] = value >>> 8;
      return offset + 2;
    };
    Buffer5.prototype.writeUint16BE = Buffer5.prototype.writeUInt16BE = function writeUInt16BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
      this[offset] = value >>> 8;
      this[offset + 1] = value & 255;
      return offset + 2;
    };
    Buffer5.prototype.writeUint32LE = Buffer5.prototype.writeUInt32LE = function writeUInt32LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
      this[offset + 3] = value >>> 24;
      this[offset + 2] = value >>> 16;
      this[offset + 1] = value >>> 8;
      this[offset] = value & 255;
      return offset + 4;
    };
    Buffer5.prototype.writeUint32BE = Buffer5.prototype.writeUInt32BE = function writeUInt32BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
      this[offset] = value >>> 24;
      this[offset + 1] = value >>> 16;
      this[offset + 2] = value >>> 8;
      this[offset + 3] = value & 255;
      return offset + 4;
    };
    function wrtBigUInt64LE(buf, value, offset, min, max) {
      checkIntBI(value, min, max, buf, offset, 7);
      let lo = Number(value & BigInt(4294967295));
      buf[offset++] = lo;
      lo = lo >> 8;
      buf[offset++] = lo;
      lo = lo >> 8;
      buf[offset++] = lo;
      lo = lo >> 8;
      buf[offset++] = lo;
      let hi = Number(value >> BigInt(32) & BigInt(4294967295));
      buf[offset++] = hi;
      hi = hi >> 8;
      buf[offset++] = hi;
      hi = hi >> 8;
      buf[offset++] = hi;
      hi = hi >> 8;
      buf[offset++] = hi;
      return offset;
    }
    function wrtBigUInt64BE(buf, value, offset, min, max) {
      checkIntBI(value, min, max, buf, offset, 7);
      let lo = Number(value & BigInt(4294967295));
      buf[offset + 7] = lo;
      lo = lo >> 8;
      buf[offset + 6] = lo;
      lo = lo >> 8;
      buf[offset + 5] = lo;
      lo = lo >> 8;
      buf[offset + 4] = lo;
      let hi = Number(value >> BigInt(32) & BigInt(4294967295));
      buf[offset + 3] = hi;
      hi = hi >> 8;
      buf[offset + 2] = hi;
      hi = hi >> 8;
      buf[offset + 1] = hi;
      hi = hi >> 8;
      buf[offset] = hi;
      return offset + 8;
    }
    Buffer5.prototype.writeBigUInt64LE = defineBigIntMethod(function writeBigUInt64LE(value, offset = 0) {
      return wrtBigUInt64LE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
    });
    Buffer5.prototype.writeBigUInt64BE = defineBigIntMethod(function writeBigUInt64BE(value, offset = 0) {
      return wrtBigUInt64BE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
    });
    Buffer5.prototype.writeIntLE = function writeIntLE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        const limit = Math.pow(2, 8 * byteLength2 - 1);
        checkInt(this, value, offset, byteLength2, limit - 1, -limit);
      }
      let i = 0;
      let mul = 1;
      let sub = 0;
      this[offset] = value & 255;
      while (++i < byteLength2 && (mul *= 256)) {
        if (value < 0 && sub === 0 && this[offset + i - 1] !== 0) {
          sub = 1;
        }
        this[offset + i] = (value / mul >> 0) - sub & 255;
      }
      return offset + byteLength2;
    };
    Buffer5.prototype.writeIntBE = function writeIntBE(value, offset, byteLength2, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        const limit = Math.pow(2, 8 * byteLength2 - 1);
        checkInt(this, value, offset, byteLength2, limit - 1, -limit);
      }
      let i = byteLength2 - 1;
      let mul = 1;
      let sub = 0;
      this[offset + i] = value & 255;
      while (--i >= 0 && (mul *= 256)) {
        if (value < 0 && sub === 0 && this[offset + i + 1] !== 0) {
          sub = 1;
        }
        this[offset + i] = (value / mul >> 0) - sub & 255;
      }
      return offset + byteLength2;
    };
    Buffer5.prototype.writeInt8 = function writeInt8(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 1, 127, -128);
      if (value < 0) value = 255 + value + 1;
      this[offset] = value & 255;
      return offset + 1;
    };
    Buffer5.prototype.writeInt16LE = function writeInt16LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
      this[offset] = value & 255;
      this[offset + 1] = value >>> 8;
      return offset + 2;
    };
    Buffer5.prototype.writeInt16BE = function writeInt16BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
      this[offset] = value >>> 8;
      this[offset + 1] = value & 255;
      return offset + 2;
    };
    Buffer5.prototype.writeInt32LE = function writeInt32LE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
      this[offset] = value & 255;
      this[offset + 1] = value >>> 8;
      this[offset + 2] = value >>> 16;
      this[offset + 3] = value >>> 24;
      return offset + 4;
    };
    Buffer5.prototype.writeInt32BE = function writeInt32BE(value, offset, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
      if (value < 0) value = 4294967295 + value + 1;
      this[offset] = value >>> 24;
      this[offset + 1] = value >>> 16;
      this[offset + 2] = value >>> 8;
      this[offset + 3] = value & 255;
      return offset + 4;
    };
    Buffer5.prototype.writeBigInt64LE = defineBigIntMethod(function writeBigInt64LE(value, offset = 0) {
      return wrtBigUInt64LE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    });
    Buffer5.prototype.writeBigInt64BE = defineBigIntMethod(function writeBigInt64BE(value, offset = 0) {
      return wrtBigUInt64BE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    });
    function checkIEEE754(buf, value, offset, ext, max, min) {
      if (offset + ext > buf.length) throw new RangeError("Index out of range");
      if (offset < 0) throw new RangeError("Index out of range");
    }
    function writeFloat(buf, value, offset, littleEndian, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        checkIEEE754(buf, value, offset, 4, 34028234663852886e22, -34028234663852886e22);
      }
      ieee754.write(buf, value, offset, littleEndian, 23, 4);
      return offset + 4;
    }
    Buffer5.prototype.writeFloatLE = function writeFloatLE(value, offset, noAssert) {
      return writeFloat(this, value, offset, true, noAssert);
    };
    Buffer5.prototype.writeFloatBE = function writeFloatBE(value, offset, noAssert) {
      return writeFloat(this, value, offset, false, noAssert);
    };
    function writeDouble(buf, value, offset, littleEndian, noAssert) {
      value = +value;
      offset = offset >>> 0;
      if (!noAssert) {
        checkIEEE754(buf, value, offset, 8, 17976931348623157e292, -17976931348623157e292);
      }
      ieee754.write(buf, value, offset, littleEndian, 52, 8);
      return offset + 8;
    }
    Buffer5.prototype.writeDoubleLE = function writeDoubleLE(value, offset, noAssert) {
      return writeDouble(this, value, offset, true, noAssert);
    };
    Buffer5.prototype.writeDoubleBE = function writeDoubleBE(value, offset, noAssert) {
      return writeDouble(this, value, offset, false, noAssert);
    };
    Buffer5.prototype.copy = function copy(target, targetStart, start, end) {
      if (!Buffer5.isBuffer(target)) throw new TypeError("argument should be a Buffer");
      if (!start) start = 0;
      if (!end && end !== 0) end = this.length;
      if (targetStart >= target.length) targetStart = target.length;
      if (!targetStart) targetStart = 0;
      if (end > 0 && end < start) end = start;
      if (end === start) return 0;
      if (target.length === 0 || this.length === 0) return 0;
      if (targetStart < 0) {
        throw new RangeError("targetStart out of bounds");
      }
      if (start < 0 || start >= this.length) throw new RangeError("Index out of range");
      if (end < 0) throw new RangeError("sourceEnd out of bounds");
      if (end > this.length) end = this.length;
      if (target.length - targetStart < end - start) {
        end = target.length - targetStart + start;
      }
      const len = end - start;
      if (this === target && typeof Uint8Array.prototype.copyWithin === "function") {
        this.copyWithin(targetStart, start, end);
      } else {
        Uint8Array.prototype.set.call(
          target,
          this.subarray(start, end),
          targetStart
        );
      }
      return len;
    };
    Buffer5.prototype.fill = function fill(val, start, end, encoding) {
      if (typeof val === "string") {
        if (typeof start === "string") {
          encoding = start;
          start = 0;
          end = this.length;
        } else if (typeof end === "string") {
          encoding = end;
          end = this.length;
        }
        if (encoding !== void 0 && typeof encoding !== "string") {
          throw new TypeError("encoding must be a string");
        }
        if (typeof encoding === "string" && !Buffer5.isEncoding(encoding)) {
          throw new TypeError("Unknown encoding: " + encoding);
        }
        if (val.length === 1) {
          const code = val.charCodeAt(0);
          if (encoding === "utf8" && code < 128 || encoding === "latin1") {
            val = code;
          }
        }
      } else if (typeof val === "number") {
        val = val & 255;
      } else if (typeof val === "boolean") {
        val = Number(val);
      }
      if (start < 0 || this.length < start || this.length < end) {
        throw new RangeError("Out of range index");
      }
      if (end <= start) {
        return this;
      }
      start = start >>> 0;
      end = end === void 0 ? this.length : end >>> 0;
      if (!val) val = 0;
      let i;
      if (typeof val === "number") {
        for (i = start; i < end; ++i) {
          this[i] = val;
        }
      } else {
        const bytes = Buffer5.isBuffer(val) ? val : Buffer5.from(val, encoding);
        const len = bytes.length;
        if (len === 0) {
          throw new TypeError('The value "' + val + '" is invalid for argument "value"');
        }
        for (i = 0; i < end - start; ++i) {
          this[i + start] = bytes[i % len];
        }
      }
      return this;
    };
    var errors = {};
    function E(sym, getMessage, Base) {
      errors[sym] = class NodeError extends Base {
        constructor() {
          super();
          Object.defineProperty(this, "message", {
            value: getMessage.apply(this, arguments),
            writable: true,
            configurable: true
          });
          this.name = `${this.name} [${sym}]`;
          this.stack;
          delete this.name;
        }
        get code() {
          return sym;
        }
        set code(value) {
          Object.defineProperty(this, "code", {
            configurable: true,
            enumerable: true,
            value,
            writable: true
          });
        }
        toString() {
          return `${this.name} [${sym}]: ${this.message}`;
        }
      };
    }
    E(
      "ERR_BUFFER_OUT_OF_BOUNDS",
      function(name) {
        if (name) {
          return `${name} is outside of buffer bounds`;
        }
        return "Attempt to access memory outside buffer bounds";
      },
      RangeError
    );
    E(
      "ERR_INVALID_ARG_TYPE",
      function(name, actual) {
        return `The "${name}" argument must be of type number. Received type ${typeof actual}`;
      },
      TypeError
    );
    E(
      "ERR_OUT_OF_RANGE",
      function(str, range, input) {
        let msg = `The value of "${str}" is out of range.`;
        let received = input;
        if (Number.isInteger(input) && Math.abs(input) > 2 ** 32) {
          received = addNumericalSeparator(String(input));
        } else if (typeof input === "bigint") {
          received = String(input);
          if (input > BigInt(2) ** BigInt(32) || input < -(BigInt(2) ** BigInt(32))) {
            received = addNumericalSeparator(received);
          }
          received += "n";
        }
        msg += ` It must be ${range}. Received ${received}`;
        return msg;
      },
      RangeError
    );
    function addNumericalSeparator(val) {
      let res = "";
      let i = val.length;
      const start = val[0] === "-" ? 1 : 0;
      for (; i >= start + 4; i -= 3) {
        res = `_${val.slice(i - 3, i)}${res}`;
      }
      return `${val.slice(0, i)}${res}`;
    }
    function checkBounds(buf, offset, byteLength2) {
      validateNumber(offset, "offset");
      if (buf[offset] === void 0 || buf[offset + byteLength2] === void 0) {
        boundsError(offset, buf.length - (byteLength2 + 1));
      }
    }
    function checkIntBI(value, min, max, buf, offset, byteLength2) {
      if (value > max || value < min) {
        const n = typeof min === "bigint" ? "n" : "";
        let range;
        if (byteLength2 > 3) {
          if (min === 0 || min === BigInt(0)) {
            range = `>= 0${n} and < 2${n} ** ${(byteLength2 + 1) * 8}${n}`;
          } else {
            range = `>= -(2${n} ** ${(byteLength2 + 1) * 8 - 1}${n}) and < 2 ** ${(byteLength2 + 1) * 8 - 1}${n}`;
          }
        } else {
          range = `>= ${min}${n} and <= ${max}${n}`;
        }
        throw new errors.ERR_OUT_OF_RANGE("value", range, value);
      }
      checkBounds(buf, offset, byteLength2);
    }
    function validateNumber(value, name) {
      if (typeof value !== "number") {
        throw new errors.ERR_INVALID_ARG_TYPE(name, "number", value);
      }
    }
    function boundsError(value, length, type) {
      if (Math.floor(value) !== value) {
        validateNumber(value, type);
        throw new errors.ERR_OUT_OF_RANGE(type || "offset", "an integer", value);
      }
      if (length < 0) {
        throw new errors.ERR_BUFFER_OUT_OF_BOUNDS();
      }
      throw new errors.ERR_OUT_OF_RANGE(
        type || "offset",
        `>= ${type ? 1 : 0} and <= ${length}`,
        value
      );
    }
    var INVALID_BASE64_RE = /[^+/0-9A-Za-z-_]/g;
    function base64clean(str) {
      str = str.split("=")[0];
      str = str.trim().replace(INVALID_BASE64_RE, "");
      if (str.length < 2) return "";
      while (str.length % 4 !== 0) {
        str = str + "=";
      }
      return str;
    }
    function utf8ToBytes(string, units) {
      units = units || Infinity;
      let codePoint;
      const length = string.length;
      let leadSurrogate = null;
      const bytes = [];
      for (let i = 0; i < length; ++i) {
        codePoint = string.charCodeAt(i);
        if (codePoint > 55295 && codePoint < 57344) {
          if (!leadSurrogate) {
            if (codePoint > 56319) {
              if ((units -= 3) > -1) bytes.push(239, 191, 189);
              continue;
            } else if (i + 1 === length) {
              if ((units -= 3) > -1) bytes.push(239, 191, 189);
              continue;
            }
            leadSurrogate = codePoint;
            continue;
          }
          if (codePoint < 56320) {
            if ((units -= 3) > -1) bytes.push(239, 191, 189);
            leadSurrogate = codePoint;
            continue;
          }
          codePoint = (leadSurrogate - 55296 << 10 | codePoint - 56320) + 65536;
        } else if (leadSurrogate) {
          if ((units -= 3) > -1) bytes.push(239, 191, 189);
        }
        leadSurrogate = null;
        if (codePoint < 128) {
          if ((units -= 1) < 0) break;
          bytes.push(codePoint);
        } else if (codePoint < 2048) {
          if ((units -= 2) < 0) break;
          bytes.push(
            codePoint >> 6 | 192,
            codePoint & 63 | 128
          );
        } else if (codePoint < 65536) {
          if ((units -= 3) < 0) break;
          bytes.push(
            codePoint >> 12 | 224,
            codePoint >> 6 & 63 | 128,
            codePoint & 63 | 128
          );
        } else if (codePoint < 1114112) {
          if ((units -= 4) < 0) break;
          bytes.push(
            codePoint >> 18 | 240,
            codePoint >> 12 & 63 | 128,
            codePoint >> 6 & 63 | 128,
            codePoint & 63 | 128
          );
        } else {
          throw new Error("Invalid code point");
        }
      }
      return bytes;
    }
    function asciiToBytes(str) {
      const byteArray = [];
      for (let i = 0; i < str.length; ++i) {
        byteArray.push(str.charCodeAt(i) & 255);
      }
      return byteArray;
    }
    function utf16leToBytes(str, units) {
      let c, hi, lo;
      const byteArray = [];
      for (let i = 0; i < str.length; ++i) {
        if ((units -= 2) < 0) break;
        c = str.charCodeAt(i);
        hi = c >> 8;
        lo = c % 256;
        byteArray.push(lo);
        byteArray.push(hi);
      }
      return byteArray;
    }
    function base64ToBytes(str) {
      return base64.toByteArray(base64clean(str));
    }
    function blitBuffer(src, dst, offset, length) {
      let i;
      for (i = 0; i < length; ++i) {
        if (i + offset >= dst.length || i >= src.length) break;
        dst[i + offset] = src[i];
      }
      return i;
    }
    function isInstance(obj, type) {
      return obj instanceof type || obj != null && obj.constructor != null && obj.constructor.name != null && obj.constructor.name === type.name;
    }
    function numberIsNaN(obj) {
      return obj !== obj;
    }
    var hexSliceLookupTable = (function() {
      const alphabet = "0123456789abcdef";
      const table = new Array(256);
      for (let i = 0; i < 16; ++i) {
        const i16 = i * 16;
        for (let j = 0; j < 16; ++j) {
          table[i16 + j] = alphabet[i] + alphabet[j];
        }
      }
      return table;
    })();
    function defineBigIntMethod(fn) {
      return typeof BigInt === "undefined" ? BufferBigIntNotDefined : fn;
    }
    function BufferBigIntNotDefined() {
      throw new Error("BigInt not supported");
    }
  }
});

// node_modules/crc-32/crc32.js
var require_crc32 = __commonJS({
  "node_modules/crc-32/crc32.js"(exports) {
    init_define_CSBOARD_GATEWAY_HOSTS();
    init_define_CSBOARD_GATEWAY_ROOT_JWK();
    var CRC322;
    (function(factory) {
      if (typeof DO_NOT_EXPORT_CRC === "undefined") {
        if ("object" === typeof exports) {
          factory(exports);
        } else if ("function" === typeof define && define.amd) {
          define(function() {
            var module2 = {};
            factory(module2);
            return module2;
          });
        } else {
          factory(CRC322 = {});
        }
      } else {
        factory(CRC322 = {});
      }
    })(function(CRC323) {
      CRC323.version = "1.2.2";
      function signed_crc_table() {
        var c = 0, table = new Array(256);
        for (var n = 0; n != 256; ++n) {
          c = n;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          c = c & 1 ? -306674912 ^ c >>> 1 : c >>> 1;
          table[n] = c;
        }
        return typeof Int32Array !== "undefined" ? new Int32Array(table) : table;
      }
      var T0 = signed_crc_table();
      function slice_by_16_tables(T) {
        var c = 0, v = 0, n = 0, table = typeof Int32Array !== "undefined" ? new Int32Array(4096) : new Array(4096);
        for (n = 0; n != 256; ++n) table[n] = T[n];
        for (n = 0; n != 256; ++n) {
          v = T[n];
          for (c = 256 + n; c < 4096; c += 256) v = table[c] = v >>> 8 ^ T[v & 255];
        }
        var out = [];
        for (n = 1; n != 16; ++n) out[n - 1] = typeof Int32Array !== "undefined" ? table.subarray(n * 256, n * 256 + 256) : table.slice(n * 256, n * 256 + 256);
        return out;
      }
      var TT = slice_by_16_tables(T0);
      var T1 = TT[0], T2 = TT[1], T3 = TT[2], T4 = TT[3], T5 = TT[4];
      var T6 = TT[5], T7 = TT[6], T8 = TT[7], T9 = TT[8], Ta = TT[9];
      var Tb = TT[10], Tc = TT[11], Td = TT[12], Te = TT[13], Tf = TT[14];
      function crc32_bstr(bstr, seed) {
        var C = seed ^ -1;
        for (var i = 0, L = bstr.length; i < L; ) C = C >>> 8 ^ T0[(C ^ bstr.charCodeAt(i++)) & 255];
        return ~C;
      }
      function crc32_buf(B, seed) {
        var C = seed ^ -1, L = B.length - 15, i = 0;
        for (; i < L; ) C = Tf[B[i++] ^ C & 255] ^ Te[B[i++] ^ C >> 8 & 255] ^ Td[B[i++] ^ C >> 16 & 255] ^ Tc[B[i++] ^ C >>> 24] ^ Tb[B[i++]] ^ Ta[B[i++]] ^ T9[B[i++]] ^ T8[B[i++]] ^ T7[B[i++]] ^ T6[B[i++]] ^ T5[B[i++]] ^ T4[B[i++]] ^ T3[B[i++]] ^ T2[B[i++]] ^ T1[B[i++]] ^ T0[B[i++]];
        L += 15;
        while (i < L) C = C >>> 8 ^ T0[(C ^ B[i++]) & 255];
        return ~C;
      }
      function crc32_str(str, seed) {
        var C = seed ^ -1;
        for (var i = 0, L = str.length, c = 0, d = 0; i < L; ) {
          c = str.charCodeAt(i++);
          if (c < 128) {
            C = C >>> 8 ^ T0[(C ^ c) & 255];
          } else if (c < 2048) {
            C = C >>> 8 ^ T0[(C ^ (192 | c >> 6 & 31)) & 255];
            C = C >>> 8 ^ T0[(C ^ (128 | c & 63)) & 255];
          } else if (c >= 55296 && c < 57344) {
            c = (c & 1023) + 64;
            d = str.charCodeAt(i++) & 1023;
            C = C >>> 8 ^ T0[(C ^ (240 | c >> 8 & 7)) & 255];
            C = C >>> 8 ^ T0[(C ^ (128 | c >> 2 & 63)) & 255];
            C = C >>> 8 ^ T0[(C ^ (128 | d >> 6 & 15 | (c & 3) << 4)) & 255];
            C = C >>> 8 ^ T0[(C ^ (128 | d & 63)) & 255];
          } else {
            C = C >>> 8 ^ T0[(C ^ (224 | c >> 12 & 15)) & 255];
            C = C >>> 8 ^ T0[(C ^ (128 | c >> 6 & 63)) & 255];
            C = C >>> 8 ^ T0[(C ^ (128 | c & 63)) & 255];
          }
        }
        return ~C;
      }
      CRC323.table = T0;
      CRC323.bstr = crc32_bstr;
      CRC323.buf = crc32_buf;
      CRC323.str = crc32_str;
    });
  }
});

// src/background/service-worker.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/config.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var DOMAINS = {
  com: "https://csboard.com",
  trade: "https://csboard.trade"
};
var PROBE_PATH = "/api/extension/exchange-rates";
var CACHE_KEY = "csboard_resolved_origin";
var CACHE_TS_KEY = "csboard_resolved_origin_at";
var CACHE_TTL_MS = 24 * 60 * 60 * 1e3;
var PROBE_TIMEOUT_MS = 6e3;
var SITE_BASE = DOMAINS.com;
var resolvedOrigin = null;
var inflightResolve = null;
async function probeNoRedirect(origin) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), PROBE_TIMEOUT_MS);
  try {
    const r = await fetch(`${origin}${PROBE_PATH}`, {
      method: "GET",
      redirect: "error",
      cache: "no-store",
      signal: ctrl.signal
    });
    return r.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
async function readCachedOrigin() {
  try {
    const data = await chrome.storage.local.get([CACHE_KEY, CACHE_TS_KEY]);
    const origin = data[CACHE_KEY];
    const ts = data[CACHE_TS_KEY];
    if (!origin || !ts) return null;
    if (Date.now() - ts > CACHE_TTL_MS) return null;
    if (origin !== DOMAINS.com && origin !== DOMAINS.trade) return null;
    return origin;
  } catch {
    return null;
  }
}
async function writeCachedOrigin(origin) {
  try {
    await chrome.storage.local.set({
      [CACHE_KEY]: origin,
      [CACHE_TS_KEY]: Date.now()
    });
  } catch {
  }
}
async function resolveOrigin() {
  if (resolvedOrigin) return resolvedOrigin;
  if (inflightResolve) return inflightResolve;
  inflightResolve = (async () => {
    const cached = await readCachedOrigin();
    if (cached) {
      resolvedOrigin = cached;
      return cached;
    }
    const [comOk, tradeOk] = await Promise.all([
      probeNoRedirect(DOMAINS.com),
      probeNoRedirect(DOMAINS.trade)
    ]);
    let chosen;
    if (comOk) chosen = DOMAINS.com;
    else if (tradeOk) chosen = DOMAINS.trade;
    else chosen = DOMAINS.com;
    resolvedOrigin = chosen;
    await writeCachedOrigin(chosen);
    return chosen;
  })();
  try {
    return await inflightResolve;
  } finally {
    inflightResolve = null;
  }
}
async function getApiBase() {
  return `${await resolveOrigin()}/api`;
}

// src/background/p2p-trade-send.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/logger.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var LOG_LEVEL_PRIORITY = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
};
var DEFAULT_LEVEL = "info";
var SENSITIVE_KEY = /(?:authorization|cookie|password|passwd|access.?token|session(?:id)?|steamloginsecure|guard|shared.?secret|identity.?secret|api.?key|ciphertext|\benc\b|proof)/i;
var SENSITIVE_VALUE = /(?:bearer\s+[a-z0-9._~+\/-]+=*|steamLoginSecure|sessionid\s*[=:]|data-loyalty_webapi_token|access_token=|authorization\s*[=:]|shared_secret|identity_secret)/i;
function redactValue(value, depth = 0) {
  if (depth > 5) return "[REDACTED_DEPTH]";
  if (typeof value === "string") {
    if (SENSITIVE_VALUE.test(value)) return "[REDACTED]";
    return value.length > 512 ? `${value.slice(0, 96)}\u2026[TRUNCATED:${value.length}]` : value;
  }
  if (Array.isArray(value)) return value.slice(0, 50).map((entry) => redactValue(entry, depth + 1));
  if (value && typeof value === "object") {
    const output = {};
    for (const [key, entry] of Object.entries(value).slice(0, 50)) {
      output[key] = SENSITIVE_KEY.test(key) ? "[REDACTED]" : redactValue(entry, depth + 1);
    }
    return output;
  }
  return value;
}
function redactLogData(data) {
  return data ? redactValue(data) : void 0;
}
function createLogger(context, minLevel = DEFAULT_LEVEL) {
  const prefix = `[CSBOARD:${context}]`;
  const minPriority = LOG_LEVEL_PRIORITY[minLevel];
  function log(level, message, data) {
    if (LOG_LEVEL_PRIORITY[level] < minPriority) return;
    const formatted = `${prefix} ${SENSITIVE_VALUE.test(message) ? "[REDACTED_MESSAGE]" : message}`;
    const safeData = redactLogData(data);
    switch (level) {
      case "debug":
        console.debug(formatted, safeData ?? "");
        break;
      case "info":
        console.log(formatted, safeData ?? "");
        break;
      case "warn":
        console.warn(formatted, safeData ?? "");
        break;
      case "error":
        console.error(formatted, safeData ?? "");
        break;
    }
  }
  return {
    debug: (msg, data) => log("debug", msg, data),
    info: (msg, data) => log("info", msg, data),
    warn: (msg, data) => log("warn", msg, data),
    error: (msg, data) => log("error", msg, data),
    child: (subContext) => createLogger(`${context}:${subContext}`, minLevel)
  };
}

// src/background/p2p-trade-tracker.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/gateway-dto.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var GATEWAY_PROTOCOL_VERSION = 1;
var GATEWAY_HPKE_SUITE = "DHKEM-X25519-HKDF-SHA256/HKDF-SHA256/AES-256-GCM";
var GATEWAY_SIGNATURE_ALGORITHM = "ES256";
var GATEWAY_HPKE_INFO = "csboard.gateway.hpke.v1";
var MAX_GATEWAY_PLAINTEXT_BYTES = 192 * 1024;
var TARGET_GATEWAY_CHUNK_BYTES = 128 * 1024;
var MAX_GATEWAY_SERIALIZED_BODY_BYTES = 320 * 1024;
var MAX_GATEWAY_CHUNKS_PER_RUN = 64;
var MAX_PORTFOLIO_INVENTORY_ITEMS_PER_RUN = 5e3;
var MAX_PORTFOLIO_TRADES_PER_RUN = 100;
var MAX_PORTFOLIO_OFFERS_PER_RUN = 1e3;
var MAX_GATEWAY_CLOCK_SKEW_SECONDS = 5 * 60;
var GATEWAY_REPLAY_WINDOW_SECONDS = 10 * 60;
var GATEWAY_IDEMPOTENCY_WINDOW_SECONDS = 24 * 60 * 60;
var DEFAULT_GATEWAY_TTL_SECONDS = 120;
var MAX_GATEWAY_TTL_SECONDS = 300;
var GATEWAY_OPERATION_BINDINGS = {
  "device.pair": {
    httpMethod: "POST",
    httpPath: "/api/extension/v2/pair/confirm",
    payloadSchema: "device.pair.v1"
  },
  "device.unpair": {
    httpMethod: "POST",
    httpPath: "/api/extension/v2/pair/revoke",
    payloadSchema: "device.unpair.v1"
  },
  "portfolio.sync": {
    httpMethod: "POST",
    httpPath: "/api/extension/v2/portfolio/sync",
    payloadSchema: "portfolio.sync.chunk.v1"
  }
};
var GatewayPayloadError = class extends Error {
  code;
  /** Safe context only: paths/counts, never rejected values. */
  safeContext;
  constructor(code, safeContext = {}) {
    super(code);
    this.name = "GatewayPayloadError";
    this.code = code;
    this.safeContext = safeContext;
  }
};
function describeError(error) {
  if (!(error instanceof GatewayPayloadError)) return String(error);
  const context = Object.entries(error.safeContext).map(([key, value]) => `${key}=${value}`).join(", ");
  return context ? `${String(error)} (${context})` : String(error);
}
var FORBIDDEN_KEY_NAMES = /* @__PURE__ */ new Set([
  "authorization",
  "proxyauthorization",
  "cookie",
  "cookies",
  "setcookie",
  "session",
  "sessionid",
  "steamsession",
  "steamsessionid",
  "accesstoken",
  "steamaccesstoken",
  "loyaltywebapitoken",
  "steamguard",
  "steamguardcode",
  "sharedsecret",
  "identitysecret",
  "password",
  "passwd",
  "rawhtml",
  "html",
  "inspectlink",
  "inspecturl",
  "inspectsecret",
  "privatekey",
  "privatejwk",
  "d"
]);
var FORBIDDEN_STRING_PATTERNS = [
  /(?:^|[?&])access_token=/i,
  /\b(?:authorization|proxy-authorization)\s*:/i,
  /\bbearer\s+[a-z0-9._~+/=-]{8,}/i,
  /(?:steamLoginSecure|sessionid)=/i,
  /data-loyalty_webapi_token/i,
  /steam:\/\/rungame\/730\//i,
  /csgo_econ_action_preview\s+[sm]\d+a\d+d\d+/i,
  /<(?:!doctype|html|body|script|meta)\b/i
];
var MAX_VALIDATION_DEPTH = 32;
var MAX_NORMALIZED_STRING_LENGTH = 4096;
function normalizeKeyName(key) {
  return key.toLowerCase().replace(/[^a-z0-9]/g, "");
}
function isPlainObject(value) {
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}
function assertSafeGatewayPayload(value) {
  const ancestors = /* @__PURE__ */ new Set();
  const visit = (current, path, depth) => {
    if (depth > MAX_VALIDATION_DEPTH) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path, reason: "max-depth" });
    }
    if (current === null || typeof current === "boolean") return;
    if (typeof current === "number") {
      if (!Number.isFinite(current)) {
        throw new GatewayPayloadError("INVALID_PAYLOAD", { path, reason: "non-finite-number" });
      }
      return;
    }
    if (typeof current === "string") {
      if (current.length > MAX_NORMALIZED_STRING_LENGTH) {
        throw new GatewayPayloadError("INVALID_PAYLOAD", { path, reason: "string-too-long" });
      }
      if (FORBIDDEN_STRING_PATTERNS.some((pattern) => pattern.test(current))) {
        throw new GatewayPayloadError("FORBIDDEN_SECRET", { path });
      }
      if (/[\u0000-\u001f\u007f]/.test(current)) {
        throw new GatewayPayloadError("INVALID_PAYLOAD", { path, reason: "control-character" });
      }
      return;
    }
    if (typeof current !== "object") {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path, reason: typeof current });
    }
    if (ancestors.has(current)) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path, reason: "cyclic-value" });
    }
    ancestors.add(current);
    if (Array.isArray(current)) {
      current.forEach((entry, index) => visit(entry, `${path}[${index}]`, depth + 1));
      ancestors.delete(current);
      return;
    }
    if (!isPlainObject(current)) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path, reason: "non-plain-object" });
    }
    for (const [key, entry] of Object.entries(current)) {
      const childPath = path === "$" ? `$.${key}` : `${path}.${key}`;
      if (FORBIDDEN_KEY_NAMES.has(normalizeKeyName(key))) {
        throw new GatewayPayloadError("FORBIDDEN_SECRET", { path: childPath });
      }
      if (entry === void 0) {
        throw new GatewayPayloadError("INVALID_PAYLOAD", { path: childPath, reason: "undefined" });
      }
      visit(entry, childPath, depth + 1);
    }
    ancestors.delete(current);
  };
  visit(value, "$", 0);
}
function canonicalize(value) {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).sort(([left], [right]) => left.localeCompare(right)).map(([key, entry]) => [key, canonicalize(entry)])
    );
  }
  return value;
}
function canonicalStringify(value) {
  return JSON.stringify(canonicalize(value));
}
function canonicalJson(value) {
  assertSafeGatewayPayload(value);
  return canonicalStringify(value);
}
function utf8Bytes(value) {
  return new TextEncoder().encode(value);
}
function byteLengthOfCanonicalJson(value) {
  return utf8Bytes(canonicalJson(value)).byteLength;
}
function base64UrlEncode(bytes) {
  const view = bytes instanceof ArrayBuffer ? new Uint8Array(bytes) : new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let binary = "";
  for (let offset = 0; offset < view.length; offset += 32768) {
    binary += String.fromCharCode(...view.subarray(offset, offset + 32768));
  }
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
async function sha256Base64Url(value) {
  const bytes = new Uint8Array(value.byteLength);
  bytes.set(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes.buffer);
  return base64UrlEncode(digest);
}
function createRandomId(byteCount = 18) {
  if (!Number.isSafeInteger(byteCount) || byteCount < 16 || byteCount > 64) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-random-id-size" });
  }
  const bytes = crypto.getRandomValues(new Uint8Array(byteCount));
  return base64UrlEncode(bytes);
}
function assertSteamId64(value) {
  if (!isSteamId64(value)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.steamId" });
  }
}
var MIN_STEAM_ID64 = 76561197960265728n;
var MAX_STEAM_ID64 = 76561202255233023n;
function isSteamId64(value) {
  if (typeof value !== "string" || !/^\d{17}$/.test(value)) return false;
  try {
    const numeric = BigInt(value);
    return numeric >= MIN_STEAM_ID64 && numeric <= MAX_STEAM_ID64;
  } catch {
    return false;
  }
}
function assertPairingCode(value) {
  if (!/^CSF-[2-9A-HJ-NP-Z]{4}(?:-[2-9A-HJ-NP-Z]{4}){3}$/.test(value)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.pairingCode" });
  }
}

// src/background/p2p-trade-tracker.ts
var logger = createLogger("p2p-tracker");
var P2P_TRACK_ALARM = "csboard-p2p-track";
var TRACK_PERIOD_FAST_MINUTES = 3;
var TRACK_PERIOD_SLOW_MINUTES = 60;
var HOLD_ENDING_SOON_MS = 60 * 6e4;
var TRACK_PERIOD_MINUTES = TRACK_PERIOD_FAST_MINUTES;
async function readPendingSales() {
  const base = await getApiBase();
  let response;
  try {
    response = await fetch(`${base}/p2p/my/sales?scope=watch`, {
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
  } catch {
    return [];
  }
  if (!response.ok) return [];
  let body;
  try {
    body = await response.json();
  } catch {
    return [];
  }
  const rows = Array.isArray(body) ? body : body?.sales;
  if (!Array.isArray(rows)) return [];
  const pending = [];
  for (const row of rows) {
    const orderId = row["orderId"];
    const offerId = row["steamTradeOfferId"];
    if (typeof orderId === "string" && typeof offerId === "string" && offerId.length > 0) {
      const asset = row["assetIdToGive"] ?? row["assetId"];
      const hold = row["holdUntil"];
      const holdMs = typeof hold === "string" ? Date.parse(hold) : NaN;
      pending.push({
        orderId,
        steamTradeOfferId: offerId,
        assetId: typeof asset === "string" ? asset : null,
        holdUntil: Number.isFinite(holdMs) ? holdMs : null
      });
    }
  }
  return pending;
}
function steamTimeIso(value) {
  if (!value || !Number.isFinite(value) || value <= 0) return void 0;
  const ms = value < 1e12 ? value * 1e3 : value;
  return new Date(ms).toISOString();
}
async function readUnsentSales() {
  const base = await getApiBase();
  let response;
  try {
    response = await fetch(`${base}/p2p/my/sales?scope=delivery`, {
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
  } catch {
    return [];
  }
  if (!response.ok) return [];
  let body;
  try {
    body = await response.json();
  } catch {
    return [];
  }
  const rows = Array.isArray(body) ? body : body?.sales;
  if (!Array.isArray(rows)) return [];
  const unsent = [];
  for (const row of rows) {
    const orderId = row["orderId"];
    const offerId = row["steamTradeOfferId"];
    const asset = row["assetIdToGive"] ?? row["assetId"];
    const buyer = row["buyerSteamId64"];
    if (!row["sellerAcceptedAt"]) continue;
    if (typeof orderId !== "string" || typeof offerId === "string" && offerId.length > 0) continue;
    if (typeof asset !== "string" || typeof buyer !== "string" || !/^\d{17}$/.test(buyer)) continue;
    unsent.push({ orderId, assetId: asset, buyerSteamId: buyer });
  }
  return unsent;
}
async function readPendingPurchases() {
  const base = await getApiBase();
  let response;
  try {
    response = await fetch(`${base}/p2p/my/orders`, {
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
  } catch {
    return [];
  }
  if (!response.ok) return [];
  let body;
  try {
    body = await response.json();
  } catch {
    return [];
  }
  if (!Array.isArray(body)) return [];
  const purchases = [];
  for (const row of body) {
    if (row["side"] !== "buyer") continue;
    const status = row["status"];
    if (status !== "trade_pending" && status !== "trade_sent") continue;
    const orderId = row["id"];
    const assetId = row["assetId"];
    if (typeof orderId !== "string" || typeof assetId !== "string" || !assetId) continue;
    purchases.push({ orderId, assetId });
  }
  return purchases;
}
var OFFER_STATES_WORTH_ANNOTATING = /* @__PURE__ */ new Set([2, 3, 9]);
async function annotateOffersSentOutside(unsent, offers) {
  if (unsent.length === 0) return;
  const base = await getApiBase();
  for (const sale of unsent) {
    const offer = offers.find((candidate) => OFFER_STATES_WORTH_ANNOTATING.has(candidate.state) && candidate.partnerSteamId === sale.buyerSteamId && (candidate.givenAssetIds ?? []).includes(sale.assetId));
    if (!offer) continue;
    try {
      const response = await fetch(`${base}/p2p/orders/${encodeURIComponent(sale.orderId)}/sent`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          steamTradeOfferId: offer.offerId,
          givenAssetIds: offer.givenAssetIds ?? [sale.assetId],
          partnerSteamId: sale.buyerSteamId,
          needsMobileConfirmation: offer.state === 9
        })
      });
      logger.info("Annotated an offer sent outside csboard", {
        orderId: sale.orderId,
        offerId: offer.offerId,
        state: offer.state,
        ok: response.ok
      });
    } catch (error) {
      logger.warn("Could not annotate an outside offer", { orderId: sale.orderId, error: String(error) });
    }
  }
}
async function reportState(sale, state, escrowEndAt, updatedAt) {
  const base = await getApiBase();
  const tradableAt = escrowEndAt ? new Date(escrowEndAt * 1e3).toISOString() : void 0;
  const acceptedAt = state === 3 ? steamTimeIso(updatedAt) : void 0;
  try {
    await fetch(`${base}/p2p/ext/trade-status`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderId: sale.orderId,
        steamTradeOfferId: sale.steamTradeOfferId,
        state,
        ...tradableAt ? { tradableAt } : {},
        ...acceptedAt ? { acceptedAt } : {}
      })
    });
  } catch (error) {
    logger.warn("Could not report trade status", { orderId: sale.orderId, error: String(error) });
  }
}
async function uploadHistoryRows(rows) {
  if (rows.length === 0) return true;
  const base = await getApiBase();
  try {
    const response = await fetch(`${base}/p2p/ext/trade-history/rows`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rows: rows.slice(0, 500).map((row) => ({
          steamTradeId: row.tradeId,
          partnerSteamId: row.partnerSteamId,
          status: row.status,
          timeInit: row.occurredAt,
          rollbackTradeId: row.rollbackTradeId ?? null,
          given: row.given ?? row.givenAssetIds.map((assetId) => ({ assetId, newAssetId: null })),
          received: row.received ?? row.receivedAssetIds.map((assetId) => ({ assetId, newAssetId: null }))
        }))
      })
    });
    return response.ok;
  } catch (error) {
    logger.warn("Could not upload trade history rows", { error: String(error) });
    return false;
  }
}
function rowsNamingAssets(history, assetIds) {
  return history.filter((row) => {
    const ids = [
      ...row.givenAssetIds,
      ...row.receivedAssetIds,
      ...(row.given ?? []).flatMap((a) => [a.assetId, a.newAssetId ?? ""]),
      ...(row.received ?? []).flatMap((a) => [a.assetId, a.newAssetId ?? ""])
    ];
    return ids.some((id) => id !== "" && assetIds.has(id));
  });
}
async function reportHistory(sale, trade) {
  const base = await getApiBase();
  try {
    await fetch(`${base}/p2p/ext/trade-history`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderId: sale.orderId,
        steamTradeId: trade.tradeId,
        givenAssetIds: trade.givenAssetIds,
        receivedAssetIds: trade.receivedAssetIds,
        status: trade.status,
        otherSteamId: trade.partnerSteamId,
        // Steam's `time_init`: when the skin actually moved. The one fact that
        // can say "before you closed the order" on a late report.
        ...steamTimeIso(trade.occurredAt) ? { occurredAt: steamTimeIso(trade.occurredAt) } : {}
      })
    });
  } catch (error) {
    logger.warn("Could not report trade history", { orderId: sale.orderId, error: String(error) });
  }
}
async function trackP2PTrades(readOffers, readHistory) {
  const pending = await readPendingSales();
  const unsent = await readUnsentSales();
  const purchases = await readPendingPurchases();
  const outcome = {
    watched: { sales: pending.length, purchases: purchases.length, unsent: unsent.length },
    errors: {}
  };
  registerP2PTrackAlarm(pacePeriodMinutes(pending, unsent, purchases));
  if (pending.length === 0 && unsent.length === 0 && purchases.length === 0) return outcome;
  let offers = null;
  try {
    offers = await readOffers();
  } catch (error) {
    logger.warn("Could not read Steam offers", { error: describeError(error) });
    outcome.errors.offers = describeError(error).slice(0, 300);
  }
  if (offers) await annotateOffersSentOutside(unsent, offers);
  if (pending.length === 0 && purchases.length === 0) return outcome;
  const byOfferId = new Map((offers ?? []).map((offer) => [offer.offerId, offer]));
  for (const sale of pending) {
    const offer = byOfferId.get(sale.steamTradeOfferId);
    if (!offer) continue;
    await reportState(sale, offer.state, offer.escrowEndAt, offer.updatedAt);
  }
  if (!readHistory) return outcome;
  const WINDOW_MS = 9 * 24 * 60 * 6e4;
  const now = Date.now();
  const wantedAssets = [
    ...pending.map((sale) => sale.assetId).filter((assetId) => !!assetId),
    ...purchases.map((purchase) => purchase.assetId)
  ];
  const notBefore = pending.reduce(
    (oldest, sale) => Math.min(oldest, (sale.holdUntil ?? now) - WINDOW_MS),
    // A purchase in flight was accepted recently or not at all: the same window
    // from now covers it.
    purchases.length > 0 ? now - WINDOW_MS : now
  );
  let history;
  try {
    history = await readHistory({ assetIds: wantedAssets, notBefore });
  } catch (error) {
    logger.warn("Could not read Steam trade history", { error: describeError(error) });
    outcome.errors.history = describeError(error).slice(0, 300);
    return outcome;
  }
  if (history.length === 0) return outcome;
  if (await uploadHistoryRows(rowsNamingAssets(history, new Set(wantedAssets)))) return outcome;
  const byGivenAsset = /* @__PURE__ */ new Map();
  const byReceivedAsset = /* @__PURE__ */ new Map();
  for (const trade of history) {
    for (const assetId of trade.givenAssetIds) {
      const held = byGivenAsset.get(assetId);
      if (!held || trade.occurredAt > held.occurredAt) byGivenAsset.set(assetId, trade);
    }
    for (const assetId of trade.receivedAssetIds) {
      const held = byReceivedAsset.get(assetId);
      if (!held || trade.occurredAt > held.occurredAt) byReceivedAsset.set(assetId, trade);
    }
  }
  for (const sale of pending) {
    if (!sale.assetId) continue;
    const trade = byGivenAsset.get(sale.assetId);
    if (!trade) continue;
    await reportHistory(sale, trade);
  }
  for (const purchase of purchases) {
    const trade = byReceivedAsset.get(purchase.assetId);
    if (!trade) continue;
    await reportHistory(purchase, trade);
  }
  return outcome;
}
async function reportExtensionStatus(report2) {
  const base = await getApiBase();
  try {
    const response = await fetch(`${base}/p2p/ext/status`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        version: report2.version,
        steamId: report2.steamId,
        tokenOk: report2.tokenOk,
        permissions: report2.permissions,
        errors: {
          offers: report2.outcome?.errors.offers ?? null,
          history: report2.outcome?.errors.history ?? null
        },
        watched: report2.outcome?.watched ?? { sales: 0, purchases: 0, unsent: 0 },
        lastPassAt: report2.lastPassAt ? new Date(report2.lastPassAt).toISOString() : null,
        nextPassAt: report2.nextPassAt ? new Date(report2.nextPassAt).toISOString() : null,
        steamSession: report2.steamSession
      })
    });
    if (!response.ok) return null;
    const body = await response.json().catch(() => null);
    const value = body && typeof body === "object" ? body["acceptGifts"] : void 0;
    return typeof value === "boolean" ? value : null;
  } catch (error) {
    logger.warn("Could not report extension status", { error: String(error) });
    return null;
  }
}
var LAST_PASS_KEY = "csboard:p2p:lastTrackPass";
async function catchUpP2PTracking(run) {
  let last;
  try {
    const stored = await chrome.storage.local.get(LAST_PASS_KEY);
    const value = stored?.[LAST_PASS_KEY];
    last = typeof value === "number" ? value : void 0;
  } catch {
  }
  if (last && last > Date.now() - TRACK_PERIOD_MINUTES * 6e4) return;
  try {
    await chrome.storage.local.set({ [LAST_PASS_KEY]: Date.now() });
  } catch {
  }
  await run();
}
function pacePeriodMinutes(pending, unsent = [], purchases = []) {
  if (unsent.length > 0 || purchases.length > 0) return TRACK_PERIOD_FAST_MINUTES;
  if (pending.length === 0) return TRACK_PERIOD_SLOW_MINUTES;
  const now = Date.now();
  const urgent = pending.some((sale) => (
    // Not in a hold yet: the buyer can accept or decline at any second.
    sale.holdUntil === null || // Or the hold is close enough that the answer is about to change.
    sale.holdUntil - now <= HOLD_ENDING_SOON_MS
  ));
  return urgent ? TRACK_PERIOD_FAST_MINUTES : TRACK_PERIOD_SLOW_MINUTES;
}
function registerP2PTrackAlarm(periodInMinutes = TRACK_PERIOD_FAST_MINUTES) {
  try {
    chrome.alarms.create(P2P_TRACK_ALARM, {
      periodInMinutes,
      // A first pass shortly after startup, so a browser reopened on a pending
      // sale does not wait a full period to catch up.
      delayInMinutes: 1
    });
  } catch (error) {
    logger.warn("Could not register the trade tracking alarm", { error: String(error) });
  }
}

// src/shared/p2p-send-protocol.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var P2P_TAB_SEND_COMMAND = "CSBOARD_P2P_TAB_SEND";
var P2P_TAB_CANCEL_COMMAND = "CSBOARD_P2P_TAB_CANCEL";
var GIFT_TAB_ACCEPT_COMMAND = "CSBOARD_GIFT_TAB_ACCEPT";
function parseTradeUrl(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== "steamcommunity.com") return null;
    const partner = parsed.searchParams.get("partner");
    const token = parsed.searchParams.get("token");
    if (!partner || !token) return null;
    const accountId = BigInt(partner);
    const steamId64 = (accountId + 76561197960265728n).toString();
    return { partnerSteamId: steamId64, partnerToken: token };
  } catch {
    return null;
  }
}
function buildTradeOfferBody(input) {
  const asset = (assetid) => ({
    appid: input.appId,
    contextid: input.contextId,
    amount: 1,
    assetid
  });
  return JSON.stringify({
    newversion: true,
    version: 2,
    me: { assets: input.giveAssetIds.map(asset), currency: [], ready: false },
    them: { assets: (input.receiveAssetIds ?? []).map(asset), currency: [], ready: false }
  });
}

// src/shared/p2p-offer-post.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var TRADE_SEND_URL = "https://steamcommunity.com/tradeoffer/new/send";
function classifySteamError(message) {
  const text = message.toLowerCase();
  if (text.includes("not available to trade") || text.includes("trade ban") || text.includes("probation")) {
    return { ok: false, code: "STEAM_REFUSED", detail: message };
  }
  if (text.includes("they have a trade ban") || text.includes("unable to receive") || text.includes("inventory is full")) {
    return { ok: false, code: "PARTNER_UNAVAILABLE", detail: message };
  }
  if (text.includes("item") && (text.includes("no longer") || text.includes("not found"))) {
    return { ok: false, code: "ITEM_NOT_IN_INVENTORY", detail: message };
  }
  if (text.includes("logged in") || text.includes("sign in")) {
    return { ok: false, code: "NO_STEAM_SESSION", detail: message };
  }
  return { ok: false, code: "STEAM_REFUSED", detail: message };
}
async function postTradeOffer(input) {
  const giveAssetIds = input.giveAssetIds ?? (input.assetId ? [input.assetId] : []);
  const askOnly = input.allowEmptyGive === true && (input.receiveAssetIds?.length ?? 0) > 0;
  if (giveAssetIds.length === 0 && !askOnly) {
    return { ok: false, code: "UNKNOWN", detail: "no assets to give" };
  }
  const body = new URLSearchParams({
    sessionid: input.sessionId,
    serverid: "1",
    partner: input.partnerSteamId,
    tradeoffermessage: input.message,
    json_tradeoffer: buildTradeOfferBody({
      giveAssetIds,
      receiveAssetIds: input.receiveAssetIds,
      appId: input.appId,
      contextId: input.contextId
    }),
    captcha: "",
    trade_offer_create_params: JSON.stringify({ trade_offer_access_token: input.partnerToken })
  });
  let response;
  try {
    response = await fetch(TRADE_SEND_URL, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        ...input.referer ? { Referer: input.referer } : {},
        "X-Requested-With": "XMLHttpRequest"
      },
      body: body.toString()
    });
  } catch (error) {
    return { ok: false, code: "UNKNOWN", detail: String(error) };
  }
  if (response.status === 429) return { ok: false, code: "RATE_LIMITED" };
  if (response.status === 401 || response.status === 403) {
    return { ok: false, code: "NO_STEAM_SESSION", detail: `HTTP ${response.status}` };
  }
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    return { ok: false, code: "NO_STEAM_SESSION", detail: `HTTP ${response.status}` };
  }
  if (payload?.strError) return classifySteamError(payload.strError);
  if (!payload?.tradeofferid) {
    return { ok: false, code: "UNKNOWN", detail: `HTTP ${response.status}, no offer id` };
  }
  return {
    ok: true,
    steamTradeOfferId: String(payload.tradeofferid),
    needsMobileConfirmation: payload.needs_mobile_confirmation === true,
    needsEmailConfirmation: payload.needs_email_confirmation === true
  };
}

// src/background/p2p-trade-send.ts
var logger2 = createLogger("p2p-trade-send");
var TAB_READY_TIMEOUT_MS = 2e4;
var TAB_POLL_MS = 400;
async function fetchInstruction(orderId) {
  const base = await getApiBase();
  let response;
  try {
    response = await fetch(`${base}/p2p/ext/send-task/${encodeURIComponent(orderId)}`, {
      method: "GET",
      // The seller's own csboard session. Without it the backend cannot know
      // whose order this is, and it refuses rather than guessing.
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
  } catch (error) {
    return { ok: false, code: "TASK_UNAVAILABLE", detail: String(error) };
  }
  if (response.status === 401) return { ok: false, code: "NOT_SIGNED_IN_CSBOARD" };
  if (!response.ok) {
    let detail;
    let code;
    try {
      const body = await response.json();
      detail = typeof body?.error === "string" ? body.error : void 0;
      code = typeof body?.code === "string" && body.code.length > 0 && body.code.length <= 64 ? body.code : void 0;
    } catch {
    }
    return { ok: false, code: code ?? "TASK_UNAVAILABLE", detail };
  }
  try {
    return await response.json();
  } catch (error) {
    return { ok: false, code: "TASK_UNAVAILABLE", detail: String(error) };
  }
}
async function openTradeTab(tradeUrl) {
  const tab = await chrome.tabs.create({ url: tradeUrl, active: true });
  return typeof tab.id === "number" ? tab.id : null;
}
async function commandTab(tabId, command) {
  const deadline = Date.now() + TAB_READY_TIMEOUT_MS;
  let lastError = "";
  while (Date.now() < deadline) {
    try {
      const result = await chrome.tabs.sendMessage(tabId, command);
      if (result && typeof result === "object") return result;
      lastError = "empty reply";
    } catch (error) {
      lastError = String(error);
    }
    await new Promise((resolve) => {
      setTimeout(resolve, TAB_POLL_MS);
    });
  }
  return { ok: false, code: "TAB_UNREACHABLE", detail: lastError };
}
async function reportSent(instruction, result) {
  const base = await getApiBase();
  const batch = batchOf(instruction);
  const givenAssetIds = batch.map((entry) => entry.assetId);
  const single = batch.length === 1;
  const response = await fetch(
    `${base}/p2p/ext/${single ? "annotate-trade" : "annotate-trade-batch"}`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...single ? { orderId: instruction.orderId } : { orderIds: batch.map((entry) => entry.orderId) },
        steamTradeOfferId: result.steamTradeOfferId,
        givenAssetIds,
        partnerSteamId: instruction.partnerSteamId,
        needsMobileConfirmation: result.needsMobileConfirmation,
        needsEmailConfirmation: result.needsEmailConfirmation
      })
    }
  );
  if (!response.ok) {
    logger2.warn("Trade sent but annotate failed", {
      orderId: instruction.orderId,
      status: response.status
    });
  }
}
var SESSION_ID_PAGE = "https://steamcommunity.com/market/";
async function readSessionId() {
  try {
    const response = await fetch(SESSION_ID_PAGE, {
      credentials: "include",
      cache: "no-store"
    });
    if (!response.ok) return null;
    const html = await response.text();
    const match = /g_sessionID\s*=\s*"([^"]+)"/.exec(html);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}
function batchOf(instruction) {
  const batch = instruction.batch?.length ? instruction.batch : [{ orderId: instruction.orderId, assetId: instruction.assetId }];
  return batch.some((entry) => entry.assetId === instruction.assetId) ? batch : [{ orderId: instruction.orderId, assetId: instruction.assetId }, ...batch];
}
async function sendFromBackground(instruction, partner) {
  const sessionId = await readSessionId();
  if (!sessionId) return { ok: false, code: "NO_STEAM_SESSION" };
  return postTradeOffer({
    sessionId,
    partnerSteamId: partner.partnerSteamId,
    partnerToken: partner.partnerToken,
    giveAssetIds: batchOf(instruction).map((entry) => entry.assetId),
    appId: instruction.appId,
    contextId: instruction.contextId,
    message: instruction.message
    // No referer: fetch cannot set it, the declarative rule does.
  });
}
async function reportFailure(orderId, outcome) {
  try {
    const base = await getApiBase();
    await fetch(`${base}/p2p/ext/send-failed`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, code: outcome.code, detail: outcome.detail?.slice(0, 1e3) })
    });
  } catch {
  }
}
async function sendP2PTradeForOrder(orderId) {
  const instruction = await fetchInstruction(orderId);
  if ("ok" in instruction) return instruction;
  const partner = parseTradeUrl(instruction.partnerTradeUrl);
  if (!partner) {
    return { ok: false, code: "TASK_UNAVAILABLE", detail: "buyer trade url is not usable" };
  }
  const direct = await sendFromBackground(instruction, partner);
  if (direct.ok) {
    await reportSent(instruction, direct);
    registerP2PTrackAlarm(TRACK_PERIOD_FAST_MINUTES);
    return {
      ok: true,
      steamTradeOfferId: direct.steamTradeOfferId,
      needsMobileConfirmation: direct.needsMobileConfirmation
    };
  }
  const worthATab = direct.code === "NO_STEAM_SESSION" || direct.code === "UNKNOWN";
  if (!worthATab) {
    await reportFailure(instruction.orderId, direct);
    return direct;
  }
  logger2.warn("Background send did not go through, falling back to the trade tab", {
    orderId,
    code: direct.code
  });
  const tabId = await openTradeTab(instruction.partnerTradeUrl);
  if (tabId === null) return { ok: false, code: "TAB_UNREACHABLE" };
  try {
    const result = await commandTab(tabId, {
      type: P2P_TAB_SEND_COMMAND,
      orderId: instruction.orderId,
      assetId: instruction.assetId,
      assetIds: batchOf(instruction).map((entry) => entry.assetId),
      appId: instruction.appId,
      contextId: instruction.contextId,
      partnerSteamId: partner.partnerSteamId,
      partnerToken: partner.partnerToken,
      message: instruction.message
    });
    if (!result.ok) {
      await reportFailure(instruction.orderId, result);
      return result;
    }
    await reportSent(instruction, result);
    registerP2PTrackAlarm(TRACK_PERIOD_FAST_MINUTES);
    return {
      ok: true,
      steamTradeOfferId: result.steamTradeOfferId,
      needsMobileConfirmation: result.needsMobileConfirmation
    };
  } finally {
    try {
      await chrome.tabs.remove(tabId);
    } catch {
    }
  }
}

// src/background/topup-deal-send.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/background/steam-web-session.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var SESSION_PAGE = "https://steamcommunity.com/market/";
async function readSteamWebSession() {
  try {
    const response = await fetch(SESSION_PAGE, { credentials: "include", cache: "no-store" });
    if (!response.ok) return null;
    const html = await response.text();
    const sessionId = /g_sessionID\s*=\s*"([^"]+)"/.exec(html)?.[1];
    if (!sessionId) return null;
    const steamId = /g_steamID\s*=\s*"(\d{17})"/.exec(html)?.[1] ?? null;
    return { sessionId, steamId };
  } catch {
    return null;
  }
}

// src/background/topup-deal-send.ts
var logger3 = createLogger("topup-deal-send");
async function fetchTask(dealId) {
  const base = await getApiBase();
  let response;
  try {
    response = await fetch(`${base}/top-up-deals/ext/send-task/${encodeURIComponent(dealId)}`, {
      method: "GET",
      // The sender's own csboard session. Without it the backend cannot know
      // whose deal this is, and it refuses rather than guessing.
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
  } catch (error) {
    return { ok: false, code: "TASK_UNAVAILABLE", detail: String(error) };
  }
  if (response.status === 401) return { ok: false, code: "NOT_SIGNED_IN_CSBOARD" };
  if (!response.ok) {
    let detail;
    try {
      const body = await response.json();
      detail = body?.message ?? body?.error;
    } catch {
      detail = `HTTP ${response.status}`;
    }
    return { ok: false, code: "TASK_UNAVAILABLE", detail };
  }
  try {
    return await response.json();
  } catch (error) {
    return { ok: false, code: "TASK_UNAVAILABLE", detail: String(error) };
  }
}
async function reportSent2(task, steamTradeOfferId) {
  const base = await getApiBase();
  try {
    const response = await fetch(`${base}/top-up-deals/ext/annotate-trade`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dealId: task.dealId, steamTradeOfferId })
    });
    if (!response.ok) {
      logger3.warn("Trade sent but annotate failed", { dealId: task.dealId, status: response.status });
    }
  } catch (error) {
    logger3.warn("Trade sent but annotate threw", { dealId: task.dealId, error: String(error) });
  }
}
async function sendTopUpDealTrade(dealId) {
  const task = await fetchTask(dealId);
  if ("ok" in task) return task;
  const partner = parseTradeUrl(task.partnerTradeUrl);
  if (!partner) {
    return { ok: false, code: "PARTNER_UNAVAILABLE", detail: "their trade link is not usable" };
  }
  const receiveAssetIds = Array.isArray(task.assetIdsToReceive) && task.assetIdsToReceive.length > 0 ? task.assetIdsToReceive.filter((id) => typeof id === "string" && id.length > 0) : task.assetIdToReceive ? [task.assetIdToReceive] : [];
  if (!task.assetIdsToGive?.length || receiveAssetIds.length === 0 || Array.isArray(task.assetIdsToReceive) && receiveAssetIds.length !== task.assetIdsToReceive.length) {
    return { ok: false, code: "TASK_UNAVAILABLE", detail: "the deal is missing its items" };
  }
  const session = await readSteamWebSession();
  if (!session) return { ok: false, code: "NO_STEAM_SESSION" };
  const result = await postTradeOffer({
    sessionId: session.sessionId,
    partnerSteamId: partner.partnerSteamId,
    partnerToken: partner.partnerToken,
    giveAssetIds: task.assetIdsToGive,
    receiveAssetIds,
    appId: task.appId,
    contextId: task.contextId,
    message: task.message
    // No referer: fetch cannot set it, the declarative rule in
    // steamcommunity_ruleset.json does. Remove that rule and this fails with a
    // Steam error that reads like a session problem.
  });
  if (!result.ok) return result;
  await reportSent2(task, result.steamTradeOfferId);
  return {
    ok: true,
    steamTradeOfferId: result.steamTradeOfferId,
    needsMobileConfirmation: result.needsMobileConfirmation === true
  };
}

// src/background/p2p-trade-cancel.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var logger4 = createLogger("p2p-cancel");
var TAB_READY_TIMEOUT_MS2 = 2e4;
var TAB_POLL_MS2 = 400;
var MAX_CANCELS_PER_PASS = 5;
var MAX_SINGLE_READS_PER_PASS = 5;
var CANCEL_ATTEMPTS_KEY = "csboard_p2p_cancel_attempts";
var MAX_CANCEL_ATTEMPTS = 6;
var CANCEL_BACKOFF_BASE_MS = 3 * 6e4;
var CANCEL_BACKOFF_CAP_MS = 6 * 60 * 6e4;
async function readAttempts() {
  try {
    const stored = await chrome.storage.local.get(CANCEL_ATTEMPTS_KEY);
    const value = stored?.[CANCEL_ATTEMPTS_KEY];
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}
async function writeAttempts(map, liveOrderIds) {
  const pruned = {};
  for (const [orderId, record] of Object.entries(map)) {
    if (liveOrderIds.has(orderId)) pruned[orderId] = record;
  }
  try {
    await chrome.storage.local.set({ [CANCEL_ATTEMPTS_KEY]: pruned });
  } catch {
  }
}
function backoffMs(attempt) {
  return Math.min(CANCEL_BACKOFF_BASE_MS * 2 ** attempt, CANCEL_BACKOFF_CAP_MS);
}
var OFFER_DEAD_STATES = /* @__PURE__ */ new Set([1, 4, 5, 6, 7, 8, 10]);
var OFFER_ACCEPTED_STATE = 3;
function classifyQueuedOffer(state) {
  if (state === void 0 || state === null) return "missing";
  if (OFFER_DEAD_STATES.has(state)) return "dead";
  if (state === OFFER_ACCEPTED_STATE) return "accepted";
  return "live";
}
async function readPendingCancellations() {
  const base = await getApiBase();
  let response;
  try {
    response = await fetch(`${base}/p2p/ext/pending-cancellations`, {
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
  } catch {
    return [];
  }
  if (!response.ok) return [];
  let body;
  try {
    body = await response.json();
  } catch {
    return [];
  }
  const rows = body?.orders;
  if (!Array.isArray(rows)) return [];
  const pending = [];
  for (const row of rows) {
    const orderId = row["orderId"];
    const offerId = row["steamTradeOfferId"];
    if (typeof orderId === "string" && typeof offerId === "string" && offerId.length > 0) {
      const name = row["marketHashName"];
      pending.push({
        orderId,
        steamTradeOfferId: offerId,
        marketHashName: typeof name === "string" ? name : null
      });
    }
  }
  return pending;
}
async function openOfferTab(steamTradeOfferId) {
  const tab = await chrome.tabs.create({
    url: `https://steamcommunity.com/tradeoffer/${encodeURIComponent(steamTradeOfferId)}/`,
    active: false
  });
  return typeof tab.id === "number" ? tab.id : null;
}
async function commandTab2(tabId, command) {
  const deadline = Date.now() + TAB_READY_TIMEOUT_MS2;
  let lastError = "";
  while (Date.now() < deadline) {
    try {
      const result = await chrome.tabs.sendMessage(tabId, command);
      if (result && typeof result === "object") return result;
      lastError = "empty reply";
    } catch (error) {
      lastError = String(error);
    }
    await new Promise((resolve) => {
      setTimeout(resolve, TAB_POLL_MS2);
    });
  }
  return { ok: false, code: "TAB_UNREACHABLE", detail: lastError };
}
async function cancelOfferInTab(steamTradeOfferId, ref) {
  const tabId = await openOfferTab(steamTradeOfferId);
  if (tabId === null) return { ok: false, code: "TAB_UNREACHABLE" };
  try {
    return await commandTab2(tabId, {
      type: P2P_TAB_CANCEL_COMMAND,
      ref,
      steamTradeOfferId
    });
  } finally {
    try {
      await chrome.tabs.remove(tabId);
    } catch {
    }
  }
}
async function confirmCancelled(item) {
  const base = await getApiBase();
  try {
    await fetch(`${base}/p2p/ext/confirm-cancel`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderId: item.orderId,
        steamTradeOfferId: item.steamTradeOfferId
      })
    });
  } catch (error) {
    logger4.warn("Could not confirm cancellation", { orderId: item.orderId, error: String(error) });
  }
}
async function runP2PCancellations(readOffers, readOfferState) {
  const queue = await readPendingCancellations();
  if (queue.length === 0) return;
  const liveOrderIds = new Set(queue.map((item) => item.orderId));
  const attempts = await readAttempts();
  const tally = {
    queued: queue.length,
    alreadyDead: 0,
    cancelled: 0,
    refused: 0,
    confirmed: 0,
    stillLive: 0,
    accepted: 0,
    singleReads: 0,
    unread: 0
  };
  registerP2PTrackAlarm(TRACK_PERIOD_FAST_MINUTES);
  let before;
  try {
    before = new Map((await readOffers()).map((offer) => [offer.offerId, offer.state]));
  } catch (error) {
    logger4.warn("Could not read Steam offers before cancelling", { error: String(error) });
    return;
  }
  let budgetedReads = 0;
  const verdictFor = async (item, listState, budgeted) => {
    const fromList = classifyQueuedOffer(listState);
    if (fromList !== "missing") return fromList;
    if (budgeted) {
      if (budgetedReads >= MAX_SINGLE_READS_PER_PASS) return "unread";
      budgetedReads += 1;
    }
    tally.singleReads += 1;
    let state;
    try {
      state = await readOfferState(item.steamTradeOfferId);
    } catch (error) {
      logger4.warn("Could not read a queued offer on its own; skipping it this pass", {
        orderId: item.orderId,
        steamTradeOfferId: item.steamTradeOfferId,
        error: String(error)
      });
      return "unread";
    }
    const single = classifyQueuedOffer(state);
    if (single === "missing") {
      logger4.warn("Steam gave no state for a queued offer; skipping it this pass", {
        orderId: item.orderId,
        steamTradeOfferId: item.steamTradeOfferId
      });
      return "unread";
    }
    logger4.info("Queued offer was not in the list; read it on its own", {
      orderId: item.orderId,
      steamTradeOfferId: item.steamTradeOfferId,
      state,
      verdict: single
    });
    return single;
  };
  const alreadyDead = [];
  const work = [];
  for (const item of queue) {
    const verdict = await verdictFor(item, before.get(item.steamTradeOfferId), true);
    if (verdict === "unread") {
      tally.unread += 1;
      continue;
    }
    if (verdict === "dead") {
      alreadyDead.push(item);
      continue;
    }
    if (verdict === "accepted") {
      tally.accepted += 1;
      delete attempts[item.orderId];
      continue;
    }
    const record = attempts[item.orderId];
    if (record && (record.n >= MAX_CANCEL_ATTEMPTS || Date.now() < record.nextAt)) continue;
    work.push(item);
  }
  for (const item of alreadyDead.slice(0, MAX_CANCELS_PER_PASS)) {
    await confirmCancelled(item);
    delete attempts[item.orderId];
    tally.alreadyDead += 1;
    tally.confirmed += 1;
  }
  if (alreadyDead.length > MAX_CANCELS_PER_PASS) {
    logger4.info("More already-dead offers than one pass confirms", { queued: alreadyDead.length });
  }
  if (work.length === 0) {
    await writeAttempts(attempts, liveOrderIds);
    logger4.info("Cancellation pass", tally);
    return;
  }
  const batch = work.slice(0, MAX_CANCELS_PER_PASS);
  if (work.length > batch.length) {
    logger4.info("Cancellation queue longer than one pass", {
      queued: work.length,
      thisPass: batch.length
    });
  }
  for (const item of batch) {
    const result = await cancelOfferInTab(item.steamTradeOfferId, item.orderId);
    if (!result.ok) {
      const n = (attempts[item.orderId]?.n ?? 0) + 1;
      attempts[item.orderId] = { n, nextAt: Date.now() + backoffMs(n) };
      logger4.warn("Cancel refused", {
        orderId: item.orderId,
        code: result.code,
        detail: result.detail,
        attempt: n,
        givingUp: n >= MAX_CANCEL_ATTEMPTS
      });
      tally.refused += 1;
    } else {
      tally.cancelled += 1;
    }
  }
  let after;
  try {
    after = new Map((await readOffers()).map((offer) => [offer.offerId, offer.state]));
  } catch (error) {
    logger4.warn("Could not verify cancellations", { error: String(error) });
    await writeAttempts(attempts, liveOrderIds);
    logger4.info("Cancellation pass", { ...tally, verifyFailed: true });
    return;
  }
  for (const item of batch) {
    const state = after.get(item.steamTradeOfferId);
    const verdict = await verdictFor(item, state, false);
    if (verdict === "dead") {
      await confirmCancelled(item);
      delete attempts[item.orderId];
      tally.confirmed += 1;
      logger4.info("Offer cancelled and verified", {
        orderId: item.orderId,
        steamTradeOfferId: item.steamTradeOfferId,
        state: state ?? "read-on-its-own"
      });
      continue;
    }
    if (verdict === "accepted") {
      tally.accepted += 1;
      delete attempts[item.orderId];
      logger4.warn("Offer was accepted, not cancelled", {
        orderId: item.orderId,
        steamTradeOfferId: item.steamTradeOfferId
      });
      continue;
    }
    if (verdict === "unread") {
      tally.unread += 1;
      continue;
    }
    tally.stillLive += 1;
    logger4.warn("Cancelled but not yet confirmed dead by Steam", {
      orderId: item.orderId,
      steamTradeOfferId: item.steamTradeOfferId,
      steamState: state ?? "read-on-its-own"
    });
    if (!attempts[item.orderId]) {
      attempts[item.orderId] = { n: 1, nextAt: Date.now() + backoffMs(1) };
    }
  }
  await writeAttempts(attempts, liveOrderIds);
  logger4.info("Cancellation pass", tally);
}

// src/background/trade-task-run.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/trade-task-protocol.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var TRADE_TASK_ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;
var STEAM_ID64_PATTERN = /^\d{17}$/;
var ASSET_ID_PATTERN = /^\d{1,20}$/;
var STEAM_OFFER_ID_PATTERN = /^\d{1,20}$/;
var TRADE_TASK_MESSAGE_MAX = 128;
var TRADE_TASK_MAX_OFFERS = 15;
var MAX_ASSETS_PER_SIDE = 256;
var MAX_WATCH_ROWS = 200;
var REPORTABLE_SEND_CODES = /* @__PURE__ */ new Set([
  "RATE_LIMITED",
  "NO_STEAM_SESSION",
  "STEAM_REFUSED",
  "PARTNER_UNAVAILABLE",
  "ITEM_NOT_IN_INVENTORY",
  "UNKNOWN"
]);
function toTradeTaskFailureCode(code) {
  return REPORTABLE_SEND_CODES.has(code) ? code : "UNKNOWN";
}
var OFFER_STATE_ACTIVE = 2;
var OFFER_STATE_NEEDS_CONFIRMATION = 9;
function isLiveOfferState(state) {
  return state === OFFER_STATE_ACTIVE || state === OFFER_STATE_NEEDS_CONFIRMATION;
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function readAssetIds(value) {
  if (!Array.isArray(value) || value.length > MAX_ASSETS_PER_SIDE) return null;
  const ids = [];
  for (const id of value) {
    if (typeof id !== "string" || !ASSET_ID_PATTERN.test(id)) return null;
    ids.push(id);
  }
  return new Set(ids).size === ids.length ? ids : null;
}
function readOffer(value) {
  if (!isRecord(value)) return null;
  const offerId = value["offerId"];
  const partnerSteamId = value["partnerSteamId"];
  const partnerTradeUrl = value["partnerTradeUrl"];
  const message = value["message"];
  if (typeof offerId !== "string" || !TRADE_TASK_ID_PATTERN.test(offerId)) return null;
  if (typeof partnerSteamId !== "string" || !STEAM_ID64_PATTERN.test(partnerSteamId)) return null;
  if (typeof partnerTradeUrl !== "string" || partnerTradeUrl.length > 512) return null;
  if (value["appId"] !== 730 || value["contextId"] !== "2") return null;
  if (message !== null && (typeof message !== "string" || message.length > TRADE_TASK_MESSAGE_MAX)) {
    return null;
  }
  const assetIdsToGive = readAssetIds(value["assetIdsToGive"]);
  const assetIdsToReceive = readAssetIds(value["assetIdsToReceive"]);
  if (!assetIdsToGive || !assetIdsToReceive) return null;
  if (assetIdsToGive.length === 0 && assetIdsToReceive.length === 0) return null;
  return {
    offerId,
    partnerSteamId,
    partnerTradeUrl,
    assetIdsToGive,
    assetIdsToReceive,
    appId: 730,
    contextId: "2",
    message
  };
}
function parseTradeTask(value, expectedTaskId) {
  if (!isRecord(value)) return null;
  if (value["taskId"] !== expectedTaskId) return null;
  const senderSteamId = value["senderSteamId"];
  if (typeof senderSteamId !== "string" || !STEAM_ID64_PATTERN.test(senderSteamId)) return null;
  const rawOffers = value["offers"];
  if (!Array.isArray(rawOffers) || rawOffers.length > TRADE_TASK_MAX_OFFERS) return null;
  const offers = [];
  for (const raw of rawOffers) {
    const offer = readOffer(raw);
    if (!offer) return null;
    offers.push(offer);
  }
  if (new Set(offers.map((offer) => offer.offerId)).size !== offers.length) return null;
  return { taskId: expectedTaskId, senderSteamId, offers };
}
function readWatchEntries(value) {
  if (!Array.isArray(value)) return [];
  const entries = [];
  for (const row of value.slice(0, MAX_WATCH_ROWS)) {
    if (!isRecord(row)) continue;
    const offerId = row["offerId"];
    const steamTradeOfferId = row["steamTradeOfferId"];
    if (typeof offerId !== "string" || !TRADE_TASK_ID_PATTERN.test(offerId)) continue;
    if (typeof steamTradeOfferId !== "string" || !STEAM_OFFER_ID_PATTERN.test(steamTradeOfferId)) continue;
    entries.push({ offerId, steamTradeOfferId });
  }
  return entries;
}
function parseTradeTaskWatchList(value) {
  if (!isRecord(value)) return { watch: [], cancel: [] };
  return {
    watch: readWatchEntries(value["watch"]),
    cancel: readWatchEntries(value["cancel"])
  };
}
function isSameOffer(offer, sent) {
  if (sent.partnerSteamId !== offer.partnerSteamId) return false;
  const sameSet = (a, b) => {
    if (!b || a.length !== b.length) return false;
    const set = new Set(b);
    return a.every((id) => set.has(id));
  };
  return sameSet(offer.assetIdsToGive, sent.givenAssetIds) && sameSet(offer.assetIdsToReceive, sent.receivedAssetIds);
}

// src/background/trade-task-run.ts
var logger5 = createLogger("trade-task-run");
var PACE_MIN_MS = 2e3;
var PACE_SPREAD_MS = 2e3;
var BATCH_STOPPING_CODES = /* @__PURE__ */ new Set(["RATE_LIMITED", "NO_STEAM_SESSION"]);
var EMPTY_SUMMARY = { sent: 0, failed: 0, duplicates: 0, stoppedOn: null };
var runsInFlight = /* @__PURE__ */ new Map();
function startTradeTaskRun(taskId, deps = {}) {
  const existing = runsInFlight.get(taskId);
  if (existing) return { alreadyRunning: true, done: existing };
  const done = runTradeTask(taskId, deps).catch((error) => {
    logger5.warn("Trade task run failed", { taskId, error: String(error) });
    return EMPTY_SUMMARY;
  }).finally(() => {
    if (runsInFlight.get(taskId) === done) runsInFlight.delete(taskId);
  });
  runsInFlight.set(taskId, done);
  return { alreadyRunning: false, done };
}
async function fetchTask2(taskId) {
  const base = await getApiBase();
  let response;
  try {
    response = await fetch(`${base}/trade-tasks/ext/${encodeURIComponent(taskId)}`, {
      method: "GET",
      // The user's own csboard session: the backend answers 403 `not_your_task`
      // for anybody else's task rather than guessing.
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
  } catch (error) {
    logger5.warn("Could not fetch the trade task", { taskId, error: String(error) });
    return null;
  }
  if (!response.ok) {
    let code = null;
    try {
      code = (await response.json())?.code ?? null;
    } catch {
    }
    logger5.warn("Backend refused the trade task", { taskId, status: response.status, code });
    return null;
  }
  let body;
  try {
    body = await response.json();
  } catch {
    return null;
  }
  const task = parseTradeTask(body, taskId);
  if (!task) logger5.warn("Trade task is off-contract; nothing sent", { taskId });
  return task;
}
async function report(path, body) {
  try {
    const base = await getApiBase();
    const response = await fetch(`${base}/trade-tasks/ext/${path}`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!response.ok) logger5.warn("Trade task report refused", { path, status: response.status });
  } catch (error) {
    logger5.warn("Trade task report failed", { path, error: String(error) });
  }
}
function reportSent3(task, offer, steamTradeOfferId, needsMobileConfirmation) {
  return report("offer-sent", {
    taskId: task.taskId,
    offerId: offer.offerId,
    steamTradeOfferId,
    needsMobileConfirmation
  });
}
function reportFailed(task, offer, code, detail) {
  return report("offer-failed", {
    taskId: task.taskId,
    offerId: offer.offerId,
    code,
    ...detail ? { detail: detail.slice(0, 500) } : {}
  });
}
async function keepWorkerAwake() {
  try {
    await chrome.runtime.getPlatformInfo();
  } catch {
  }
}
async function readSentOffersForGuard(deps) {
  if (!deps.readSentOffers) return [];
  try {
    return [...await deps.readSentOffers()];
  } catch (error) {
    logger5.warn("Duplicate guard could not read sent offers; sending without it", { error: String(error) });
    return [];
  }
}
async function runTradeTask(taskId, deps = {}) {
  const sleep2 = deps.sleep ?? ((ms) => new Promise((resolve) => {
    setTimeout(resolve, ms);
  }));
  const random = deps.random ?? Math.random;
  const summary = { sent: 0, failed: 0, duplicates: 0, stoppedOn: null };
  const task = await fetchTask2(taskId);
  if (!task || task.offers.length === 0) return summary;
  const session = await (deps.readSession ?? readSteamWebSession)();
  const first = task.offers[0];
  if (!session?.steamId) {
    if (first) await reportFailed(task, first, "NO_STEAM_SESSION");
    summary.failed += 1;
    summary.stoppedOn = "NO_STEAM_SESSION";
    return summary;
  }
  if (session.steamId !== task.senderSteamId) {
    for (const offer of task.offers) await reportFailed(task, offer, "WRONG_STEAM_ACCOUNT");
    summary.failed += task.offers.length;
    summary.stoppedOn = "WRONG_STEAM_ACCOUNT";
    return summary;
  }
  const sentOffers = await readSentOffersForGuard(deps);
  let posted = false;
  for (const offer of task.offers) {
    const partner = parseTradeUrl(offer.partnerTradeUrl);
    if (!partner || partner.partnerSteamId !== offer.partnerSteamId) {
      await reportFailed(task, offer, "PARTNER_MISMATCH");
      summary.failed += 1;
      continue;
    }
    const existing = sentOffers.find((sent) => isLiveOfferState(sent.state) && isSameOffer(offer, sent));
    if (existing) {
      await reportSent3(task, offer, existing.offerId, existing.state === OFFER_STATE_NEEDS_CONFIRMATION);
      summary.duplicates += 1;
      continue;
    }
    if (posted) {
      await keepWorkerAwake();
      await sleep2(PACE_MIN_MS + Math.floor(random() * PACE_SPREAD_MS));
    }
    posted = true;
    const result = await postTradeOffer({
      sessionId: session.sessionId,
      partnerSteamId: partner.partnerSteamId,
      partnerToken: partner.partnerToken,
      giveAssetIds: offer.assetIdsToGive,
      receiveAssetIds: offer.assetIdsToReceive,
      allowEmptyGive: true,
      appId: offer.appId,
      contextId: offer.contextId,
      message: offer.message ?? ""
      // No referer: fetch cannot set it, the declarative rule does.
    });
    if (result.ok) {
      await reportSent3(task, offer, result.steamTradeOfferId, result.needsMobileConfirmation === true);
      summary.sent += 1;
      sentOffers.push({
        offerId: result.steamTradeOfferId,
        state: result.needsMobileConfirmation ? OFFER_STATE_NEEDS_CONFIRMATION : 2,
        partnerSteamId: offer.partnerSteamId,
        givenAssetIds: offer.assetIdsToGive,
        receivedAssetIds: offer.assetIdsToReceive
      });
      registerP2PTrackAlarm(TRACK_PERIOD_FAST_MINUTES);
      continue;
    }
    await reportFailed(task, offer, toTradeTaskFailureCode(result.code), result.detail);
    summary.failed += 1;
    if (BATCH_STOPPING_CODES.has(result.code)) {
      summary.stoppedOn = result.code;
      logger5.warn("Trade task stopped; the rest lapse and are re-queued", { taskId, code: result.code });
      break;
    }
  }
  logger5.info("Trade task run", { taskId, ...summary });
  return summary;
}

// src/background/trade-task-tracker.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var logger6 = createLogger("trade-task-tracker");
var MAX_TRADE_TASK_CANCELS_PER_PASS = 5;
var MAX_SINGLE_READS_PER_PASS2 = 10;
var CANCEL_ATTEMPTS_KEY2 = "csboard_trade_task_cancel_attempts";
var MAX_CANCEL_ATTEMPTS2 = 6;
var CANCEL_BACKOFF_BASE_MS2 = 3 * 6e4;
var CANCEL_BACKOFF_CAP_MS2 = 6 * 60 * 6e4;
async function readWatchList() {
  const base = await getApiBase();
  let response;
  try {
    response = await fetch(`${base}/trade-tasks/ext/watch`, {
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
  } catch {
    return { watch: [], cancel: [] };
  }
  if (!response.ok) return { watch: [], cancel: [] };
  try {
    return parseTradeTaskWatchList(await response.json());
  } catch {
    return { watch: [], cancel: [] };
  }
}
async function reportStates(states) {
  if (states.length === 0) return;
  try {
    const base = await getApiBase();
    const response = await fetch(`${base}/trade-tasks/ext/offer-state`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ states })
    });
    if (!response.ok) logger6.warn("Offer-state report refused", { status: response.status });
  } catch (error) {
    logger6.warn("Offer-state report failed", { error: String(error) });
  }
}
async function readAttempts2() {
  try {
    const stored = await chrome.storage.local.get(CANCEL_ATTEMPTS_KEY2);
    const value = stored?.[CANCEL_ATTEMPTS_KEY2];
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}
async function writeAttempts2(map, live) {
  const pruned = {};
  for (const [id, record] of Object.entries(map)) if (live.has(id)) pruned[id] = record;
  try {
    await chrome.storage.local.set({ [CANCEL_ATTEMPTS_KEY2]: pruned });
  } catch {
  }
}
function backoffMs2(attempt) {
  return Math.min(CANCEL_BACKOFF_BASE_MS2 * 2 ** attempt, CANCEL_BACKOFF_CAP_MS2);
}
function dedupe(entries) {
  const seen = /* @__PURE__ */ new Set();
  return entries.filter((entry) => {
    const key = `${entry.offerId}:${entry.steamTradeOfferId}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function listOf(offers) {
  return new Map(offers.map((offer) => [offer.offerId, offer]));
}
async function runTradeTaskTracking(deps) {
  const list = await readWatchList();
  const all = dedupe([...list.watch, ...list.cancel]);
  if (all.length === 0) return { watched: 0, reported: 0, cancelled: 0 };
  registerP2PTrackAlarm(TRACK_PERIOD_FAST_MINUTES);
  let byId;
  try {
    byId = listOf(await deps.readSentOffers());
  } catch (error) {
    logger6.warn("Could not read sent offers for trade tasks", { error: String(error) });
    byId = /* @__PURE__ */ new Map();
  }
  let singleReads = 0;
  const stateOf = async (entry, from, budgeted) => {
    const listed = from.get(entry.steamTradeOfferId);
    if (listed && listed.state > 0) {
      return {
        offerId: entry.offerId,
        steamTradeOfferId: entry.steamTradeOfferId,
        state: listed.state,
        ...listed.updatedAt ? { timeUpdated: listed.updatedAt } : {}
      };
    }
    if (budgeted) {
      if (singleReads >= MAX_SINGLE_READS_PER_PASS2) return null;
      singleReads += 1;
    }
    try {
      const state = await deps.readOfferState(entry.steamTradeOfferId);
      return state === null ? null : { offerId: entry.offerId, steamTradeOfferId: entry.steamTradeOfferId, state };
    } catch {
      return null;
    }
  };
  const states = [];
  for (const entry of all) {
    const row = await stateOf(entry, byId, true);
    if (row) states.push(row);
  }
  await reportStates(states);
  const stateByKey = new Map(states.map((row) => [`${row.offerId}:${row.steamTradeOfferId}`, row.state]));
  const attempts = await readAttempts2();
  const liveCancelIds = new Set(list.cancel.map((entry) => entry.offerId));
  const due = dedupe(list.cancel).filter((entry) => {
    if (!isLiveOfferState(stateByKey.get(`${entry.offerId}:${entry.steamTradeOfferId}`))) return false;
    const record = attempts[entry.offerId];
    return !record || record.n < MAX_CANCEL_ATTEMPTS2 && Date.now() >= record.nextAt;
  });
  const batch = due.slice(0, MAX_TRADE_TASK_CANCELS_PER_PASS);
  if (batch.length === 0) {
    await writeAttempts2(attempts, liveCancelIds);
    return { watched: all.length, reported: states.length, cancelled: 0 };
  }
  const cancel = deps.cancelOffer ?? cancelOfferInTab;
  let cancelled = 0;
  for (const entry of batch) {
    const result = await cancel(entry.steamTradeOfferId, entry.offerId);
    if (result.ok) {
      cancelled += 1;
      continue;
    }
    const n = (attempts[entry.offerId]?.n ?? 0) + 1;
    attempts[entry.offerId] = { n, nextAt: Date.now() + backoffMs2(n) };
    logger6.warn("Trade task cancel refused", {
      offerId: entry.offerId,
      code: result.code,
      attempt: n,
      givingUp: n >= MAX_CANCEL_ATTEMPTS2
    });
  }
  let after;
  try {
    after = listOf(await deps.rereadSentOffers());
  } catch (error) {
    logger6.warn("Could not re-read offers after cancelling", { error: String(error) });
    after = /* @__PURE__ */ new Map();
  }
  const proof = [];
  for (const entry of batch) {
    const row = await stateOf(entry, after, false);
    if (!row) continue;
    proof.push(row);
    if (isLiveOfferState(row.state) && !attempts[entry.offerId]) {
      attempts[entry.offerId] = { n: 1, nextAt: Date.now() + backoffMs2(1) };
    } else if (!isLiveOfferState(row.state)) {
      delete attempts[entry.offerId];
    }
  }
  await reportStates(proof);
  await writeAttempts2(attempts, liveCancelIds);
  logger6.info("Trade task tracking", {
    watched: all.length,
    reported: states.length,
    cancelled,
    proven: proof.length
  });
  return { watched: all.length, reported: states.length, cancelled };
}

// src/background/gift-auto-accept.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/storage.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/types.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var SteamId64 = (v) => v;
var AssetId = (v) => v;
var ClassId = (v) => v;
var InstanceId = (v) => v;
var MarketHashName = (v) => v;
function normalizeAvatarUrl(value) {
  if (typeof value !== "string") return null;
  const candidate = value.trim();
  if (!candidate || candidate.length > 2048 || /[\u0000-\u001f\u007f]/.test(candidate)) {
    return null;
  }
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:" || !parsed.hostname || parsed.username || parsed.password) {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}
var STORAGE_KEYS = {
  // No AUTH_TOKEN — we use cookie-based auth (credentials: 'include')
  USER_DATA: "csboard_user_data",
  PRICE_CACHE: "csboard_price_cache",
  SETTINGS: "csboard_settings",
  PENDING_VERIFICATIONS: "csboard_pending_verifications",
  LAST_SEEN_BOARD: "csboard_last_seen_board",
  STORAGE_VERSION: "csboard_storage_version",
  // P2P active trades — polled by alarm for status changes
  P2P_ACTIVE_TRADES: "csboard_p2p_active_trades",
  // CS2 wear/pattern per asset id, so a reloaded page does not re-read a
  // partner's whole Steam inventory for floats it already knows
  ASSET_PROPERTY_CACHE: "csboard_asset_property_cache"
};
var DEFAULT_SETTINGS = {
  enhancementsEnabled: true,
  salesNotifications: true,
  autoAcceptGifts: false,
  showPriceOverlays: true,
  showFloatValues: true,
  notifyNewBoards: true,
  priceSource: "buff163",
  currency: "USD",
  showBuffBuyOrder: true,
  checkBoardsIntervalMinutes: 1,
  followCsboardSettings: true,
  showOnSteam: true,
  showCsboardPricesOnCsfloat: true,
  showBetterBuffOnBuff: false,
  portfolioSyncEnabled: false,
  portfolioSources: {
    inventory: false,
    tradeOffers: false,
    tradeHistory: false,
    marketHistory: false
  }
};
var CSBoardError = class extends Error {
  constructor(message, code, retryable = false, context) {
    super(message);
    this.code = code;
    this.retryable = retryable;
    this.context = context;
    this.name = "CSBoardError";
  }
};

// src/shared/storage.ts
var logger7 = createLogger("storage");
var CURRENT_VERSION = 3;
async function storageGet(key) {
  try {
    const result = await chrome.storage.local.get(key);
    return result[key];
  } catch (err) {
    logger7.error("Storage get failed", { key, error: String(err) });
    return void 0;
  }
}
async function storageSet(key, value) {
  try {
    await chrome.storage.local.set({ [key]: value });
  } catch (err) {
    logger7.error("Storage set failed", { key, error: String(err) });
    throw err;
  }
}
async function getSettings() {
  const settings = await storageGet(STORAGE_KEYS.SETTINGS);
  return {
    ...DEFAULT_SETTINGS,
    ...settings,
    portfolioSources: {
      ...DEFAULT_SETTINGS.portfolioSources,
      ...settings?.portfolioSources ?? {}
    }
  };
}
async function updateSettings(partial) {
  const current = await getSettings();
  const updated = { ...current, ...partial };
  await storageSet(STORAGE_KEYS.SETTINGS, updated);
  return updated;
}
var PRICE_CACHE_TTL_MS = 5 * 60 * 1e3;
var migrations = [
  // Version 1: Initial schema — just ensure defaults exist
  {
    version: 1,
    up: async () => {
      const settings = await storageGet(STORAGE_KEYS.SETTINGS);
      if (!settings) {
        await storageSet(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
      }
    }
  },
  {
    version: 2,
    up: async () => {
      await chrome.storage.local.remove([
        "csboard_steam_access_token",
        "csboard_encrypted_access_token",
        "csboard_access_token_iv"
      ]);
      await chrome.storage.session.remove([
        "csboard_steam_access_token",
        "csboard_session_crypto_key"
      ]);
      const current = await storageGet(STORAGE_KEYS.SETTINGS);
      await storageSet(STORAGE_KEYS.SETTINGS, {
        ...DEFAULT_SETTINGS,
        ...current,
        // Automatic site settings sync was the shipped behavior, so migration
        // preserves it. Portfolio upload remains separately opt-in and off.
        followCsboardSettings: current?.followCsboardSettings ?? true,
        showCsboardPricesOnCsfloat: current?.showCsboardPricesOnCsfloat ?? true,
        portfolioSyncEnabled: current?.portfolioSyncEnabled ?? false,
        portfolioSources: {
          ...DEFAULT_SETTINGS.portfolioSources,
          ...current?.portfolioSources ?? {}
        }
      });
    }
  },
  {
    version: 3,
    up: async () => {
      const current = await storageGet(STORAGE_KEYS.SETTINGS);
      await storageSet(STORAGE_KEYS.SETTINGS, {
        ...DEFAULT_SETTINGS,
        ...current,
        // Buff pages are a newly requested host surface. Existing installs
        // must opt in explicitly before we alter that marketplace UI.
        showBetterBuffOnBuff: current?.showBetterBuffOnBuff ?? false,
        portfolioSources: {
          ...DEFAULT_SETTINGS.portfolioSources,
          ...current?.portfolioSources ?? {}
        }
      });
    }
  },
  {
    version: 4,
    up: async () => {
      const current = await storageGet(STORAGE_KEYS.SETTINGS);
      const wasMuted = current?.enhancementsEnabled === false;
      await storageSet(STORAGE_KEYS.SETTINGS, {
        ...DEFAULT_SETTINGS,
        ...current,
        enhancementsEnabled: true,
        showOnSteam: wasMuted ? false : current?.showOnSteam ?? true,
        showCsboardPricesOnCsfloat: wasMuted ? false : current?.showCsboardPricesOnCsfloat ?? true,
        showBetterBuffOnBuff: wasMuted ? false : current?.showBetterBuffOnBuff ?? false,
        portfolioSources: {
          ...DEFAULT_SETTINGS.portfolioSources,
          ...current?.portfolioSources ?? {}
        }
      });
    }
  }
];
async function runMigrations() {
  const currentVersion = await storageGet(STORAGE_KEYS.STORAGE_VERSION) ?? 0;
  const pending = migrations.filter((m) => m.version > currentVersion).sort((a, b) => a.version - b.version);
  if (pending.length === 0) {
    logger7.debug("No pending migrations");
    return;
  }
  for (const migration of pending) {
    logger7.info(`Running migration v${migration.version}`);
    try {
      await migration.up();
      await storageSet(STORAGE_KEYS.STORAGE_VERSION, migration.version);
    } catch (err) {
      logger7.error(`Migration v${migration.version} failed`, {
        error: String(err)
      });
      throw err;
    }
  }
  logger7.info(`Migrations complete. Storage at v${CURRENT_VERSION}`);
}

// src/shared/gift-offers.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var OFFER_ACTIVE = 2;
var STEAM_ID64_BASE = 76561197960265728n;
function giftOffers(offers) {
  return offers.filter(
    (offer) => offer.direction === "received" && offer.state === OFFER_ACTIVE && offer.givenAssetIds.length === 0 && offer.receivedCount > 0 && offer.escrowEndDate === 0 && /^[0-9]{1,32}$/.test(offer.offerId)
  );
}
function steamId64FromAccountId(accountId) {
  if (!/^[0-9]{1,10}$/.test(accountId)) return null;
  const id = BigInt(accountId);
  if (id <= 0n || id > 0xffffffffn) return null;
  return (STEAM_ID64_BASE + id).toString();
}
var GIFT_CHECK_MAX_OFFERS = 50;
function giftCheckOffers(gifts, names) {
  return gifts.slice(0, GIFT_CHECK_MAX_OFFERS).map((offer) => {
    const partnerSteamId = steamId64FromAccountId(offer.partnerAccountId);
    const items = names?.get(offer.offerId);
    return {
      tradeOfferId: offer.offerId,
      ...partnerSteamId ? { partnerSteamId } : {},
      ...items && items.length > 0 ? { items } : {}
    };
  });
}
function readGiftCheckAnswer(body) {
  const allowed = /* @__PURE__ */ new Set();
  if (!body || typeof body !== "object") return { allowed, awaiting: false };
  const raw = body;
  if (raw.ok !== true || !Array.isArray(raw.allowed)) return { allowed, awaiting: false };
  for (const entry of raw.allowed) {
    const id = entry && typeof entry === "object" ? entry.tradeOfferId : null;
    if (typeof id === "string" && /^[0-9]{1,32}$/.test(id)) allowed.add(id);
  }
  return { allowed, awaiting: raw.awaiting === true };
}
function namedItems(items) {
  if (items.length === 0) return null;
  const out = [];
  for (const item of items) {
    if (typeof item.market_hash_name !== "string" || item.market_hash_name === "") return null;
    out.push(item.market_hash_name);
  }
  return out;
}

// src/background/gift-auto-accept.ts
var logger8 = createLogger("gift-accept");
var MAX_ACCEPTS_PER_PASS = 3;
var MAX_TRIES_PER_OFFER = 2;
var ATTEMPTS_KEY = "csboard_gift_accept_attempts";
var TAB_READY_TIMEOUT_MS3 = 2e4;
var TAB_POLL_MS3 = 400;
async function readAttempts3() {
  try {
    const stored = await chrome.storage.local.get(ATTEMPTS_KEY);
    const value = stored?.[ATTEMPTS_KEY];
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}
async function writeAttempts3(map, live) {
  const pruned = {};
  for (const [offerId, n] of Object.entries(map)) if (live.has(offerId)) pruned[offerId] = n;
  try {
    await chrome.storage.local.set({ [ATTEMPTS_KEY]: pruned });
  } catch {
  }
}
async function acceptInTab(command) {
  const tab = await chrome.tabs.create({
    url: `https://steamcommunity.com/tradeoffer/${encodeURIComponent(command.steamTradeOfferId)}/`,
    active: false
  });
  if (typeof tab.id !== "number") return { ok: false, code: "TAB_UNREACHABLE" };
  const tabId = tab.id;
  try {
    const deadline = Date.now() + TAB_READY_TIMEOUT_MS3;
    let lastError = "";
    while (Date.now() < deadline) {
      try {
        const result = await chrome.tabs.sendMessage(tabId, command);
        if (result && typeof result === "object") return result;
        lastError = "empty reply";
      } catch (error) {
        lastError = String(error);
      }
      await new Promise((resolve) => {
        setTimeout(resolve, TAB_POLL_MS3);
      });
    }
    return { ok: false, code: "TAB_UNREACHABLE", detail: lastError };
  } finally {
    try {
      await chrome.tabs.remove(tabId);
    } catch {
    }
  }
}
async function askCsboard(offers) {
  try {
    const base = await getApiBase();
    const response = await fetch(`${base}/p2p/ext/gift-check`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ offers })
    });
    if (!response.ok) return null;
    return readGiftCheckAnswer(await response.json());
  } catch {
    return null;
  }
}
async function csboardGifts(gifts, readGiftNames) {
  const first = await askCsboard(giftCheckOffers(gifts));
  if (!first) return null;
  const unmatched = gifts.filter((offer) => !first.allowed.has(offer.offerId));
  if (unmatched.length === 0 || !first.awaiting) return first.allowed;
  let names;
  try {
    names = await readGiftNames();
  } catch {
    return first.allowed;
  }
  const named = unmatched.filter((offer) => names.has(offer.offerId));
  if (named.length === 0) return first.allowed;
  const second = await askCsboard(giftCheckOffers(named, names));
  if (!second) return first.allowed;
  return /* @__PURE__ */ new Set([...first.allowed, ...second.allowed]);
}
async function runGiftAutoAccept(readReceived, readGiftNames) {
  const settings = await getSettings();
  if (settings.autoAcceptGifts !== true) return;
  registerP2PTrackAlarm(TRACK_PERIOD_FAST_MINUTES);
  const offers = await readReceived();
  const gifts = giftOffers(offers);
  const attempts = await readAttempts3();
  const tally = { gifts: gifts.length, accepted: 0, failed: 0, skipped: 0, notCsboard: 0 };
  const ours = gifts.length > 0 ? await csboardGifts(gifts, readGiftNames) : /* @__PURE__ */ new Set();
  if (ours === null) {
    logger8.warn("csboard could not be asked which gift offers are its own; none accepted this pass", { gifts: gifts.length });
    return;
  }
  let done = 0;
  for (const offer of gifts) {
    if (!ours.has(offer.offerId)) {
      tally.notCsboard += 1;
      continue;
    }
    if (done >= MAX_ACCEPTS_PER_PASS) break;
    const tries = attempts[offer.offerId] ?? 0;
    const partnerSteamId = steamId64FromAccountId(offer.partnerAccountId);
    if (tries >= MAX_TRIES_PER_OFFER || !partnerSteamId) {
      tally.skipped += 1;
      continue;
    }
    attempts[offer.offerId] = tries + 1;
    done += 1;
    const result = await acceptInTab({
      type: GIFT_TAB_ACCEPT_COMMAND,
      steamTradeOfferId: offer.offerId,
      partnerSteamId
    });
    if (result.ok) {
      tally.accepted += 1;
      logger8.info("Accepted a csboard delivery", { offerId: offer.offerId, items: offer.receivedCount });
    } else {
      tally.failed += 1;
      if (result.code === "NEEDS_CONFIRMATION") attempts[offer.offerId] = MAX_TRIES_PER_OFFER;
      logger8.warn("Could not accept an offer that takes nothing", {
        offerId: offer.offerId,
        code: result.code,
        detail: result.detail
      });
    }
  }
  await writeAttempts3(attempts, new Set(offers.map((offer) => offer.offerId)));
  if (tally.gifts > 0) logger8.info("Gift pass", tally);
}

// src/background/gift-setting-sync.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/gift-setting-sync.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var LOCAL_FLIP_GRACE_MS = 2 * 60 * 1e3;
function decideGiftSetting(input) {
  if (input.remote === null) return { kind: "none", settled: false };
  if (input.now - input.localFlipAt < LOCAL_FLIP_GRACE_MS) return { kind: "none", settled: false };
  if (!input.movedUp && input.local && !input.remote) return { kind: "push-on" };
  if (input.local !== input.remote) return { kind: "adopt", value: input.remote };
  return { kind: "none", settled: true };
}

// src/background/gift-setting-sync.ts
var logger9 = createLogger("gift-setting");
var MOVED_UP_KEY = "csboard_gift_setting_moved_up";
var LOCAL_FLIP_KEY = "csboard_gift_setting_local_change_at";
async function pushToAccount(enabled) {
  try {
    const base = await getApiBase();
    const response = await fetch(`${base}/users/me/trade-prefs`, {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ acceptGifts: enabled })
    });
    return response.ok;
  } catch {
    return false;
  }
}
async function markMovedUp() {
  await chrome.storage.local.set({ [MOVED_UP_KEY]: true }).catch(() => void 0);
}
async function shareLocalGiftFlip(enabled) {
  await chrome.storage.local.set({ [LOCAL_FLIP_KEY]: Date.now() }).catch(() => void 0);
  if (await pushToAccount(enabled)) {
    await markMovedUp();
  } else {
    logger9.warn("Could not share the gift switch with the account", { enabled });
  }
}
async function followAccountGiftSetting(remote) {
  const stored = await chrome.storage.local.get([MOVED_UP_KEY, LOCAL_FLIP_KEY]).catch(() => ({}));
  const record = stored;
  const settings = await getSettings();
  const action = decideGiftSetting({
    local: settings.autoAcceptGifts === true,
    remote,
    movedUp: record[MOVED_UP_KEY] === true,
    localFlipAt: Number(record[LOCAL_FLIP_KEY]) || 0,
    now: Date.now()
  });
  if (action.kind === "push-on") {
    if (await pushToAccount(true)) await markMovedUp();
    return;
  }
  if (action.kind === "adopt") {
    await updateSettings({ autoAcceptGifts: action.value });
    await markMovedUp();
    logger9.info("Gift switch follows the account", { enabled: action.value });
    return;
  }
  if (action.settled) await markMovedUp();
}

// src/background/p2p-scam-guard.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/p2p-scam-offers.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var P2P_SCAM_OFFERS_KEY = "p2p.scamOffers";
var LIVE_SALE_STATUSES = /* @__PURE__ */ new Set([
  "pending",
  "trade_pending",
  "trade_sent",
  "trade_confirmed",
  "verification_hold"
]);
var ACTIVE_OFFER_STATES = /* @__PURE__ */ new Set([2, 9]);
var STEAM_ID64_BASE2 = 76561197960265728n;
function accountIdFromSteamId64(steamId) {
  if (!/^[0-9]{17}$/.test(steamId)) return null;
  const accountId = BigInt(steamId) - STEAM_ID64_BASE2;
  if (accountId <= 0n || accountId > 0xffffffffn) return null;
  return accountId.toString();
}
function canonicalAccountId(value) {
  if (!/^[0-9]{1,10}$/.test(value)) return null;
  const accountId = BigInt(value);
  if (accountId <= 0n || accountId > 0xffffffffn) return null;
  return accountId.toString();
}
function findScamOffers(offers, sales) {
  const byAsset = /* @__PURE__ */ new Map();
  for (const sale of sales) {
    if (!LIVE_SALE_STATUSES.has(sale.status)) continue;
    if (!sale.assetId) continue;
    const entry = byAsset.get(sale.assetId) ?? { orderIds: [], buyers: /* @__PURE__ */ new Set(), unknownBuyer: false };
    const buyer = sale.buyerSteamId ? accountIdFromSteamId64(sale.buyerSteamId) : null;
    if (buyer) entry.buyers.add(buyer);
    else entry.unknownBuyer = true;
    entry.orderIds.push(sale.orderId);
    byAsset.set(sale.assetId, entry);
  }
  if (byAsset.size === 0) return [];
  const flags = [];
  for (const offer of offers) {
    if (offer.direction !== "received") continue;
    if (!ACTIVE_OFFER_STATES.has(offer.state)) continue;
    const partner = canonicalAccountId(offer.partnerAccountId);
    if (!partner) continue;
    const orderIds = [];
    const assetIds = [];
    for (const assetId of new Set(offer.givenAssetIds)) {
      const entry = byAsset.get(assetId);
      if (!entry || entry.unknownBuyer) continue;
      if (entry.buyers.has(partner)) continue;
      assetIds.push(assetId);
      for (const orderId of entry.orderIds) if (!orderIds.includes(orderId)) orderIds.push(orderId);
    }
    if (assetIds.length === 0) continue;
    flags.push({ offerId: offer.offerId, orderIds, assetIds, partnerAccountId: partner });
  }
  return flags;
}
function mergeScamFlags(previous, fresh, activeOfferIds, cleared = () => false) {
  const merged = /* @__PURE__ */ new Map();
  for (const flag of previous) {
    if (activeOfferIds.has(flag.offerId) && !cleared(flag)) merged.set(flag.offerId, flag);
  }
  for (const flag of fresh) merged.set(flag.offerId, flag);
  return [...merged.values()];
}
function readStoredScamFlags(value) {
  if (!Array.isArray(value)) return [];
  const flags = [];
  for (const entry of value) {
    if (typeof entry !== "object" || entry === null) continue;
    const record = entry;
    const offerId = record["offerId"];
    if (typeof offerId !== "string" || !/^[0-9]{1,32}$/.test(offerId)) continue;
    const strings = (list) => Array.isArray(list) ? list.filter((item) => typeof item === "string") : [];
    flags.push({
      offerId,
      orderIds: strings(record["orderIds"]),
      assetIds: strings(record["assetIds"]),
      partnerAccountId: typeof record["partnerAccountId"] === "string" ? record["partnerAccountId"] : ""
    });
  }
  return flags;
}

// src/background/p2p-scam-guard.ts
var logger10 = createLogger("p2p-scam-guard");
var SELLER_HOLDS_ITEM = /* @__PURE__ */ new Set(["pending", "trade_pending"]);
async function readSalesScope(scope) {
  const base = await getApiBase();
  let response;
  try {
    response = await fetch(`${base}/p2p/my/sales?scope=${scope}`, {
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
  } catch {
    return null;
  }
  if (!response.ok) return null;
  let body;
  try {
    body = await response.json();
  } catch {
    return null;
  }
  const rows = Array.isArray(body) ? body : body?.sales;
  if (!Array.isArray(rows)) return null;
  const sales = [];
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const orderId = row["orderId"];
    const status = row["status"];
    if (typeof orderId !== "string" || typeof status !== "string") continue;
    const asset = row["assetId"] ?? row["assetIdToGive"];
    const buyer = row["buyerSteamId"] ?? row["buyerSteamId64"];
    sales.push({
      orderId,
      status,
      assetId: typeof asset === "string" && /^[0-9]+$/.test(asset) ? asset : null,
      buyerSteamId: typeof buyer === "string" && /^[0-9]{17}$/.test(buyer) ? buyer : null
    });
  }
  return sales;
}
async function readLiveSales() {
  const [delivery, watch] = await Promise.all([readSalesScope("delivery"), readSalesScope("watch")]);
  if (delivery === null || watch === null) return null;
  const byOrder = /* @__PURE__ */ new Map();
  for (const sale of [...delivery, ...watch]) byOrder.set(sale.orderId, sale);
  return [...byOrder.values()].filter((sale) => LIVE_SALE_STATUSES.has(sale.status));
}
async function readStoredFlags() {
  try {
    const stored = await chrome.storage.local.get(P2P_SCAM_OFFERS_KEY);
    return readStoredScamFlags(stored?.[P2P_SCAM_OFFERS_KEY]);
  } catch {
    return [];
  }
}
async function runP2PScamGuard(readReceivedOffers) {
  const sales = await readLiveSales();
  if (sales === null) return;
  const storedFlags = await readStoredFlags();
  if (sales.length === 0 && storedFlags.length === 0) return;
  if (sales.some((sale) => SELLER_HOLDS_ITEM.has(sale.status))) {
    registerP2PTrackAlarm(TRACK_PERIOD_FAST_MINUTES);
  }
  let offers;
  try {
    offers = await readReceivedOffers();
  } catch (error) {
    logger10.warn("Could not read incoming offers for the scam check", { error: String(error) });
    return;
  }
  const fresh = findScamOffers(offers, sales);
  const activeOfferIds = new Set(
    offers.filter((offer) => offer.direction === "received" && ACTIVE_OFFER_STATES.has(offer.state)).map((offer) => offer.offerId)
  );
  const flags = mergeScamFlags(storedFlags, fresh, activeOfferIds);
  const known = new Set(storedFlags.map((flag) => flag.offerId));
  for (const flag of flags.filter((f) => !known.has(f.offerId))) {
    logger10.warn("Incoming offer asks for an item sold on csboard, from someone who is not its buyer", {
      offerId: flag.offerId,
      orderIds: flag.orderIds,
      assetIds: flag.assetIds,
      partnerAccountId: flag.partnerAccountId
    });
  }
  try {
    await chrome.storage.local.set({ [P2P_SCAM_OFFERS_KEY]: flags });
  } catch (error) {
    logger10.warn("Could not store scam-offer flags", { error: String(error) });
  }
}

// src/background/buyout-scam-guard.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/buyout-scam-offers.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var BUYOUT_SCAM_OFFERS_KEY = "buyout.scamOffers";
var LIVE_BUYOUT_STATUSES = /* @__PURE__ */ new Set(["pending", "offer_sent"]);
function isLegsOffer(leg, offerId, partnerAccountId) {
  if (leg.tradeOfferId && leg.tradeOfferId === offerId) return true;
  const bot = leg.botSteamId ? accountIdFromSteamId64(leg.botSteamId) : null;
  return bot !== null && bot === partnerAccountId;
}
function findBuyoutScamOffers(offers, legs) {
  const legsByAsset = /* @__PURE__ */ new Map();
  for (const leg of legs) {
    if (!LIVE_BUYOUT_STATUSES.has(leg.status)) continue;
    for (const assetId of leg.assetIds) {
      const list = legsByAsset.get(assetId) ?? [];
      list.push(leg);
      legsByAsset.set(assetId, list);
    }
  }
  if (legsByAsset.size === 0) return [];
  const flags = [];
  for (const offer of offers) {
    if (offer.direction !== "received") continue;
    if (!ACTIVE_OFFER_STATES.has(offer.state)) continue;
    const partner = canonicalAccountId(offer.partnerAccountId);
    if (!partner) continue;
    const legIds = [];
    const assetIds = [];
    for (const assetId of new Set(offer.givenAssetIds)) {
      const assetLegs = legsByAsset.get(assetId);
      if (!assetLegs) continue;
      if (assetLegs.some((leg) => !leg.tradeOfferId && !leg.botSteamId)) continue;
      if (assetLegs.some((leg) => isLegsOffer(leg, offer.offerId, partner))) continue;
      assetIds.push(assetId);
      for (const leg of assetLegs) if (!legIds.includes(leg.id)) legIds.push(leg.id);
    }
    if (assetIds.length === 0) continue;
    flags.push({ offerId: offer.offerId, orderIds: legIds, assetIds, partnerAccountId: partner });
  }
  return flags;
}
function buyoutFlagCleared(flag, legs) {
  return legs.some((leg) => LIVE_BUYOUT_STATUSES.has(leg.status) && isLegsOffer(leg, flag.offerId, flag.partnerAccountId));
}

// src/background/buyout-scam-guard.ts
var logger11 = createLogger("buyout-scam-guard");
async function readLiveLegs() {
  const base = await getApiBase();
  let response;
  try {
    response = await fetch(`${base}/market/sell/status`, {
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
  } catch {
    return null;
  }
  if (!response.ok) return null;
  let body;
  try {
    body = await response.json();
  } catch {
    return null;
  }
  const rows = body?.activeSubOrders;
  if (!Array.isArray(rows)) return null;
  const legs = [];
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const id = row["id"];
    const status = row["status"];
    const assetIds = row["assetIds"];
    if (typeof id !== "string" || typeof status !== "string" || !Array.isArray(assetIds)) continue;
    if (!LIVE_BUYOUT_STATUSES.has(status)) continue;
    const offerId = row["tradeOfferId"];
    const bot = row["botSteamId"];
    legs.push({
      id,
      status,
      tradeOfferId: typeof offerId === "string" && /^[0-9]+$/.test(offerId) ? offerId : null,
      botSteamId: typeof bot === "string" && /^[0-9]{17}$/.test(bot) ? bot : null,
      assetIds: assetIds.filter((asset) => typeof asset === "string" && /^[0-9]+$/.test(asset))
    });
  }
  return legs;
}
async function readStoredFlags2() {
  try {
    const stored = await chrome.storage.local.get(BUYOUT_SCAM_OFFERS_KEY);
    return readStoredScamFlags(stored?.[BUYOUT_SCAM_OFFERS_KEY]);
  } catch {
    return [];
  }
}
async function runBuyoutScamGuard(readReceivedOffers) {
  const legs = await readLiveLegs();
  if (legs === null) return;
  const storedFlags = await readStoredFlags2();
  if (legs.length === 0 && storedFlags.length === 0) return;
  if (legs.length > 0) registerP2PTrackAlarm(TRACK_PERIOD_FAST_MINUTES);
  let offers;
  try {
    offers = await readReceivedOffers();
  } catch (error) {
    logger11.warn("Could not read incoming offers for the buyout scam check", { error: String(error) });
    return;
  }
  const fresh = findBuyoutScamOffers(offers, legs);
  const activeOfferIds = new Set(
    offers.filter((offer) => offer.direction === "received" && ACTIVE_OFFER_STATES.has(offer.state)).map((offer) => offer.offerId)
  );
  const flags = mergeScamFlags(storedFlags, fresh, activeOfferIds, (flag) => buyoutFlagCleared(flag, legs));
  const known = new Set(storedFlags.map((flag) => flag.offerId));
  for (const flag of flags.filter((f) => !known.has(f.offerId))) {
    logger11.warn("Incoming offer asks for skins in a live buyout, and is not the vendor's", {
      offerId: flag.offerId,
      legIds: flag.orderIds,
      assetIds: flag.assetIds,
      partnerAccountId: flag.partnerAccountId
    });
  }
  try {
    await chrome.storage.local.set({ [BUYOUT_SCAM_OFFERS_KEY]: flags });
  } catch (error) {
    logger11.warn("Could not store buyout scam flags", { error: String(error) });
  }
}

// src/background/p2p-sales-badge.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/i18n.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/locales/en.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var en = {
  // Header
  "lang.label": "Language",
  "lang.auto": "Auto",
  "status.checking": "Checking\u2026",
  "status.connected": "Connected",
  "status.signedOut": "Signed out",
  "status.offline": "Offline",
  // Account strip
  "account.signIn": "Sign in",
  "account.open": "Open csboard",
  "account.premium": "Premium",
  "account.signedOut": "Not signed in",
  "account.offline": "csboard unreachable",
  // Sites + notifications
  "sites.eyebrow": "Show csboard on",
  "sites.steam": "Steam",
  "sites.csfloat": "CSFloat",
  "sites.buff": "Buff163",
  "notifications.sales": "Sale alerts",
  "gifts.title": "Accept gifts",
  "gifts.hint": "Your csboard purchases, while this browser is open.",
  // Steam login in this browser (popup banner + toolbar tooltip)
  "steamSession.title": "Log into Steam in this browser",
  "steamSession.body": "The extension sends and checks trades through this browser's Steam login.",
  "steamSession.action": "Log into Steam",
  "steamRefresh.title": "Keep Steam signed in",
  "steamRefresh.body": "Allow access to steampowered.com and the extension renews your Steam login by itself when it expires.",
  "steamRefresh.action": "Allow",
  // Incoming offer asking for an item sold on csboard (notification + Steam pages)
  "p2pScam.title": "Careful: this is not your CSBoard buyer",
  "p2pScam.body": "This item is already sold on CSBoard, and this offer is not from the buyer. CSBoard never sends you trades: you always send the offer. If you give the item here, you cannot deliver the CSBoard sale.",
  "p2pScam.label": "Not your CSBoard buyer",
  "p2pScam.confirmAgain": "Click again if you are sure",
  // Incoming offer asking for skins in a live buyout, not from its vendor (Steam pages)
  "buyoutScam.title": "Careful: this is not the CSBoard buyout bot",
  "buyoutScam.body": "This trade asks for items from your CSBoard sale, but it was sent by the wrong bot. This is what the stolen Steam API key scam looks like: decline the trade and revoke your key at steamcommunity.com/dev/apikey.",
  "buyoutScam.label": "Not the CSBoard buyout bot",
  // Prices
  "prices.title": "Prices",
  "prices.pull": "Sync",
  "prices.currency": "Currency",
  "prices.source": "Source",
  "prices.follow": "Follow csboard settings",
  "prices.refresh": "Refresh",
  "prices.refreshing": "Refreshing\u2026",
  "prices.cache": "{count} prices",
  "prices.cacheEmpty": "No prices cached",
  "prices.cacheUnknown": "Cache unavailable",
  "prices.updated": "updated {ago}",
  "prices.updatedNever": "never fetched",
  "sync.off": "Off \u2014 local values are kept",
  "sync.syncing": "Syncing\u2026",
  "sync.following": "Following csboard",
  "sync.followingAgo": "Following csboard \xB7 synced {ago}",
  "sync.warning": "Synced with a warning: {code}",
  "sync.error": "Sync failed \u2014 last values kept",
  "sync.signedOut": "Sign in to csboard to sync",
  "sync.unavailable": "Unavailable in this build",
  // CSFolder portfolio
  "portfolio.eyebrow": "CSFolder",
  "portfolio.title": "Portfolio sync",
  "portfolio.badge.checking": "Checking",
  "portfolio.badge.unavailable": "Unavailable",
  "portfolio.badge.unpaired": "Unpaired",
  "portfolio.badge.paired": "Paired",
  "portfolio.badge.enabled": "Enabled",
  "portfolio.badge.revoked": "Revoked",
  "portfolio.badge.mismatch": "Mismatch",
  "portfolio.badge.error": "Error",
  "portfolio.state.checking": "Checking pairing\u2026",
  "portfolio.state.unavailable": "Unavailable in this build. Nothing is uploaded.",
  "portfolio.state.unpaired": "Not paired. Installing never enables uploads.",
  "portfolio.state.pairedOff": "Paired. Uploads are off.",
  "portfolio.state.pairedOn": "Enabled sources sync automatically about once per hour.",
  "portfolio.state.paused": "Paused by the connector. Retry manually.",
  "portfolio.state.revoked": "Device revoked. Unpair, then pair again.",
  "portfolio.state.mismatch": "Active Steam account is not the paired one. Sync blocked.",
  "portfolio.state.error": "Connection error: {code}",
  "portfolio.pairLink": "Pair in your CSFolder portfolio",
  "portfolio.steamId": "Steam ID {id}",
  "portfolio.enable": "Upload portfolio",
  "portfolio.sources.legend": "Portfolio data sources",
  "portfolio.sources.inventory": "Inventory",
  "portfolio.sources.tradeHistory": "Trade history",
  "portfolio.src.off": "Off",
  "portfolio.src.ready": "Ready",
  "portfolio.src.queued": "Queued",
  "portfolio.src.running": "Syncing",
  "portfolio.src.synced": "Synced",
  "portfolio.src.error": "Error",
  "portfolio.src.on": "On",
  "portfolio.src.unavailable": "Not available",
  "portfolio.metric.lastOk": "Last ok",
  "portfolio.metric.lastTry": "Last try",
  "portfolio.metric.queued": "Queued",
  "portfolio.syncNow": "Sync now",
  "portfolio.syncing": "Syncing\u2026",
  "portfolio.unpair": "Unpair",
  "portfolio.unpairConfirm": "Unpair this browser from CSFolder? Queued data will not upload.",
  "portfolio.disclosure.summary": "What gets uploaded",
  "portfolio.disclosure.body": "Uploaded when you switch it on: inventory facts and up to 100 most recent Steam trades from the sources you pick, plus, for accepted offers from the last 30 days, a completed trade ID and an optional Buff163 or CSFloat hint. Never uploaded: active offers, raw Steam notes, Steam Market history, Steam credentials. Automatic sync runs about once per hour.",
  // Notices
  "notice.saveFailed": "Could not save. Previous value restored.",
  "notice.reloadTab": "Saved. Reload an open tab to apply.",
  "notice.notifyOn": "You will be notified when a sale needs you.",
  "notice.notifyOff": "Notifications off. The icon still shows the count.",
  "notice.giftsOn": "Your csboard purchases will be accepted while this browser is open.",
  "notice.giftsOff": "Gifts are no longer accepted automatically.",
  "notice.prefsSynced": "csboard price preferences synced.",
  "notice.pricesLoaded": "Loaded {count} price rows.",
  "notice.pricesFailed": "Refresh failed. Cached prices kept.",
  "notice.uploadsOn": "Portfolio uploads enabled.",
  "notice.uploadsOff": "Portfolio uploads paused.",
  "notice.unpaired": "Device unpaired. Uploads disabled.",
  "notice.unpairFailed": "Could not unpair. Nothing was deleted locally.",
  "notice.syncDone": "Portfolio sync finished.",
  "notice.syncPartial": "Some Steam sources were unavailable. The rest uploaded.",
  "notice.syncTruncated": "Trade history partially synced \u2014 newest records only.",
  "notice.syncOversized": "Finished, but oversized records were skipped.",
  "notice.syncWarning": "Finished with a source warning. Check the source status.",
  "notice.syncFailed": "Sync did not finish{cause}. Queued records will retry.",
  // Relative time
  "time.never": "Never",
  "time.now": "just now",
  "time.seconds": "{n}s ago",
  "time.minutes": "{n}m ago",
  "time.hours": "{n}h ago",
  "time.days": "{n}d ago",
  // Sanitized status codes the background reports
  "code.STEAM_SESSION_REQUIRED": "sign in to Steam, or open a signed-in Steam tab",
  "code.STEAM_ACCOUNT_MISMATCH": "active Steam account is not the paired one",
  "code.STEAM_RATE_LIMITED": "Steam rate limit reached, retry later",
  "code.STEAM_UNAVAILABLE": "Steam is temporarily unavailable",
  "code.STEAM_RESPONSE_INVALID": "Steam returned an unsupported response",
  "code.STEAM_READ_FAILED": "Steam read failed",
  "code.TRADE_HISTORY_TRUNCATED": "partial, newest records only",
  "code.OVERSIZED_RECORDS_DROPPED": "oversized records were skipped"
};

// src/shared/locales/ru.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var ru = {
  // Шапка
  "lang.label": "\u042F\u0437\u044B\u043A",
  "lang.auto": "\u0410\u0432\u0442\u043E",
  "status.checking": "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C\u2026",
  "status.connected": "\u041D\u0430 \u0441\u0432\u044F\u0437\u0438",
  "status.signedOut": "\u041D\u0435 \u0432\u043E\u0448\u043B\u0438",
  "status.offline": "\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438",
  // Аккаунт
  "account.signIn": "\u0412\u043E\u0439\u0442\u0438",
  "account.open": "\u041E\u0442\u043A\u0440\u044B\u0442\u044C csboard",
  "account.premium": "\u041F\u0440\u0435\u043C\u0438\u0443\u043C",
  "account.signedOut": "\u0412\u0445\u043E\u0434 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D",
  "account.offline": "csboard \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
  // Сайты и уведомления
  "sites.eyebrow": "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C csboard \u043D\u0430",
  "sites.steam": "Steam",
  "sites.csfloat": "CSFloat",
  "sites.buff": "Buff163",
  "notifications.sales": "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u044F\u0442\u044C \u043E \u043F\u0440\u043E\u0434\u0430\u0436\u0430\u0445",
  "gifts.title": "\u041F\u0440\u0438\u043D\u0438\u043C\u0430\u0442\u044C \u043F\u043E\u0434\u0430\u0440\u043A\u0438",
  "gifts.hint": "\u0412\u0430\u0448\u0438 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 \u043D\u0430 csboard, \u043F\u043E\u043A\u0430 \u043E\u0442\u043A\u0440\u044B\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440.",
  // Вход в Steam в этом браузере (баннер в попапе + подсказка на иконке)
  "steamSession.title": "\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 Steam \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435",
  "steamSession.body": "\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442 \u043E\u0431\u043C\u0435\u043D\u044B \u0447\u0435\u0440\u0435\u0437 \u0432\u0445\u043E\u0434 \u0432 Steam \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.",
  "steamSession.action": "\u0412\u043E\u0439\u0442\u0438 \u0432 Steam",
  "steamRefresh.title": "\u041D\u0435 \u0432\u044B\u0445\u043E\u0434\u0438\u0442\u044C \u0438\u0437 Steam",
  "steamRefresh.body": "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0434\u043E\u0441\u0442\u0443\u043F \u043A steampowered.com \u2014 \u0440\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435 \u0441\u0430\u043C\u043E \u043F\u0440\u043E\u0434\u043B\u0438\u0442 \u0432\u0445\u043E\u0434 \u0432 Steam, \u043A\u043E\u0433\u0434\u0430 \u043E\u043D \u0438\u0441\u0442\u0435\u0447\u0451\u0442.",
  "steamRefresh.action": "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C",
  // Входящий трейд с предметом, проданным на csboard (уведомление + страницы Steam)
  "p2pScam.title": "\u041E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E: \u044D\u0442\u043E \u043D\u0435 \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044C CSBoard",
  "p2pScam.body": "\u042D\u0442\u043E\u0442 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0443\u0436\u0435 \u043F\u0440\u043E\u0434\u0430\u043D \u043D\u0430 CSBoard, \u0430 \u0442\u0440\u0435\u0439\u0434 \u043F\u0440\u0438\u0441\u043B\u0430\u043B \u043D\u0435 \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044C. CSBoard \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u043F\u0440\u0438\u0441\u044B\u043B\u0430\u0435\u0442 \u0432\u0430\u043C \u0442\u0440\u0435\u0439\u0434\u044B: \u043E\u0431\u043C\u0435\u043D \u0432\u0441\u0435\u0433\u0434\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0435 \u0432\u044B. \u0415\u0441\u043B\u0438 \u043E\u0442\u0434\u0430\u0434\u0438\u0442\u0435 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0437\u0434\u0435\u0441\u044C, \u0441\u0434\u0435\u043B\u043A\u0443 \u043D\u0430 CSBoard \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u0441\u044F.",
  "p2pScam.label": "\u041D\u0435 \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044C CSBoard",
  "p2pScam.confirmAgain": "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437, \u0435\u0441\u043B\u0438 \u0443\u0432\u0435\u0440\u0435\u043D\u044B",
  // Входящий трейд с предметами из живой скупки, не от её бота (страницы Steam)
  "buyoutScam.title": "\u041E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E: \u044D\u0442\u043E \u043D\u0435 \u0431\u043E\u0442 \u0441\u043A\u0443\u043F\u043A\u0438 CSBoard",
  "buyoutScam.body": "\u042D\u0442\u043E\u0442 \u043E\u0431\u043C\u0435\u043D \u043F\u0440\u043E\u0441\u0438\u0442 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u0438\u0437 \u0432\u0430\u0448\u0435\u0439 \u043F\u0440\u043E\u0434\u0430\u0436\u0438 \u043D\u0430 CSBoard, \u043D\u043E \u043F\u0440\u0438\u0441\u043B\u0430\u043D \u043D\u0435 \u0442\u0435\u043C \u0431\u043E\u0442\u043E\u043C. \u0422\u0430\u043A \u0432\u044B\u0433\u043B\u044F\u0434\u0438\u0442 \u0441\u043A\u0430\u043C \u0441 \u0443\u043A\u0440\u0430\u0434\u0435\u043D\u043D\u044B\u043C API-\u043A\u043B\u044E\u0447\u043E\u043C Steam: \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u0435 \u043E\u0431\u043C\u0435\u043D \u0438 \u043E\u0442\u0437\u043E\u0432\u0438\u0442\u0435 \u043A\u043B\u044E\u0447 \u043D\u0430 steamcommunity.com/dev/apikey.",
  "buyoutScam.label": "\u041D\u0435 \u0431\u043E\u0442 \u0441\u043A\u0443\u043F\u043A\u0438 CSBoard",
  // Цены
  "prices.title": "\u0426\u0435\u043D\u044B",
  "prices.pull": "\u0421\u0438\u043D\u0445\u0440.",
  "prices.currency": "\u0412\u0430\u043B\u044E\u0442\u0430",
  "prices.source": "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A",
  "prices.follow": "\u0411\u0440\u0430\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438\u0437 csboard",
  "prices.refresh": "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C",
  "prices.refreshing": "\u041E\u0431\u043D\u043E\u0432\u043B\u044F\u0435\u043C\u2026",
  "prices.cache": "{count} \u0446\u0435\u043D",
  "prices.cacheEmpty": "\u0426\u0435\u043D\u044B \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B",
  "prices.cacheUnknown": "\u041A\u044D\u0448 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
  "prices.updated": "\u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E {ago}",
  "prices.updatedNever": "\u043D\u0438 \u0440\u0430\u0437\u0443 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u043B\u0438",
  "sync.off": "\u0412\u044B\u043A\u043B \u2014 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F",
  "sync.syncing": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u0443\u0435\u043C\u2026",
  "sync.following": "\u0421\u043B\u0435\u0434\u0443\u0435\u043C \u0437\u0430 csboard",
  "sync.followingAgo": "\u0421\u043B\u0435\u0434\u0443\u0435\u043C \u0437\u0430 csboard \xB7 {ago}",
  "sync.warning": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u0441 \u0437\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u0435\u043C: {code}",
  "sync.error": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043D\u0435 \u043F\u0440\u043E\u0448\u043B\u0430 \u2014 \u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0438 \u043F\u0440\u0435\u0436\u043D\u0438\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F",
  "sync.signedOut": "\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 csboard, \u0447\u0442\u043E\u0431\u044B \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
  "sync.unavailable": "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0432 \u044D\u0442\u043E\u0439 \u0441\u0431\u043E\u0440\u043A\u0435",
  // Портфель CSFolder
  "portfolio.eyebrow": "CSFolder",
  "portfolio.title": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044F",
  "portfolio.badge.checking": "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430",
  "portfolio.badge.unavailable": "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",
  "portfolio.badge.unpaired": "\u041D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D",
  "portfolio.badge.paired": "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u043D",
  "portfolio.badge.enabled": "\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u043E",
  "portfolio.badge.revoked": "\u041E\u0442\u043E\u0437\u0432\u0430\u043D",
  "portfolio.badge.mismatch": "\u041D\u0435 \u0442\u043E\u0442 \u0430\u043A\u043A\u0430\u0443\u043D\u0442",
  "portfolio.badge.error": "\u041E\u0448\u0438\u0431\u043A\u0430",
  "portfolio.state.checking": "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0443\u2026",
  "portfolio.state.unavailable": "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0432 \u044D\u0442\u043E\u0439 \u0441\u0431\u043E\u0440\u043A\u0435. \u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F.",
  "portfolio.state.unpaired": "\u041D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D. \u0423\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0441\u0430\u043C\u0430 \u043F\u043E \u0441\u0435\u0431\u0435 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442.",
  "portfolio.state.pairedOff": "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u043D. \u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430.",
  "portfolio.state.pairedOn": "\u0412\u043A\u043B\u044E\u0447\u0451\u043D\u043D\u044B\u0435 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u043D\u043E \u0440\u0430\u0437 \u0432 \u0447\u0430\u0441.",
  "portfolio.state.paused": "\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0432\u0440\u0443\u0447\u043D\u0443\u044E.",
  "portfolio.state.revoked": "\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043E\u0442\u043E\u0437\u0432\u0430\u043D\u043E. \u041E\u0442\u0432\u044F\u0436\u0438\u0442\u0435 \u0438 \u043F\u0440\u0438\u0432\u044F\u0436\u0438\u0442\u0435 \u0437\u0430\u043D\u043E\u0432\u043E.",
  "portfolio.state.mismatch": "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 Steam \u043D\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0435\u0442 \u0441 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u043C. \u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u0430.",
  "portfolio.state.error": "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F: {code}",
  "portfolio.pairLink": "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u0432 \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u0435 CSFolder",
  "portfolio.steamId": "Steam ID {id}",
  "portfolio.enable": "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044C",
  "portfolio.sources.legend": "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445 \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044F",
  "portfolio.sources.inventory": "\u0418\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C",
  "portfolio.sources.tradeHistory": "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043E\u0431\u043C\u0435\u043D\u043E\u0432",
  "portfolio.src.off": "\u0412\u044B\u043A\u043B",
  "portfolio.src.ready": "\u0413\u043E\u0442\u043E\u0432\u043E",
  "portfolio.src.queued": "\u0412 \u043E\u0447\u0435\u0440\u0435\u0434\u0438",
  "portfolio.src.running": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F",
  "portfolio.src.synced": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043E",
  "portfolio.src.error": "\u041E\u0448\u0438\u0431\u043A\u0430",
  "portfolio.src.on": "\u0412\u043A\u043B",
  "portfolio.src.unavailable": "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",
  "portfolio.metric.lastOk": "\u0423\u0441\u043F\u0435\u0445",
  "portfolio.metric.lastTry": "\u041F\u043E\u043F\u044B\u0442\u043A\u0430",
  "portfolio.metric.queued": "\u0412 \u043E\u0447\u0435\u0440\u0435\u0434\u0438",
  "portfolio.syncNow": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
  "portfolio.syncing": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u0443\u0435\u043C\u2026",
  "portfolio.unpair": "\u041E\u0442\u0432\u044F\u0437\u0430\u0442\u044C",
  "portfolio.unpairConfirm": "\u041E\u0442\u0432\u044F\u0437\u0430\u0442\u044C \u044D\u0442\u043E\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043E\u0442 CSFolder? \u0414\u0430\u043D\u043D\u044B\u0435 \u0438\u0437 \u043E\u0447\u0435\u0440\u0435\u0434\u0438 \u043D\u0435 \u0443\u0439\u0434\u0443\u0442.",
  "portfolio.disclosure.summary": "\u0427\u0442\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F",
  "portfolio.disclosure.body": "\u041A\u043E\u0433\u0434\u0430 \u0432\u044B \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0443, \u0443\u0445\u043E\u0434\u044F\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044F \u0438 \u0434\u043E 100 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0445 \u043E\u0431\u043C\u0435\u043D\u043E\u0432 Steam \u0438\u0437 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432, \u0430 \u0434\u043B\u044F \u043F\u0440\u0438\u043D\u044F\u0442\u044B\u0445 \u043E\u0431\u043C\u0435\u043D\u043E\u0432 \u0437\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 30 \u0434\u043D\u0435\u0439 \u2014 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u043E\u0433\u043E \u043E\u0431\u043C\u0435\u043D\u0430 \u0438 \u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430 Buff163 \u0438\u043B\u0438 CSFloat. \u041D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u0443\u0445\u043E\u0434\u044F\u0442: \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0435 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F, \u0441\u044B\u0440\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438 Steam, \u0438\u0441\u0442\u043E\u0440\u0438\u044F Steam Market, \u0443\u0447\u0451\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 Steam. \u0410\u0432\u0442\u043E\u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u2014 \u043F\u0440\u0438\u043C\u0435\u0440\u043D\u043E \u0440\u0430\u0437 \u0432 \u0447\u0430\u0441.",
  // Сообщения
  "notice.saveFailed": "\u041D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u043B\u0438. \u0412\u0435\u0440\u043D\u0443\u043B\u0438 \u043F\u0440\u0435\u0436\u043D\u0435\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435.",
  "notice.reloadTab": "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E. \u041F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0443.",
  "notice.notifyOn": "\u0421\u043E\u043E\u0431\u0449\u0438\u043C, \u043A\u043E\u0433\u0434\u0430 \u043F\u0440\u043E\u0434\u0430\u0436\u0430 \u043F\u043E\u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0432\u0430\u0441.",
  "notice.notifyOff": "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B. \u0421\u0447\u0451\u0442\u0447\u0438\u043A \u043D\u0430 \u0438\u043A\u043E\u043D\u043A\u0435 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F.",
  "notice.giftsOn": "\u0412\u0430\u0448\u0438 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 \u043D\u0430 csboard \u0431\u0443\u0434\u0443\u0442 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0442\u044C\u0441\u044F, \u043F\u043E\u043A\u0430 \u043E\u0442\u043A\u0440\u044B\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440.",
  "notice.giftsOff": "\u041F\u043E\u0434\u0430\u0440\u043A\u0438 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u044E\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438.",
  "notice.prefsSynced": "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0446\u0435\u043D \u0438\u0437 csboard \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u044B.",
  "notice.pricesLoaded": "\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E {count} \u0441\u0442\u0440\u043E\u043A \u0446\u0435\u043D.",
  "notice.pricesFailed": "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043F\u0440\u043E\u0448\u043B\u043E. \u041A\u044D\u0448 \u0446\u0435\u043D \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D.",
  "notice.uploadsOn": "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044F \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430.",
  "notice.uploadsOff": "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044F \u043F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430.",
  "notice.unpaired": "\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043E\u0442\u0432\u044F\u0437\u0430\u043D\u043E, \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430.",
  "notice.unpairFailed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u0432\u044F\u0437\u0430\u0442\u044C. \u041B\u043E\u043A\u0430\u043B\u044C\u043D\u043E \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u043E.",
  "notice.syncDone": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430.",
  "notice.syncPartial": "\u0427\u0430\u0441\u0442\u044C \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432 Steam \u0431\u044B\u043B\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u041E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u0443\u0448\u043B\u043E.",
  "notice.syncTruncated": "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043E\u0431\u043C\u0435\u043D\u043E\u0432 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u0430 \u0447\u0430\u0441\u0442\u0438\u0447\u043D\u043E \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0432\u0435\u0436\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0438.",
  "notice.syncOversized": "\u0413\u043E\u0442\u043E\u0432\u043E, \u043D\u043E \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u044B.",
  "notice.syncWarning": "\u0413\u043E\u0442\u043E\u0432\u043E \u0441 \u0437\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u0435\u043C \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0430. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0441\u0442\u0430\u0442\u0443\u0441 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0430.",
  "notice.syncFailed": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043D\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043B\u0430\u0441\u044C{cause}. \u0417\u0430\u043F\u0438\u0441\u0438 \u0438\u0437 \u043E\u0447\u0435\u0440\u0435\u0434\u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0442\u0441\u044F.",
  // Относительное время
  "time.never": "\u041D\u0438\u043A\u043E\u0433\u0434\u0430",
  "time.now": "\u0442\u043E\u043B\u044C\u043A\u043E \u0447\u0442\u043E",
  "time.seconds": "{n} \u0441 \u043D\u0430\u0437\u0430\u0434",
  "time.minutes": "{n} \u043C\u0438\u043D \u043D\u0430\u0437\u0430\u0434",
  "time.hours": "{n} \u0447 \u043D\u0430\u0437\u0430\u0434",
  "time.days": "{n} \u0434\u043D \u043D\u0430\u0437\u0430\u0434",
  // Коды состояния из фонового процесса
  "code.STEAM_SESSION_REQUIRED": "\u0432\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 Steam \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0443 Steam \u0441 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u0441\u0435\u0441\u0441\u0438\u0435\u0439",
  "code.STEAM_ACCOUNT_MISMATCH": "\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 Steam \u043D\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0435\u0442 \u0441 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u043C",
  "code.STEAM_RATE_LIMITED": "Steam \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u043B \u0447\u0430\u0441\u0442\u043E\u0442\u0443 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432, \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u0437\u0436\u0435",
  "code.STEAM_UNAVAILABLE": "Steam \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
  "code.STEAM_RESPONSE_INVALID": "Steam \u0432\u0435\u0440\u043D\u0443\u043B \u043D\u0435\u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0439 \u043E\u0442\u0432\u0435\u0442",
  "code.STEAM_READ_FAILED": "\u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 Steam",
  "code.TRADE_HISTORY_TRUNCATED": "\u0447\u0430\u0441\u0442\u0438\u0447\u043D\u043E, \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0432\u0435\u0436\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0438",
  "code.OVERSIZED_RECORDS_DROPPED": "\u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u044B"
};

// src/shared/i18n.ts
var SUPPORTED_LOCALES = ["en", "ru"];
var LOCALE_STORAGE_KEY = "csboard_ui_language";
var DICTIONARIES = {
  en,
  ru
};
var FALLBACK_LOCALE = "en";
var activeLocale = FALLBACK_LOCALE;
function isLocale(value) {
  return typeof value === "string" && SUPPORTED_LOCALES.includes(value);
}
function localeFromTag(tag) {
  if (typeof tag !== "string" || tag.length === 0) return null;
  const primary = tag.toLowerCase().replace("_", "-").split("-")[0] ?? "";
  return isLocale(primary) ? primary : null;
}
function browserLanguageTags() {
  const tags = [];
  try {
    const uiLanguage = globalThis.chrome?.i18n?.getUILanguage?.();
    if (uiLanguage) tags.push(uiLanguage);
  } catch {
  }
  if (typeof navigator !== "undefined") {
    if (Array.isArray(navigator.languages)) tags.push(...navigator.languages);
    if (navigator.language) tags.push(navigator.language);
  }
  return tags;
}
function detectLocale() {
  for (const tag of browserLanguageTags()) {
    const locale = localeFromTag(tag);
    if (locale) return locale;
  }
  return FALLBACK_LOCALE;
}
function normalizeLocalePreference(value) {
  return isLocale(value) ? value : "auto";
}
function resolveLocale(preference) {
  return preference === "auto" ? detectLocale() : preference;
}
async function loadLocalePreference() {
  try {
    const stored = await chrome.storage.local.get(LOCALE_STORAGE_KEY);
    return normalizeLocalePreference(stored[LOCALE_STORAGE_KEY]);
  } catch {
    return "auto";
  }
}
function activateLocale(locale) {
  activeLocale = locale;
  if (typeof document !== "undefined") {
    document.documentElement.lang = locale;
  }
}
async function initI18n() {
  const locale = resolveLocale(await loadLocalePreference());
  activateLocale(locale);
  return locale;
}
function interpolate(template, vars) {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name) => {
    const value = vars[name];
    return value === void 0 ? match : String(value);
  });
}
function t(key, vars) {
  return tFor(activeLocale, key, vars);
}
function tFor(locale, key, vars) {
  const dictionary = DICTIONARIES[locale] ?? DICTIONARIES[FALLBACK_LOCALE];
  const template = dictionary[key] ?? DICTIONARIES[FALLBACK_LOCALE][key] ?? key;
  return interpolate(template, vars);
}

// src/shared/steam-session-state.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var STEAM_SESSION_STATE_KEY = "csboard_steam_session";
var STEAM_LOGIN_REFRESH_ORIGINS = ["*://*.steampowered.com/*"];
var UNKNOWN_STEAM_SESSION = { state: "unknown", checkedAt: null };
function normalizeSteamSessionSnapshot(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return UNKNOWN_STEAM_SESSION;
  }
  const record = value;
  const state = record["state"];
  const checkedAt = record["checkedAt"];
  if (state !== "ok" && state !== "missing" || typeof checkedAt !== "number" || !Number.isFinite(checkedAt) || checkedAt <= 0) {
    return UNKNOWN_STEAM_SESSION;
  }
  return { state, checkedAt };
}
async function readSteamSessionState() {
  try {
    const stored = await chrome.storage.local.get(STEAM_SESSION_STATE_KEY);
    return normalizeSteamSessionSnapshot(stored?.[STEAM_SESSION_STATE_KEY]);
  } catch {
    return UNKNOWN_STEAM_SESSION;
  }
}
async function writeSteamSessionState(state, now = Date.now()) {
  const previous = await readSteamSessionState();
  const next = { state, checkedAt: now };
  await chrome.storage.local.set({ [STEAM_SESSION_STATE_KEY]: next });
  return previous;
}

// src/background/p2p-sales-badge.ts
var logger12 = createLogger("p2p-badge");
var P2P_SALES_BADGE_ALARM = "csboard-p2p-sales-badge";
var BADGE_PERIOD_ACTIVE_MINUTES = 5;
var BADGE_PERIOD_IDLE_MINUTES = 30;
var BADGE_COLOR = "#f5a623";
var NOTIFIED_KEY = "csboard_p2p_notified_sales";
var NOTIFICATION_PREFIX = "csboard-sale:";
async function readNotified() {
  try {
    const stored = await chrome.storage.local.get(NOTIFIED_KEY);
    const value = stored?.[NOTIFIED_KEY];
    return Array.isArray(value) ? value.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}
async function announce(sales) {
  if (sales.length === 0) return;
  let enabled = true;
  try {
    enabled = (await getSettings()).salesNotifications !== false;
  } catch {
  }
  if (!enabled) return;
  for (const sale of sales) {
    try {
      await chrome.notifications.create(`${NOTIFICATION_PREFIX}${sale.orderId}`, {
        type: "basic",
        iconUrl: chrome.runtime.getURL("icons/icon128.png"),
        title: "Your item sold",
        message: sale.itemName ? `${sale.itemName} \u2014 accept the sale on csboard` : "A sale is waiting for you on csboard",
        // The seller is the only one who can move this along, so it stays until
        // he looks at it rather than fading while the accept clock runs.
        requireInteraction: true
      });
    } catch (error) {
      logger12.warn("Could not raise a sale notification", { orderId: sale.orderId, error: String(error) });
    }
  }
}
chrome.notifications?.onClicked.addListener((notificationId) => {
  if (!notificationId.startsWith(NOTIFICATION_PREFIX)) return;
  const orderId = notificationId.slice(NOTIFICATION_PREFIX.length);
  void chrome.tabs.create({ url: `${SITE_BASE}/p2p/order/${orderId}` });
  void chrome.notifications.clear(notificationId);
});
async function readActionableSales() {
  const base = await getApiBase();
  let response;
  try {
    response = await fetch(`${base}/p2p/my/sales?scope=delivery`, {
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
  } catch {
    return null;
  }
  if (!response.ok) return null;
  let body;
  try {
    body = await response.json();
  } catch {
    return null;
  }
  const rows = Array.isArray(body) ? body : body?.sales;
  if (!Array.isArray(rows)) return null;
  const sales = [];
  for (const row of rows) {
    const orderId = row["orderId"];
    if (typeof orderId !== "string") continue;
    const name = row["itemName"] ?? row["marketHashName"];
    sales.push({ orderId, itemName: typeof name === "string" ? name : "" });
  }
  return sales;
}
var PAINTED_COUNT_KEY = "csboard_p2p_sales_badge_count";
var paintedCount = null;
async function readPaintedCount() {
  if (paintedCount !== null) return paintedCount;
  try {
    const stored = await chrome.storage.session.get(PAINTED_COUNT_KEY);
    const value = stored?.[PAINTED_COUNT_KEY];
    if (typeof value === "number" && Number.isInteger(value) && value >= 0) return value;
  } catch {
  }
  return 0;
}
async function paint(count) {
  paintedCount = count;
  try {
    await chrome.storage.session.set({ [PAINTED_COUNT_KEY]: count });
  } catch {
  }
  await queueRender();
}
function repaintActionBadge() {
  return queueRender();
}
var renderChain = Promise.resolve();
function queueRender() {
  const job = renderChain.then(async () => {
    const [count, steam] = await Promise.all([readPaintedCount(), readSteamSessionState()]);
    await render(count, steam.state);
  });
  renderChain = job.catch(() => void 0);
  return job;
}
async function steamSessionHint() {
  try {
    await initI18n();
  } catch {
  }
  return t("steamSession.title");
}
async function render(count, steam) {
  const text = count > 0 ? count > 99 ? "99+" : String(count) : "";
  const steamMissing = steam === "missing";
  try {
    await chrome.action.setBadgeText({ text: text || (steamMissing ? "!" : "") });
    if (count > 0 || steamMissing) {
      await chrome.action.setBadgeBackgroundColor({ color: BADGE_COLOR });
      await chrome.action.setBadgeTextColor?.({ color: "#000000" });
    }
    const salesTitle = count > 0 ? `CSBOARD \u2014 ${count} ${count === 1 ? "sale needs" : "sales need"} you` : "";
    const steamHint = steamMissing ? await steamSessionHint() : "";
    await chrome.action.setTitle({
      title: salesTitle && steamHint ? `${salesTitle}. ${steamHint}` : salesTitle || steamHint || "CSBOARD settings"
    });
  } catch (error) {
    logger12.warn("Could not paint the toolbar badge", { error: String(error) });
  }
}
async function refreshSalesBadge() {
  const sales = await readActionableSales();
  if (sales === null) return "signed_out";
  await paint(sales.length);
  const live = sales.map((sale) => sale.orderId);
  const alreadyTold = new Set(await readNotified());
  await announce(sales.filter((sale) => !alreadyTold.has(sale.orderId)));
  try {
    await chrome.storage.local.set({ [NOTIFIED_KEY]: live });
  } catch {
  }
  return "signed_in";
}
function registerSalesBadgeAlarm(periodInMinutes) {
  chrome.alarms.create(P2P_SALES_BADGE_ALARM, {
    periodInMinutes,
    delayInMinutes: periodInMinutes
  });
}
async function runSalesBadgePass() {
  const outcome = await refreshSalesBadge();
  registerSalesBadgeAlarm(
    outcome === "signed_in" ? BADGE_PERIOD_ACTIVE_MINUTES : BADGE_PERIOD_IDLE_MINUTES
  );
}

// src/background/p2p-notary.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/notary-protocol.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var NOTARY_OFFSCREEN_TARGET = "csboard-notary-offscreen";

// src/background/p2p-notary.ts
var logger13 = createLogger("p2p-notary");
var OFFSCREEN_PATH = "offscreen/notary.html";
var PROVE_TIMEOUT_MS = 15e4;
var OFFSCREEN_READY_TIMEOUT_MS = 2e4;
var CSBOARD_HOSTS = ["csboard.com", "csboard.trade"];
function resolveVerifierUrl(value, siteOrigin) {
  if (typeof value !== "string" || !value) return null;
  let url;
  try {
    url = value.startsWith("/") ? new URL(value, siteOrigin.replace(/^http/, "ws")) : new URL(value);
  } catch {
    return null;
  }
  const host = url.hostname.toLowerCase();
  const ours = CSBOARD_HOSTS.some((name) => host === name || host.endsWith(`.${name}`));
  if (url.protocol !== "wss:" || !ours || url.username || url.password || url.search || url.hash) return null;
  return `${url.origin}${url.pathname.replace(/\/+$/, "")}`;
}
async function readTodo() {
  const base = await getApiBase();
  let body;
  try {
    const response = await fetch(`${base}/p2p/ext/notary/todo`, {
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/json" }
    });
    if (!response.ok) return null;
    body = await response.json();
  } catch {
    return null;
  }
  const record = body ?? {};
  const verifier = resolveVerifierUrl(record.verifier, new URL(base).origin);
  if (!verifier || !Array.isArray(record.items)) return null;
  const items = [];
  for (const row of record.items) {
    const { orderId, tradeOfferId, tradeId, token } = row;
    if (typeof orderId !== "string" || typeof token !== "string" || !token) continue;
    if (typeof tradeOfferId !== "string" || !/^[0-9]{1,32}$/.test(tradeOfferId)) continue;
    items.push({
      orderId,
      tradeOfferId,
      tradeId: typeof tradeId === "string" && /^[0-9]{1,32}$/.test(tradeId) ? tradeId : null,
      token
    });
  }
  return items.length > 0 ? { verifier, items } : null;
}
async function openOffscreen() {
  if (!await chrome.offscreen.hasDocument()) {
    await chrome.offscreen.createDocument({
      url: OFFSCREEN_PATH,
      reasons: [chrome.offscreen.Reason.WORKERS],
      justification: "Runs the WebAssembly prover that needs worker threads."
    });
  }
  const ping = { target: NOTARY_OFFSCREEN_TARGET, ping: true };
  const deadline = Date.now() + OFFSCREEN_READY_TIMEOUT_MS;
  for (; ; ) {
    const answer = await chrome.runtime.sendMessage(ping).catch(() => void 0);
    if (answer && "pong" in answer) return;
    if (Date.now() > deadline) throw new Error("prover page did not start");
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
}
async function closeOffscreen() {
  try {
    if (await chrome.offscreen.hasDocument()) await chrome.offscreen.closeDocument();
  } catch {
  }
}
async function proveInOffscreen(job) {
  const request = { target: NOTARY_OFFSCREEN_TARGET, job };
  const response = await Promise.race([
    chrome.runtime.sendMessage(request),
    new Promise((_, reject) => setTimeout(() => reject(new Error("proof timed out")), PROVE_TIMEOUT_MS))
  ]);
  if (!response || "pong" in response) throw new Error("prover page did not answer");
  if ("error" in response) throw new Error(response.error);
  return response.outcome;
}
async function runNotaryProofs(steam, deps = {}) {
  const todo = await readTodo();
  if (!todo) return;
  const prove = deps.prove ?? proveInOffscreen;
  try {
    await (deps.open ?? openOffscreen)();
    for (const item of todo.items) {
      try {
        const tradeId = await steam.readTradeOfferTradeId(item.tradeOfferId) ?? item.tradeId;
        if (!tradeId) {
          logger13.info("No trade to prove yet", { orderId: item.orderId });
          continue;
        }
        const outcome = await steam.notarizeTradeStatus(tradeId, ({ uri, secret }) => prove({ verifier: todo.verifier, token: item.token, uri, secret }));
        logger13.info("Notary proof filed", { orderId: item.orderId, accepted: outcome.accepted, reason: outcome.reason });
      } catch (error) {
        logger13.warn("Notary proof failed", { orderId: item.orderId, error: String(error) });
      }
    }
  } catch (error) {
    logger13.warn("Notary pass could not start", { error: String(error) });
  } finally {
    await (deps.close ?? closeOffscreen)();
  }
}

// src/shared/price-engine.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var logger14 = createLogger("price-engine");
var COMPACT_KEY_MAP = {
  buff163: "b",
  buff163_buy: "bo",
  steam: "s",
  skinport: "sp",
  dmarket: "dm",
  csfloat: "cf",
  youpin: "yp",
  lisskins: "ls"
};
var PHASE_SOURCE_FALLBACK = ["b", "cf", "dm", "sp", "yp", "ls", "s"];
function pickPhaseCents(row, preferred) {
  const p = row[preferred];
  if (p && p > 0) return p;
  for (const k of PHASE_SOURCE_FALLBACK) {
    const c = row[k];
    if (c && c > 0) return c;
  }
  return null;
}
var CURRENCIES = {
  USD: { short: "USD", sign: "$" },
  EUR: { short: "EUR", sign: "\u20AC" },
  GBP: { short: "GBP", sign: "\xA3" },
  CNY: { short: "CNY", sign: "\xA5" },
  RUB: { short: "RUB", sign: "\u20BD" },
  UAH: { short: "UAH", sign: "\u20B4" },
  BRL: { short: "BRL", sign: "R$" },
  TRY: { short: "TRY", sign: "\u20BA" },
  PLN: { short: "PLN", sign: "z\u0142" },
  KZT: { short: "KZT", sign: "\u20B8" },
  CAD: { short: "CAD", sign: "C$" },
  AUD: { short: "AUD", sign: "A$" },
  JPY: { short: "JPY", sign: "\xA5" },
  KRW: { short: "KRW", sign: "\u20A9" },
  INR: { short: "INR", sign: "\u20B9" }
};
var PRICES_STORAGE_KEY = "csboard_all_prices";
var RATES_STORAGE_KEY = "csboard_exchange_rates";
var PRICES_META_KEY = "csboard_prices_meta";
var SETTINGS_KEY = "csboard_settings";
var DEFAULT_SETTINGS2 = {
  currency: "USD",
  priceSource: "buff163"
};
function pickPriceSettings(raw) {
  const record = raw && typeof raw === "object" ? raw : {};
  return {
    currency: typeof record["currency"] === "string" ? record["currency"] : DEFAULT_SETTINGS2.currency,
    priceSource: typeof record["priceSource"] === "string" ? record["priceSource"] : DEFAULT_SETTINGS2.priceSource
  };
}
function stripVariantPrefix(name) {
  if (name.startsWith("\u2605 StatTrak\u2122 ")) return "\u2605 " + name.slice("\u2605 StatTrak\u2122 ".length);
  if (name.startsWith("StatTrak\u2122 ")) return name.slice("StatTrak\u2122 ".length);
  if (name.startsWith("Souvenir ")) return name.slice("Souvenir ".length);
  return name;
}
var PriceEngine = class {
  prices = {};
  exchangeRates = {};
  settings = DEFAULT_SETTINGS2;
  loaded = false;
  loading = null;
  /** Initialize — load from chrome.storage */
  async init() {
    if (this.loaded) return;
    if (this.loading) return this.loading;
    this.loading = this._doInit();
    await this.loading;
    this.loading = null;
  }
  async _doInit() {
    try {
      const data = await chrome.storage.local.get([
        PRICES_STORAGE_KEY,
        RATES_STORAGE_KEY,
        SETTINGS_KEY
      ]);
      this.prices = data[PRICES_STORAGE_KEY] || {};
      this.exchangeRates = data[RATES_STORAGE_KEY] || {};
      this.settings = pickPriceSettings(data[SETTINGS_KEY]);
      this.loaded = true;
      logger14.info("Price engine loaded", {
        items: Object.keys(this.prices).length,
        currency: this.settings.currency,
        source: this.settings.priceSource
      });
    } catch (err) {
      logger14.error("Failed to load prices", { error: String(err) });
      this.loaded = true;
    }
  }
  /** Force reload settings from chrome.storage (e.g. after currency change) */
  async reload() {
    this.loaded = false;
    this.loading = null;
    await this.init();
  }
  /** Check if prices are loaded */
  get isLoaded() {
    return this.loaded;
  }
  /** Get number of cached items */
  get itemCount() {
    return Object.keys(this.prices).length;
  }
  /** Get current settings */
  getSettings() {
    return { ...this.settings };
  }
  /** Update settings */
  async updateSettings(partial) {
    this.settings = { ...this.settings, ...partial };
    const stored = await chrome.storage.local.get(SETTINGS_KEY);
    await chrome.storage.local.set({
      [SETTINGS_KEY]: {
        ...stored[SETTINGS_KEY] || {},
        // Write back the two keys this engine owns, never a whole snapshot.
        currency: this.settings.currency,
        priceSource: this.settings.priceSource
      }
    });
  }
  /**
   * Get price for an item using the user's primary source + currency.
   * For Doppler items, pass dopplerPhase (e.g. "Phase 2", "Sapphire") to get phase-specific price.
   * Keys in price cache: "★ Flip Knife | Doppler (FN) - Phase 2"
   *
   * Fallback: if exact name misses (common for new skins where PE is missing the
   * StatTrak™/Souvenir variant), strip the variant prefix and retry with the base
   * name. Pricing will be slightly off (ST items trade at a premium) but better than
   * a blank overlay. Use `getPriceWithFallback` suffix in meta if callers need to
   * know whether the hit was exact.
   */
  getPrice(marketHashName, dopplerPhase) {
    const key = COMPACT_KEY_MAP[this.settings.priceSource];
    if (dopplerPhase) {
      const phaseItem = this.prices[`${marketHashName} - ${dopplerPhase}`];
      if (phaseItem) {
        const cents2 = pickPhaseCents(phaseItem, key);
        if (cents2) return this.formatPrice(cents2);
      }
    }
    const exact = this.prices[marketHashName];
    if (exact) {
      const cents2 = exact[key];
      if (cents2 && cents2 > 0) return this.formatPrice(cents2);
    }
    const base = stripVariantPrefix(marketHashName);
    if (base && base !== marketHashName) {
      const baseItem = this.prices[base];
      if (baseItem) {
        const cents2 = baseItem[key];
        if (cents2 && cents2 > 0) return this.formatPrice(cents2);
      }
    }
    return null;
  }
  /**
   * Get price from a specific source.
   */
  getPriceFromSource(marketHashName, source) {
    const item = this.prices[marketHashName];
    if (!item) return null;
    const key = COMPACT_KEY_MAP[source];
    const cents2 = item[key];
    if (!cents2 || cents2 <= 0) return null;
    return this.formatPrice(cents2);
  }
  /**
   * Get ALL prices for an item (all sources).
   */
  getAllPrices(marketHashName) {
    const item = this.prices[marketHashName];
    if (!item) return null;
    const result = {};
    for (const [source, key] of Object.entries(COMPACT_KEY_MAP)) {
      const cents2 = item[key];
      result[source] = cents2 && cents2 > 0 ? this.formatPrice(cents2) : null;
    }
    return result;
  }
  /**
   * Get buff163 bid (sell order) and buy order prices for an item.
   * Used for the BuffBid + BuffBuyOrder display.
   */
  getBuffPrices(marketHashName, dopplerPhase) {
    let item = dopplerPhase ? this.prices[`${marketHashName} - ${dopplerPhase}`] : null;
    if (!item) item = this.prices[marketHashName];
    if (!item) {
      const base = stripVariantPrefix(marketHashName);
      if (base && base !== marketHashName) item = this.prices[base];
    }
    if (!item) return { bid: null, buyOrder: null };
    return {
      bid: item.b && item.b > 0 ? this.formatPrice(item.b) : null,
      buyOrder: item.bo && item.bo > 0 ? this.formatPrice(item.bo) : null
    };
  }
  /**
   * Get liquidity score for an item (0-100).
   */
  getLiquidity(marketHashName) {
    return this.prices[marketHashName]?.l ?? 0;
  }
  /**
   * Calculate total value of a list of items.
   */
  getTotalValue(marketHashNames) {
    let totalCents = 0;
    for (const name of marketHashNames) {
      const item = this.prices[name];
      if (!item) continue;
      const key = COMPACT_KEY_MAP[this.settings.priceSource];
      const cents2 = item[key];
      if (cents2 && cents2 > 0) totalCents += cents2;
    }
    return this.formatPrice(totalCents);
  }
  /** Format cents to user's currency */
  formatPrice(usdCents) {
    const rate = this.exchangeRates[this.settings.currency] || 1;
    const converted = usdCents / 100 * rate;
    const currencyInfo = CURRENCIES[this.settings.currency] || CURRENCIES["USD"];
    const nf = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return {
      raw: converted,
      display: `${currencyInfo.sign}${nf.format(converted)}`,
      cents: usdCents
    };
  }
  // --- Data Loading (called from service worker) ---
  /** Store new prices blob from API */
  async storePrices(prices, etag) {
    this.prices = prices;
    await chrome.storage.local.set({
      [PRICES_STORAGE_KEY]: prices,
      [PRICES_META_KEY]: { etag, lastFetched: Date.now(), count: Object.keys(prices).length }
    });
    logger14.info("Prices stored", { count: Object.keys(prices).length, etag });
  }
  /** Store exchange rates */
  async storeExchangeRates(rates) {
    this.exchangeRates = rates;
    await chrome.storage.local.set({ [RATES_STORAGE_KEY]: rates });
  }
  /** Get stored ETag for conditional requests */
  async getStoredEtag() {
    const meta = await chrome.storage.local.get(PRICES_META_KEY);
    return meta[PRICES_META_KEY]?.etag ?? null;
  }
  /** Get last fetch timestamp */
  async getLastFetched() {
    const meta = await chrome.storage.local.get(PRICES_META_KEY);
    return meta[PRICES_META_KEY]?.lastFetched ?? 0;
  }
};
var priceEngine = new PriceEngine();

// src/shared/api.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/result.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function Ok(value) {
  return { ok: true, value };
}
function Err(error) {
  return { ok: false, error };
}
function Fail(message, code, retryable = false, context) {
  return Err(new CSBoardError(message, code, retryable, context));
}

// src/shared/api.ts
var logger15 = createLogger("api");
var RETRY_CONFIG = {
  maxRetries: 3,
  baseDelayMs: 500,
  maxDelayMs: 1e4,
  retryableStatuses: /* @__PURE__ */ new Set([408, 429, 500, 502, 503, 504])
};
var RATE_LIMIT = {
  maxTokens: 30,
  refillRate: 10,
  refillIntervalMs: 1e3
};
var TokenBucket = class {
  constructor(maxTokens, refillRate, refillIntervalMs) {
    this.maxTokens = maxTokens;
    this.refillRate = refillRate;
    this.refillIntervalMs = refillIntervalMs;
    this.tokens = maxTokens;
    this.lastRefill = Date.now();
  }
  tokens;
  lastRefill;
  async acquire() {
    this.refill();
    if (this.tokens > 0) {
      this.tokens--;
      return;
    }
    const waitMs = this.refillIntervalMs / this.refillRate;
    await new Promise((r) => setTimeout(r, waitMs));
    return this.acquire();
  }
  refill() {
    const now = Date.now();
    const elapsed = now - this.lastRefill;
    const newTokens = elapsed / this.refillIntervalMs * this.refillRate;
    this.tokens = Math.min(this.maxTokens, this.tokens + newTokens);
    this.lastRefill = now;
  }
};
var rateLimiter = new TokenBucket(
  RATE_LIMIT.maxTokens,
  RATE_LIMIT.refillRate,
  RATE_LIMIT.refillIntervalMs
);
var inflightRequests = /* @__PURE__ */ new Map();
function deduplicationKey(endpoint, options) {
  const method = options?.method ?? "GET";
  const body = options?.body ? String(options.body) : "";
  return `${method}:${endpoint}:${body}`;
}
async function apiFetch(endpoint, options, retryCount = 0) {
  const dedupKey = deduplicationKey(endpoint, options);
  const existing = inflightRequests.get(dedupKey);
  if (existing) {
    return existing;
  }
  const promise = executeRequest(endpoint, options ?? {}, retryCount);
  const method = options?.method ?? "GET";
  if (method === "GET") {
    inflightRequests.set(dedupKey, promise);
    promise.finally(() => inflightRequests.delete(dedupKey));
  }
  return promise;
}
async function executeRequest(endpoint, options, retryCount) {
  await rateLimiter.acquire();
  const headers = {
    "Content-Type": "application/json",
    ...options.headers || {}
  };
  const base = await getApiBase();
  const url = `${base}${endpoint}`;
  try {
    const response = await fetch(url, {
      ...options,
      headers,
      credentials: "include"
    });
    if (response.status === 401) {
      return Fail("Not authenticated", "AUTH_EXPIRED", false);
    }
    if (response.status === 429) {
      const retryAfter = response.headers.get("Retry-After");
      const delay = retryAfter ? parseInt(retryAfter, 10) * 1e3 : calculateBackoff(retryCount);
      if (retryCount < RETRY_CONFIG.maxRetries) {
        logger15.warn("Rate limited, retrying", { endpoint, delay, attempt: retryCount + 1 });
        await sleep(delay);
        return executeRequest(endpoint, options, retryCount + 1);
      }
      return Fail("Rate limited", "RATE_LIMITED", true);
    }
    if (RETRY_CONFIG.retryableStatuses.has(response.status) && retryCount < RETRY_CONFIG.maxRetries) {
      const delay = calculateBackoff(retryCount);
      logger15.warn("Retryable error", { endpoint, status: response.status, delay, attempt: retryCount + 1 });
      await sleep(delay);
      return executeRequest(endpoint, options, retryCount + 1);
    }
    if (!response.ok) {
      const body = await response.json().catch(() => ({ message: `HTTP ${response.status}` }));
      return Fail(
        body.message || `HTTP ${response.status}`,
        "API_ERROR",
        false,
        { status: response.status, endpoint }
      );
    }
    const data = await response.json();
    return Ok(data);
  } catch (err) {
    if (retryCount < RETRY_CONFIG.maxRetries) {
      const delay = calculateBackoff(retryCount);
      logger15.warn("Network error, retrying", { endpoint, error: String(err), delay, attempt: retryCount + 1 });
      await sleep(delay);
      return executeRequest(endpoint, options, retryCount + 1);
    }
    return Fail(
      err instanceof Error ? err.message : "Network error",
      "NETWORK_ERROR",
      true,
      { endpoint }
    );
  }
}
function calculateBackoff(retryCount) {
  const base = RETRY_CONFIG.baseDelayMs * Math.pow(2, retryCount);
  const capped = Math.min(base, RETRY_CONFIG.maxDelayMs);
  const jitter = capped * Math.random() * 0.5;
  return capped + jitter;
}
function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
function isRecord2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function unwrapAuthMeUserPayload(value) {
  if (!isRecord2(value)) return null;
  const candidate = Object.prototype.hasOwnProperty.call(value, "user") ? value.user : value;
  return isRecord2(candidate) ? candidate : null;
}
function requiredDisplayString(value, maxLength) {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  if (!normalized || normalized.length > maxLength || /[\u0000-\u001f\u007f]/.test(normalized)) {
    return null;
  }
  return normalized;
}
function finiteNumberOr(value, fallback) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
function normalizeAuthMePayload(value) {
  const candidate = unwrapAuthMeUserPayload(value);
  if (!candidate) return null;
  const id = requiredDisplayString(candidate.id, 128);
  const name = requiredDisplayString(candidate.name ?? candidate.username, 128);
  if (!id || !name) return null;
  const steamId = typeof candidate.steamId === "string" && /^\d{17}$/.test(candidate.steamId) ? SteamId64(candidate.steamId) : null;
  return {
    id,
    steamId,
    name,
    avatar: normalizeAvatarUrl(candidate.avatar),
    isPremium: candidate.isPremium === true,
    balance: finiteNumberOr(candidate.balanceUsd ?? candidate.balance, 0),
    frozenBalance: finiteNumberOr(candidate.frozenBalance, 0)
  };
}
async function getAuthStatus() {
  const result = await apiFetch("/auth/me");
  if (result.ok) {
    const user = normalizeAuthMePayload(result.value);
    if (user) return { isLoggedIn: true, user };
    logger15.warn("Auth check returned an invalid profile envelope");
    return { isLoggedIn: false };
  }
  if (result.error.code !== "NETWORK_ERROR") {
    return { isLoggedIn: false };
  }
  logger15.warn("Auth check failed (network)", { error: result.error.message });
  return { isLoggedIn: false };
}
async function readAccountForSync() {
  const result = await apiFetch("/auth/me");
  if (result.ok) {
    const user = normalizeAuthMePayload(result.value);
    return user ? { state: "signed-in", steamId: user.steamId } : { state: "unreachable" };
  }
  return result.error.code === "AUTH_EXPIRED" ? { state: "signed-out" } : { state: "unreachable" };
}
async function logout() {
  await apiFetch("/auth/logout", { method: "POST" });
}

// src/background/csboard-direct-sync.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var CSBOARD_DIRECT_SYNC_PATH = "/p2p/ext/inventory-sync";
var CSBOARD_DIRECT_SYNC_MAX_ITEMS = 5e3;
function toCsboardDirectSyncWireItem(item) {
  return {
    appId: "730",
    contextId: item.contextId,
    assetId: item.assetId,
    classId: item.classId,
    instanceId: item.instanceId,
    amount: item.amount,
    marketHashName: item.marketHashName,
    ...item.name !== void 0 ? { name: item.name } : {},
    ...item.iconUrl !== void 0 ? { iconUrl: item.iconUrl } : {},
    tradable: item.tradable,
    marketable: item.marketable,
    onHold: item.onHold,
    ...item.tradableAfter !== void 0 ? { tradableAfter: item.tradableAfter } : {},
    ...item.floatValue !== void 0 ? { floatValue: item.floatValue } : {},
    ...item.paintSeed !== void 0 ? { paintSeed: item.paintSeed } : {},
    ...item.paintIndex !== void 0 ? { paintIndex: item.paintIndex } : {},
    ...item.defIndex !== void 0 ? { defIndex: item.defIndex } : {}
  };
}
function interpretCsboardDirectSyncResponse(status, body) {
  if (status === 401) return { outcome: "unauthenticated" };
  const record = typeof body === "object" && body !== null && !Array.isArray(body) ? body : null;
  if (status >= 200 && status < 300) {
    return { outcome: "accepted", snapshotEstablished: record?.["snapshotEstablished"] === true };
  }
  const code = typeof record?.["code"] === "string" ? record["code"] : null;
  if (code === "steam_account_mismatch") return { outcome: "account-mismatch" };
  if (code === "steam_not_linked") return { outcome: "steam-not-linked" };
  return { outcome: "rejected" };
}
function classifyCsboardDirectSteamError(error) {
  const message = error instanceof Error ? error.message : "";
  if (message === "STEAM_SESSION_REQUIRED") return "STEAM_SESSION_REQUIRED";
  if (message === "STEAM_ACCOUNT_MISMATCH") return "STEAM_ACCOUNT_MISMATCH";
  const safeContext = error?.safeContext;
  const reason = safeContext?.["reason"];
  if (reason === "steam-session-unavailable") return "STEAM_SESSION_REQUIRED";
  if (reason === "steam-account-mismatch") return "STEAM_ACCOUNT_MISMATCH";
  return "SYNC_TRIGGER_FAILED";
}
async function runCsboardDirectSync(deps) {
  let account;
  try {
    account = await deps.readCsboardAccount();
  } catch {
    return { ok: false, refused: "SYNC_TRIGGER_FAILED" };
  }
  if (account.state === "signed-out") return { ok: false, refused: "CSBOARD_SIGN_IN_REQUIRED" };
  if (account.state === "unreachable") return { ok: false, refused: "SYNC_TRIGGER_FAILED" };
  const steamId = account.steamId;
  if (!steamId || !/^\d{17}$/.test(steamId)) {
    return { ok: false, refused: "STEAM_ACCOUNT_NOT_LINKED" };
  }
  let items;
  let complete;
  try {
    const reader = await deps.openSteamReader(steamId);
    const context2 = await reader.readInventoryContext("2");
    const context16 = await reader.readInventoryContext("16");
    complete = context2.complete && context16.complete;
    items = [...context2.items, ...context16.items].map(toCsboardDirectSyncWireItem);
  } catch (error) {
    return { ok: false, refused: classifyCsboardDirectSteamError(error) };
  }
  if (items.length > CSBOARD_DIRECT_SYNC_MAX_ITEMS) {
    return { ok: false, refused: "INVENTORY_TOO_LARGE" };
  }
  let verdict;
  try {
    verdict = await deps.upload({
      steamId,
      syncRunId: deps.newSyncRunId(),
      completeContexts2And16: complete,
      items
    });
  } catch {
    return { ok: false, refused: "SYNC_TRIGGER_FAILED" };
  }
  switch (verdict.outcome) {
    case "accepted":
      return { ok: true, snapshotEstablished: verdict.snapshotEstablished };
    case "unauthenticated":
      return { ok: false, refused: "CSBOARD_SIGN_IN_REQUIRED" };
    case "account-mismatch":
      return { ok: false, refused: "STEAM_ACCOUNT_MISMATCH" };
    case "steam-not-linked":
      return { ok: false, refused: "STEAM_ACCOUNT_NOT_LINKED" };
    default:
      return { ok: false, refused: "SYNC_TRIGGER_FAILED" };
  }
}

// src/shared/steam-api.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var logger16 = createLogger("steam-api");
var STEAM_INVENTORY_ENDPOINT = "https://steamcommunity.com/inventory";
var STEAM_APP_ID = "730";
var STEAM_CONTEXT_ID = "2";
var INVENTORY_BATCH_SIZE = 5e3;
async function fetchSteamInventory(steamId) {
  const url = new URL(
    `${STEAM_INVENTORY_ENDPOINT}/${steamId}/${STEAM_APP_ID}/${STEAM_CONTEXT_ID}`
  );
  url.searchParams.set("l", "english");
  url.searchParams.set("count", String(INVENTORY_BATCH_SIZE));
  try {
    logger16.debug("Fetching Steam inventory", { steamId, url: url.toString() });
    const response = await fetch(url.toString(), {
      credentials: "include"
      // Send cookies to Steam
    });
    if (!response.ok) {
      return Fail(
        `Steam inventory fetch failed: HTTP ${response.status}`,
        "API_ERROR",
        response.status === 503 || response.status === 504
        // Retryable
      );
    }
    const data = await response.json();
    if (!data.success) {
      return Fail("Steam inventory returned success=false", "API_ERROR", true);
    }
    return Ok(data);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    logger16.error("Steam inventory fetch error", { error: message, steamId });
    return Fail(message, "NETWORK_ERROR", true);
  }
}
function parseTradeHoldItems(response) {
  const descMap = /* @__PURE__ */ new Map();
  for (const desc of response.descriptions) {
    const key = `${desc.classid}:${desc.instanceid}`;
    descMap.set(key, desc);
  }
  const items = [];
  for (const asset of response.assets) {
    const desc = descMap.get(`${asset.classid}:${asset.instanceid}`);
    if (!desc) continue;
    if (desc.tradable === 1 && !desc.market_tradable_restriction) {
      continue;
    }
    let tradableAfterTimestamp;
    let tradeHoldDays;
    if (desc.descriptions) {
      for (const d of desc.descriptions) {
        const match = d.value.match(/Can be traded after .+ \(in (\d+) days?\)/);
        if (match && match[1]) {
          tradeHoldDays = parseInt(match[1], 10);
          tradableAfterTimestamp = Math.floor(Date.now() / 1e3) + tradeHoldDays * 86400;
        }
        if (d.value.includes("Not tradable") || d.value.includes("tradable after")) {
          if (!tradeHoldDays && d.value.includes("7 days")) {
            tradeHoldDays = 7;
            tradableAfterTimestamp = Math.floor(Date.now() / 1e3) + 7 * 86400;
          }
        }
      }
    }
    if (tradeHoldDays !== void 0) {
      items.push({
        assetId: AssetId(asset.assetid),
        classId: ClassId(asset.classid),
        instanceId: InstanceId(asset.instanceid),
        marketHashName: MarketHashName(desc.market_hash_name),
        iconUrl: `https://community.cloudflare.steamstatic.com/economy/image/${desc.icon_url}`,
        tradableAfter: tradableAfterTimestamp,
        tradeHoldDays
      });
    }
  }
  return items;
}
async function getTradeHoldItems(steamId) {
  const inventoryResult = await fetchSteamInventory(steamId);
  if (!inventoryResult.ok) {
    return inventoryResult;
  }
  const items = parseTradeHoldItems(inventoryResult.value);
  logger16.info("Trade hold items fetched", { steamId, count: items.length });
  return Ok({
    items,
    totalOnHold: items.length,
    fetchedAt: Date.now()
  });
}

// src/background/steam-session.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var logger17 = createLogger("steam-session");
var STEAM_HOME_URL = "https://steamcommunity.com";
var STEAM_PAGE_ACCEPT = "text/html,application/xhtml+xml,application/xml;q=0.9;q=0.8,application/signed-exchange;v=b3;q=0.7";
async function fetchSteamSession() {
  try {
    const response = await fetch(STEAM_HOME_URL, {
      credentials: "include",
      cache: "no-store",
      redirect: "follow",
      headers: {
        Accept: STEAM_PAGE_ACCEPT
      }
    });
    if (!response.ok) {
      return Fail(`Steam returned HTTP ${response.status}`, "API_ERROR", response.status >= 500);
    }
    if (response.url && new URL(response.url).origin !== STEAM_HOME_URL) {
      return Fail("Steam session check left steamcommunity.com", "API_ERROR", true);
    }
    const html = await response.text();
    const steamId = html.match(/g_steamID\s*=\s*"(\d+)"/)?.[1];
    const result = {
      isLoggedIn: typeof steamId === "string",
      ...steamId ? { steamId } : {}
    };
    logger17.debug("Steam account session checked", {
      isLoggedIn: result.isLoggedIn
    });
    return Ok(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Steam session request failed";
    logger17.warn("Steam account session check failed", { error: message });
    return Fail(message, "NETWORK_ERROR", true);
  }
}

// src/background/steam-pass-access.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function isAccountMismatch(error) {
  return error instanceof Error && error.message === "STEAM_ACCOUNT_MISMATCH";
}
async function resolvePassSteamAccess(deps) {
  const account = await deps.readCsboardAccount().catch(() => ({ state: "unreachable" }));
  const csboard = account.state;
  const expectedSteamId = account.state === "signed-in" ? account.steamId : null;
  if (expectedSteamId) {
    try {
      return { state: "ok", provider: await deps.openReader(expectedSteamId), csboard };
    } catch (error) {
      if (deps.isSignedOut(error)) return { state: "missing", csboard };
      if (!isAccountMismatch(error)) return { state: "unreachable", error, csboard };
    }
  }
  try {
    return { state: "ok", provider: await deps.openReader(), csboard };
  } catch (error) {
    return deps.isSignedOut(error) ? { state: "missing", csboard } : { state: "unreachable", error, csboard };
  }
}

// src/shared/message-bus.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var logger18 = createLogger("message-bus");
function createMessageRouter() {
  const handlers = {};
  const routerLogger = createLogger("router");
  return {
    on(type, handler) {
      handlers[type] = handler;
      return this;
    },
    listen() {
      chrome.runtime.onMessage.addListener(
        (message, sender, sendResponse) => {
          if (sender.id !== chrome.runtime.id || typeof message !== "object" || message === null || Array.isArray(message) || typeof message["type"] !== "string") {
            routerLogger.warn("Rejected malformed or non-extension message");
            sendResponse({ error: "Invalid internal message" });
            return false;
          }
          const typedMessage = message;
          const handler = handlers[typedMessage.type];
          if (!handler) {
            routerLogger.warn("No handler for message type", { type: typedMessage.type });
            sendResponse({ error: `Unknown message type: ${typedMessage.type}` });
            return true;
          }
          routerLogger.debug("Handling message", { type: typedMessage.type });
          handler(typedMessage, sender).then((result) => {
            sendResponse(result);
          }).catch((err) => {
            routerLogger.error("Handler error", {
              type: typedMessage.type,
              error: err instanceof Error ? err.message : String(err)
            });
            sendResponse({ error: err instanceof Error ? err.message : "Internal error" });
          });
          return true;
        }
      );
      routerLogger.info("Message router listening", {
        handlers: Object.keys(handlers)
      });
    }
  };
}

// src/shared/history-pricing.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/dopplerPhases.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var dopplerPhases = {
  p1: {
    type: "doppler",
    name: "Phase 1",
    short: "P1",
    color: "2b1256"
  },
  p2: {
    type: "doppler",
    name: "Phase 2",
    short: "P2",
    color: "562430"
  },
  p3: {
    type: "doppler",
    name: "Phase 3",
    short: "P3",
    color: "092550"
  },
  p4: {
    type: "doppler",
    name: "Phase 4",
    short: "P4",
    color: "134d96"
  },
  sh: {
    type: "doppler",
    name: "Sapphire",
    short: "SH",
    color: "0000ff",
    element: '<img src="https://steamcommunity-a.akamaihd.net/economy/emoticon/:bluejewel:" class="gemIcon">'
  },
  rb: {
    type: "doppler",
    name: "Ruby",
    short: "RB",
    color: "ff0000",
    element: '<img src="https://steamcommunity-a.akamaihd.net/economy/emoticon/:redjewel:" class="gemIcon">'
  },
  bp: {
    type: "doppler",
    name: "Black Pearl",
    short: "BP",
    color: "000000",
    element: '<img src="https://steamcommunity-a.akamaihd.net/economy/emoticon/:lltqjewel:" class="gemIcon">'
  },
  gp1: {
    type: "gamma",
    name: "Phase 1",
    short: "P1",
    color: "126c49"
  },
  gp2: {
    type: "gamma",
    name: "Phase 2",
    short: "P2",
    color: "5fe08f"
  },
  gp3: {
    type: "gamma",
    name: "Phase 3",
    short: "P3",
    color: "36576d"
  },
  gp4: {
    type: "gamma",
    name: "Phase 4",
    short: "P4",
    color: "0e766f"
  },
  em: {
    type: "gamma",
    name: "Emerald",
    short: "EM",
    color: "00ff00",
    element: '<img src="https://steamcommunity-a.akamaihd.net/economy/emoticon/:greenjewel:" class="gemIcon">'
  },
  unk: {
    type: "unknown",
    name: "Unknown",
    short: "UN",
    color: "#ffffff"
  }
};
var iconToPhaseMapping = {
  // guts
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRaalSJP-DHmuV09FmuOB6SniMmRQguynLmYmpeCjEPwYhDJF4R-AMsEO-l9exPrjm5gzWjowWmSz323lNuCY65_FCD_QON0IPhg": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRaalSJP-DHmuV09FmuOB6SnuMmRQguynLzYqtd3uXawNxAsAmReINt0S9kNW1N-Pk5lOIiNlNnCio2yNN6Hs-sfFCD_S11dClsg": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRaalSJP-DHmuV09FmuOB6SnqMmRQguynLw96hIC2VagV0W5dzQ7VYsBiwldyyZO3m5VaLiN8WxXmt33sd5y5j4vFCD_RERtuZEw": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRaalSJP-DHmuV09FmuOB6Sn2MmRQguynLzo74JX_EbgIlW5YjEeAKsRntkdbhNe_jtFTXgo0RxS-rj38cuHo95fFCD_S45FzBKg": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRaalSM_GDHm-Z0-tJveB7TSW2nAcitwKJk4jxNWWQO1IjW5d4RLUOsEG_lYCxZbjq5QDejYlBnn6o2y9LvCti4OtRUfUl5OSJ2CIbbpiB": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRaalSMuWRF1idwPx0vORgVSy3qhEutDWR1I2pcC2WaQclWZAlQrVe5ES5k9XgMOzm4wXXiokRmC6v2ypNu3pr5-kcEf1yqhk6dhc": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRaalSIvySDWyAxO9kvN5kTjuxmRguqTiBpYPwJiPTcFInDpVyELMOshO9wYHvZujk5VPagotHnC6viixLui5jsr1XWKcgqKTJz1aW4QQYg2A": dopplerPhases.bp,
  // daggers
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1L-uGmV6VgH_ScHnecxPxJoOloXCziqhEutDWR1Nmgd3yUZwMgCZQmRuVfthW8x9WxNOi05g2Ij48UnC323SxPu3s5t-ocEf1yJR6gz8E": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1L-uGmV6VgH_ScHnecxPxJoOloXCzhqh8YvzSCkpu3I37BOAAiCZR1RbUO5BLtwNzhZOy04VeKg44WmCWq3CJB73xp4rkFVr1lpPNoRdm_rA": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1L-uGmV6VgH_ScHnecxPxJoOloXCzgqhEutDWR1N6vJ3yeOw91Dpp1TeMItRK7kYe0Yuyx7gDegtoQzXr43H8Y6Cdt4-ccEf1ysB-0XEk": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1L-uGmV6VgH_ScHnecxPxJoOloXCznqhEutDWR1Nv9J3PDOFN1X5AmTO8NsRO4x9fuYe-07gLWgopDzH3_jnsYuilt4rscEf1y5zaZlV8": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1L-uGmV6VgH-OSHneYyPxzj-xoXSu_kBQ9tjm6mLD1KCzPKhghX5N4EOBfthfsw4LnYuvh5AbfioNHmyms3Cgf6Sk54e4CVvIl_qOEkUifZuDD3SRj": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1L-uGmV6VgH-KGDH6vzO9ksu1sRjO2kSIrujqNjsGgJXPFaA4kC8RxE7MPshO6lda0M-Kw7lPaiooWmX6sj35N7y495OdRT-N7remj_pWP": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1L-uGmV6VgH_KfD2Sb0et3ou1WQiihlxEiuieAnrD7HifOOV5kFJZ2TbMNtES-xobhY-rj4lTd39gRny_2jiIf6C5u67oHBasm-PXRjADfcepqXuISEy4": dopplerPhases.bp,
  // falchions
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d7v6tYK1iLs-SA1iUzv5mvOR7cDm7lA4i4gKJk4jxNWXBaQMpDZMjRu4ItxTsmoa0PrjrtQHWj4NNnH38hi1A7Xpt5-kBB_Zw5OSJ2M_vVPun": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d7v6tYK1iLs-SA1iUzv5mvOR7cDm7lA4i4QKJk4jxNWXBaAEnX5R0ELJb5EK5moa1MOyw7gSNj4tBnyT4hi4d5idr4O4GA6px5OSJ2IVStUtw": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d7v6tYK1iLs-SA1iUzv5mvOR7cDm7lA4i4AKJk4jxNWXDPFV2CMckRLRc5BG5xIa1Ne3qtFfe2doTnC743yxL7Sxv6rtWVqst5OSJ2F-BiodS": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d7v6tYK1iLs-SA1iUzv5mvOR7cDm7lA4i5wKJk4jxNWWWPFRyWZF0QbII5hDpl9fiNerh5gKKgt8Wyy6riC5Ov3tjsrsHBKR25OSJ2EkYY4Ju": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d7v6tYK1iLs-SA1iDwP5muOh7Sha-lA8lvziMgIr9HifOOV5kFMB1TeAIsxi5w4K0Y7_jtVTc3d1MzX_3iSxAuy85seYDA6Bxq6eCjV7fcepqbrrX6Yc": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d7v6tYK1iLs-SA1iC1Oxvj-xoXSu_kBQ9tjm6lob-KT-JagN2CZV4QbYPtBe9ktDvYeLrsgLaiYtCmyT2j38aunpq47sEUfVx-LqX0V96C3cwag": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d7v6tYK1iLs-SA1iSze91u_FsTju_qhAmoT-Jn4bjJC_4Ml93UtZuQLECtxDrkIHlMem041aP2ohHmymsjSkaun49te9UAKp3-PWBjg-QNqp9v8frwaFCRg": dopplerPhases.bp,
  // bowies
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-uC4YbJsLM-RAXCZxNF3vd5tQDmjmRg1jC2Nm5z8cBTLN1F4TowmEeFct0WxkIayNe7ksQOKiIwXyH35jCIb63xo47kAB6Vz8qPR2lmQL_Rjti6PPai2": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-uC4YbJsLM-RAXCZxNF3vd5tQDmjmRg1jC2Nm5z8cxTLN1F4TowiELQMtkG_ldDvNOri4VDXioMTxC6s2CJN7C1osOtXAqMk__eCiV2UL_RjtoCtKbyV": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-uC4YbJsLM-RAXCZxNF3vd5tQDmjmRg1jC2Nm5z8chTLN1F4ToxwQ7FbtxXuldSyZuuztVHWiYlCxC75hnlO6ic_secAV6dxqaPQjQ3FL_RjtlsVJsRA": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-uC4YbJsLM-RAXCZxNF3vd5tQDmjmRg1jC2Nm5z8dRTLN1F4Tox3E-cOukLuk9W0NLjr7g2Pj4lAzy782ytO6Sdv5e4GVKQl8qTRiQGSL_Rjtvx55ayw": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-uC4YbJsLM-RAXCZxNF3vd56TjmjnRQ1tgKIm537LS7OJFN0Zc4pEr9OrBaxl4KxNr7r5VHZiYtBzH-qiShJ7y1v4roHAvZ2qfLTjlvDOLw_sMIdZKHwjx9VvzI": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-uC4YbJsLM-RAXCZxNF3vd57WiuqqhAmoT-Jn4bjJC_4Ml93UtZuQe5Y50O-wNzhMuji5w3e344Rny-q3H5K7iZtsekLU6El-6eBi1vHY6p9v8dqQrLELQ": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-uC4YbJsLM-RAXCZxNF3vd5rQyiwng0isi-JpYL4MynLO19qX8YfGb5d6lSmxt2yZeLq5QeI2dgWzSmsjiMauyxr5O4LB6Ej-6PXjVyQZLc54pZRJOHnE0pg4-kgmA": dopplerPhases.bp,
  // flips
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V6VgH_ScHnecxPxJoOloXCziqhEutDWR1Nf6JHmfPw4kDsQkEeBbtRTsw9CyMu_nslPeg4wRmH2qhy9K7nxp4ukcEf1yIYwwFPU": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V6VgH_ScHnecxPxJoOloXCzhqhEutDWR1NesJX_BPQV0CsckQeMLtRbrlNOzY-3i41DbitlEzyv2jiob6CZt5ekcEf1ySivHiG0": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V6VgH_ScHnecxPxJoOloXCzgqhEutDWR1N79dy2RbgUhCZZ4Q-ALukS4m9PlNbi25wLfjo5GnyT7jSNJ7Cc4suYcEf1yV0vEDxY": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V6VgH_ScHnecxPxJoOloXCznqhEutDWR1IuudniQZgMiApAlFLJftRjqkYfuNOKx4lfejtoUzCSvjH5PvSo56rwcEf1y_87DeTE": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V6VgH-OSHneYyPxzj-xoXSu_kBQ9tjm6lob-KT-JOgYjXJEmR7Jbs0S8mtSzZezg5wSMit5BzyX7ii9L63455ewFUvAg-LqX0V_ipKFLBg": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V6VgH-KGDH6vzO9ksu1sRjO2kSIrujqNjsGhcinBZ1dzD5AlE7Nb4ES4wdTvMem37gDb2IlMmXj43HxK6yxt4L0FT-N7rWpcwuJP": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V6VgH_KfD2Sb0et3ou1WQiihlxEiuieAnrD1KCzPKhh0CpN4FuICtEK4xoKxNbjq4gaM3dhCzSn-2i5I7346sesBVqF3_a3SkUifZq_j0qfR": dopplerPhases.bp,
  // huntsmen
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7vG6YadsLM-SA1iUzv5mvOR7cDm7lA4i4gKJk4jxNWXEa1V1CpR1FOQD4xK4xNzhN-6w5AXX3opCn3ivjy1N6C9t67xUU_Jw5OSJ2AqihnPi": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7vG6YadsLM-SA1iUzv5mvOR7cDm7lA4i4QKJk4jxNWXBag91D5JxRu8N5hC_mtflP-6x7gSMio5Nnius2i1Avypisr0CVadx5OSJ2A8DtsQk": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7vG6YadsLM-SA1iUzv5mvOR7cDm7lA4i4AKJk4jxNWWROAEmX5omROIPskTtmobkZrvjtgzajIwRmSn723xK6Shr4LpXV6Yh5OSJ2Po9oSed": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7vG6YadsLM-SA1iUzv5mvOR7cDm7lA4i5wKJk4jxNWXBOFcmWMN0QLJbuxXrwNTiMejm7weKiIhEzCqo2i5JuClt5u0EBKZw5OSJ2Df-bXry": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7vG6YadsLM-SA1iDwP5muOh7Sha-lA8lvziMgIr9HifOOV5kFMN5Qe8CshbrltLlNOqxsgLc2t8Uzyv9jSNLuC9r4-oEVfB2r_GFjg3fcepqRzB392E": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7vG6YadsLM-SA1iC1Oxvj-xoXSu_kBQ9tjm6lob-KT-JaAV1W8ZzEecL4RXtwYHkZry25lSMj95GxCj_3CMc6is5sb4GAPBx-rqX0V9XRKLfoA": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7vG6YadsLM-SA1iSze91u_FsTju_qhAmoT-Jn4bjJC_4Ml93UtZuE7UDuhC-mtbnNb-xtFfZ3YtGzSv6hisauns-5b5WVqIgqKDfjwjEYKp9v8eb6jzRvA": dopplerPhases.bp,
  // bayonets
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLzn4_v8ydP0POjV6BiMOCfC3Wv0eZ3o-Q4cCW6khUz_TvWmIygcnnGaVIlC5N5QOINt0S8lYDkMOu2sgTWgoxExCmqi3hN7i11o7FV2n5aQD4": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLzn4_v8ydP0POjV6BiMOCfC3Wv0eZ3o-Q7cCW6khUz_TjRnNesInvCZ1chXsZ0FLZfsEKxltOyZOzitQLdj40WnCSq3SpO5yt1o7FVDNJZV5E": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLzn4_v8ydP0POjV6BiMOCfC3Wv0eZ3o-Q6cCW6khUz_T_TydyheXmVZwYoXpR5R-YIsRe6lIazP-7h4Qzbj4hEzSyq3HgY7ix1o7FVS1Hc8lA": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLzn4_v8ydP0POjV6BiMOCfC3Wv0eZ3o-Q9cCW6khUz_WvQmNaqcHvDPVUpC8B5E7ICtkW-wYK0NO204FbW2t1NxC_72y4d53l1o7FVWhjV62M": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLzn4_v8ydP0POjV7dsMOCbB3WV_uN3ouNlSiCpkBkYvzSCkpu3d3_FaFUnXpRwEO4O50G5xoW1Y7zn5wLe3oxBxHn6jiwf7XposO8LBb1lpPPeBvHrwA": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLzn4_v8ydP0POjV7Z4IumsA2aCw-JzuftsSxa_nBovp3PWnomsdn2QPVN0D5UiEOUP50LtltTvY-Ll4g3YjItFmSv-2i9A6X4-_a9cBu2YVmHc": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLzn4_v8ydP0POjV6ZhIfOYHmKR0-JJveB7TSW2nAcitwKJk4jxNWWVZ1AmDJIlQuZcu0btx9e0Y-205gOL3dhGzS333CpBvHxi6ucEBfcg5OSJ2MqXuBCE": dopplerPhases.bp,
  // m9s
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWad_up5oPFlSjuMhRUmoDjUpYPwJiPTcA8nCcZ1EOcDu0Lum9CzZO6w4Fbeg4wQxX392ykb6yc4troKAPIm-6fJz1aWPFsIQnE": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWad_up5oPFlSjuMhRUmoDjXpYPwJiPTcFR0D8Z3F-Nb4xS6x4DjNe2x5A3eiNpMzyr6jCpPvHk95O0GAKpz-fbJz1aWGfxjapk": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWad_up5oPFlSjuMhRUmoDjWpYPwJiPTcFBzDcQhFuJf4BiwmtzmP7iw5QXc3YsUzn6oiikauCg44uoEAqQl_6bJz1aWfAW50lg": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWad_up5oPFlSjuMhRUmoDjRpYPwJiPTcAAnC8R2FLQD4BG6w4LuZunhswLXjIpGzS7333xPv3ls5e9RUPYkrPbJz1aWcLZcvps": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWad_v13oPFhRju2qhAmoT-Jn4bjJC_4Ml93UtZuQrZfuhi5lYC1Pujr7lDd2YNAmy2siHlJ6Htu5r5TUqcm-6De2wiUOap9v8cDcIwcZw": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWad_vxjsvhWQiihlxEiuieAnrD1KCzPKhhyX5sjE7MLtRnuxNbjYb-x7gDWiYMTmCms2HlI7H065bsCUPF0-afUkUifZqukeTAH": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWad_ux6seJiXyyyhxEYvjyXmIP8KDHCOml8U8UoAfkItRCwl9XnNe207lCN2t1EzXr93ClN5yc_5L5UVaRxr6HSjQGXYrc9_9BdcwX6MBne": dopplerPhases.bp,
  // butterlies
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2qvxeFmoO1sXRajnRw0tmy6lob-KT-JOgRzAsZ3RuNfs0a5x9HhYuLj4gbbg99NySr6iy4d6C9t4r0EUqF0qLqX0V8wFp5G5A": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2qvxeFmoO1sXRajnRw0tm-6mLD1KCzPKhh2DMckEeYNshC6koe1Munq5AbbitgTyyX6jixL7i5qteYLA6Mh-vWGkUifZkSF3e67": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2qvxeFmoO1sXRajnRw0tm66lob-KT-JaAJzD5FxELELtRa4lIe2M7mw7wLfjY9DzSj6jXxA6X0-5-wDAqst_bqX0V_xuMbXZA": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2qvxeFmoO1sXRajnRw0tmm6lob-KT-JPVQpA5d3Q7IM4Ra_ltLgN7jn4wKPi41Nyyir3CpK6H1vt7xWAKt0qLqX0V-7tNsN5g": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2qv0u9moOlgXSyMmBw1sTGAk5X8JRTFAVp5Xco0W-ENtRXswYC1Mu_ks1fdjN9EyiqthiMbvHtv5btQBPck-KbT2gnHM-Ajoc5Ufn65u8U": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2qv0_t0qd5kTjuxmRguqTiBpYPwJiPTcAcnCsF0FLFcsRHtwNy0Neji41aKiNhAzyqsjyxK7X5o4u8GB_UmrPDJz1aWz8iftUI": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2qvw-J3s-p5SiihmSIqsi-HlorwOy7DAVRPVssnHaMUuhe9xIHlMuvqtgPf2IoTyC383Sod7CY-sr4DVfZ2qKPU3g-TNuE-545DeqjFvb87vg": dopplerPhases.bp,
  // karambits
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1iUzv5mvOR7cDm7lA4i4gKJk4jxNWXFb1cpDJR2FOFbsBTql9bjYbzq7gPZiN1MxH7_2ytNuCdpte1UB_Ui5OSJ2GbkVqni": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1iUzv5mvOR7cDm7lA4i4QKJk4jxNWWXawUgA8dxRLEO40KwkobnMbnj5QKL348Qmy-sji5K7i466uxUUKQn5OSJ2KBZjkQR": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1iUzv5mvOR7cDm7lA4i4AKJk4jxNWWebgAlA8dwQLMOshmwm9y0Puni5Qba3ohEni-r33xA7X5o4uZTV6ch5OSJ2C8W7sST": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1iUzv5mvOR7cDm7lA4i5wKJk4jxNWXCaQQnA5B5Q-8O4xnpltazNri37gGPgtlDzin7iXhN6y44tb0GUaYg5OSJ2A0QBM1-": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1iDwP5muOh7Sha-lA8lvziMgIr9HifOOV5kFMRxFuEM5hi_xNXhMbmx5VCMjd9MyCv6jigc6n064ucLAvZ3_6bViV3fcepqpLtspE0": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1iC1Oxvj-xoXSu_kBQ9tjm6lob-KT-JbgMoW8Z5Ee8Isha9k9K1YeLr7wXci4wQzyqsjCxBuytssrkLV6Ek-LqX0V8zRrFpiQ": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1iSze91u_FsTju_qhAmoT-Jn4bjJC_4Ml93UtZuRLQPsBawkNfiMbnl5AKMiopCnin7iCJBv31j4rkBBKEg-6zUjV3GY6p9v8dpLWT3Fg": dopplerPhases.bp,
  // gamma guts
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRaalSJ_GeA2avxeFmoO1sXRajnRw0tmy6lob-KT-JbwN0WZR2Re5fuxXswdKxP-Kx5Qzdj9hCnn6qiyIb5yc45-1QA6Ut_LqX0V-_N17M0A": dopplerPhases.gp1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRaalSJ_GeA2avxeFmoO1sXRajnRw0tm-6lob-KT-JOwEgDcN2EOEDsBnumtG1N-nr7wHc2ItAySStiC8auC9p5-1XVKUk87qX0V8XtbYmPA": dopplerPhases.gp2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRaalSJ_GeA2avxeFmoO1sXRajnRw0tm66lob-KT-JOAIiWZRwR-NZ5hO5lde2NOrl4QyM3YtDySSoi39J6iZrtrpRAvYm-bqX0V-vZngSFg": dopplerPhases.gp3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRaalSJ_GeA2avxeFmoO1sXRajnRw0tmm6lob-KT-JbANxW5okTLMPuhmwmtO2N7-z71bdjNpMm3-s23wb7Cc-4OtRB_Ug_LqX0V_Ys9LWqg": dopplerPhases.gp4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c-uaRaalSJf2WHGacxdF7sfNrQyy6jxgjjDGMnYftby-ROwEmXMciQeUDt0Prkt3hMeKwsQKP2ogRzyWqiy4b6So_5-YBU6Q7uvqAIJUtHr4": dopplerPhases.em,
  // gamma flips
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V6VgH_eSA2qR_up5oPFlSjuMhRUmoDjUpYPwJiPTcAQmD5YkQbVf4US-kIaxNO7ktAGMiooWnn-v3CxOv3pv5r5QUKMn_6HJz1aWfAqhZnY": dopplerPhases.gp1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V6VgH_eSA2qR_up5oPFlSjuMhRUmoDjXpYPwJiPTcAB2DZclFOMLtRm5xt3kZOu35wDa3Y9Bynn8jX5Auydttu5RB6t3qa3Jz1aWbPfUfuc": dopplerPhases.gp2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V6VgH_eSA2qR_up5oPFlSjuMhRUmoDjWpYPwJiPTcAUjCcQhFuRcuhawlIC0ZujqtAKL3oxCmyj723tAv3pr4u5TUfUnrq3Jz1aWLj9dSwc": dopplerPhases.gp3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V6VgH_eSA2qR_up5oPFlSjuMhRUmoDjRpYPwJiPTcFN2XJshE-ZfuhS-w9PgMuuxtQTZ2YoRzXj_3Ssf6ntp6rxWUass-KDJz1aW7hm8L5o": dopplerPhases.gp4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d4_u-V6VgH_WeC3WRzepJveB7TSW2nAcitwKJk4jxNWWWPVdzA5pyQeQCsEG9wNXiYey3sQbcjIhMzi73jy4duCprt-5QWKoh5OSJ2FqzBf3_": dopplerPhases.em,
  // gamma bayonet
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLzn4_v8ydP0POjV6NsLf2SMWOf0f56tfNWXyGyhhh2jDGMnYftb3KfOlVxDpt5RbRf5ES8kdfhZenq7lPc3tgQySj5hyNL53k9troLUvI7uvqAwkE80cI": dopplerPhases.gp1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLzn4_v8ydP0POjV6NsLf2SMWOf0f56tfNWXyGyhhh1jDGMnYftby7FbARxDZUkF7NfsUK5lYbmZO3ktAWKj40Qznn_intPvX1i5e4DVfI7uvqAz_bVj6c": dopplerPhases.gp2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLzn4_v8ydP0POjV6NsLf2SMWOf0f56tfNWXyGyhhh0jDGMnYftb3ifPQd2ApZ3Redb5xG-mtzkNuPr5ADXg4tGm33_23hLvCZrt-9XV_Y7uvqA1Mz9WrE": dopplerPhases.gp3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLzn4_v8ydP0POjV6NsLf2SMWOf0f56tfNWXyGyhhhzjDGMnYftb3_CO1ciCJYhEOID4UW_kNayPuPktVbZg9pBmC_8jC5PvStp5L1QWPY7uvqA1BNTDgI": dopplerPhases.gp4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLzn4_v8ydP0POjV6FgJeKSAmOvzO9ksu1sRjO2kSIrujqNjsGsJCnFaVUpDpt4EeQLtxjrl9PhMujjtAXf3YNFxSuoii1K7ihi5LwGT-N7rXo8KYhp": dopplerPhases.em,
  // gamma m9s
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWad_ul3vexocC28hQ0rti-6iof4Mi6WAVp5Xco0W7IMsxGwkdDuYbm0sVHeg49Fziz_h3lP6y5o4-dTUfYh8qXW2wCUYrwjoc5UyoohxGw": dopplerPhases.gp1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWad_ul3vexocC28hQ0rti-6iof4Mi6VAVp5Xco0W7ZbshTuxoLnM-mxtgaP3t1EmXr4jCoa6ChqsuxQAKQnqaeFigvDM7Ejoc5UDoFmlio": dopplerPhases.gp2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWad_ul3vexocC28hQ0rti-6iof4Mi6UAVp5Xco0W7MK5xHuwdOxM-KwslDX2Y0Wm3moinwd7CZtsO4GUqUiq_XfiwyTOecjoc5UkA0n2GE": dopplerPhases.gp3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWad_ul3vexocC28hQ0rti-6iof4Mi6TAVp5Xco0W-UPsBDuwdfgN-jn5FHXjdpNzn322CpP5i064-oBVaEm_PWGjFmXMrAjoc5UYR0MRG0": dopplerPhases.gp4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Wts2sab1iLvWHMWad_ut7tfNoQy2MmBw1sTGAk5X8JRTLN1F4Tox1QedZ50O5ktbhNuLrsgLb349FniiviH4b7S0-6-kHVfAjqayCjQrHL_Rjti0DtNMm": dopplerPhases.em,
  // gamma karambits
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1iXwON7sd5tQDmjmRg1jC2Nm5z8cBTLN1F4TowkROZctEXqxNO2Nevn4QzZ2I9Mz3r62C9L634_5uhTWKEh_fKD2w7HL_RjthCBcAWy": dopplerPhases.gp1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1iXwON7sd5tQDmjmRg1jC2Nm5z8cxTLN1F4ToxzRbQMukK6k4HnZe3k4gPW34hFmCWrjCgd5yk55-1RBfB0rq2D2w7FL_RjtjtuH2jv": dopplerPhases.gp2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1iXwON7sd5tQDmjmRg1jC2Nm5z8chTLN1F4Tox2FOJfsxWxw9LgNOPh5FHY3dpHmC762y1BvClssOoLUqp3_fbX3ADGL_RjtmmTgPB9": dopplerPhases.gp3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1iXwON7sd5tQDmjmRg1jC2Nm5z8dRTLN1F4ToxwQLNZ5xa-xNDuNu_ktgCN2YtNn36thypAuidrsb4BUqMj_qPfiwCTL_Rjtpd8Mt3S": dopplerPhases.gp4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Q7uCvZaZkNM-SA1iVzOtkse1tcCSyhx8rtjSfn4vGLSLANkI-X8MjTLFYskTsw9bnZOuwsgSIj4sTniz-2i5A7yY6tbwGV6Nx-qGEjxaBb-MuPavopw": dopplerPhases.em,
  // stilettos
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-_uibbB5L8-SA1iUzv5mvOR7cDm7lA4i4gKJk4jxNWXEbwAgX5RwQucPuhPrmobhN-2z4w3c2IkQyiz2jC0c7C04tusKUPIn5OSJ2D2EqjOB": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-_uibbB5L8-SA1iUzv5mvOR7cDm7lA4i4QKJk4jxNWWRblMkAsRwELJf4RK8kNDlZbuxtFDX3o5EyC_7h3sb6XxrsO0GAvEh5OSJ2JbXapRd": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-_uibbB5L8-SA1iUzv5mvOR7cDm7lA4i4AKJk4jxNWXBPQ8lCcR2E-QLsRXuwNHuMeiwsQKIjokWm3r2hytIvypp4O4BBaIi5OSJ2HdaKYE7": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-_uibbB5L8-SA1iUzv5mvOR7cDm7lA4i5wKJk4jxNWXGb1NxD5R1RLYNtEa8k9zkP-nk4VPeg4NAySSr3S0dvC5qtugCUvB25OSJ2JxPHqta": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-_uibbB5L8-SA1iDwP5muOh7Sha-lA8lvziMgIr9HifOOV5kFMYmE-VfuxK-x9O0Yu7n4wDWgoxFyyz7jy4d53w65uxTVqR2qfHTi1vfcepq9g3r7qM": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-_uibbB5L8-SA1iC1Oxvj-xoXSu_kBQ9tjm6lob-KT-JZgMiD5UkTecD4Ra7w9LkNrzm4QXa2oJGnC-sjntM63pstbsEVvJ0qbqX0V8oOnXyXg": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-_uibbB5L8-SA1iSze91u_FsTju_qhAmoT-Jn4bjJC_4Ml93UtZuFrJbtRW_xNDhYbyxsgWKioJCxS7-jCga7Sto6usFUfIkq6bS3gCTMap9v8f8BQu6Gg": dopplerPhases.bp,
  // ursuses
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1O_eG7e5tsLc-XAXeAzetkj_FhTjq2xCIrujqNjsGrcnKTbgQjWZRyFuEL4EO4xoXuY-7n71bY2YtGxH35jSga6Cs4sboLT-N7rSrR5rr3": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1O_eG7e5tsLc-XAXeAzetkj_FhTjq2xyIrujqNjsH6dHORbFMiW5QlQ7EMtEK-m9fjZurh5QGMjdgXm3j43y1OuCY_57tUT-N7rRKbF8ni": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1O_eG7e5tsLc-XAXeAzetkj_FhTjq2xiIrujqNjsH8dSrDOgZxCsdwQbIKshHqlYa2Y-i35wzW2ItEn3mtjysdvS9s4ekET-N7rUzmvdlV": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1O_eG7e5tsLc-XAXeAzetkj_FhTjq2wSIrujqNjsGvdiqQZ1clCJIhQLUCtkGxx4G1Ye7m7gSPjY5Nzn_6hipJv304t-hQT-N7rW2UnqIg": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1O_eG7e5tsLc-AD3eAyedktd5kTjuxmRguqTiBpYPwJiPTcAB2DpUkRrYK50awk9LhZrjg4lPZ2I1Dzyr_3X8Y6n1j4roFUKcl_qPJz1aWr6Afqe0": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1O_eG7e5tsLc-BG2WJ_uN3ouNlSiCpkBkYvzSCkpu3I3-eOFJxCJJ0Re8PsELuxoW2ZOzlslPfj98QxSyqintBuCY66-hTVr1lpPOXbk3ZOw": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1O_eG7e5tsLc-RAmaTyv5zsfNlcCSyhx8rtjSfn4vGLSLANkI-C5IiRrQN5BaxktbgNOrksVOPj9gRnin-jS8fvX4_6-kAAqNx8vLQiRaBb-PCt4gg5w": dopplerPhases.bp,
  // navajas
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c9uK9cZtnIfOYBWmZx-tJsexWSyajhREioQKVko7qJHr4Ml93UtZuQ-ALs0O_koWzN-vr5wzaioNNzCyt2i5P6y856-9RUadzrKDS2wzEZKp9v8dpzTWWrA": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c9uK9cZtnIfOYBWmZx-tJsexWSyajhREioQKVko7qJHn4Ml93UtZuFOFcthixx9PnNLvr4FeKid0QxCn82i4cuCo94OdTWPcgq6TVhgDIZap9v8c93PrlJQ": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c9uK9cZtnIfOYBWmZx-tJsexWSyajhREioQKVko7qJHj4Ml93UtZuFuJZ5BTuxNTlNLvm5ADejYIUmSysi3wY63lo4e0GAKsn8_CCig2SZap9v8fr59Kpfw": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c9uK9cZtnIfOYBWmZx-tJsexWSyajhREioQKVko7qJH_4Ml93UtZuTORYsxm-w9K2ZLyztlTcioNAxHn2j3sauis_5b0DAKR0_vbX2QDFNKp9v8ccuootUQ": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c9uK9cZtnIfOYBWmZx-tJsexWXCijhRUuoTi6l47rIyfCN0x1Xv0sHLBS9g6_m4GzMr-xsgOIidhMyC743C1O53ti5ecCWPAmrqeCjg2QNbU06ZBROr_5GjZZEpGb": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c9uK9cZtnIfOYBWmZx-tJsexWXTyxjCIqsi-HlorwOy7DAVp5Xco0W-cMsRO5x92yMe3r51Pd3d5Nn3isiy9LvSli5OZRAqYmq6OEiAuQZeIjoc5Uu2hkHeU": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1c9uK9cZtnIfOYBWmZx-tJsexWTSWylhY3tjyXlrD0IDnFMlN5QMckKrtT5Uj8jILvNu7r4VfZj4gTySX_33gc6i5r475RBPAh_vKBjQrIZ7Q45sEHJ_y5DUPZghIomjw": dopplerPhases.bp,
  // talons
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1M5vahf6lsK_WBMWad_up5oPFlSjuMhRUmoDjUpZjwJSTQAVp5Xco0W7UItUPuk4XiMr_q4gXXidkXzn73jipJvCw-4r1QWPEkr_DX2lrFYLAjoc5U3elI6r0": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1M5vahf6lsK_WBMWad_up5oPFlSjuMhRUmoDjXpZjwJSTQAVp5Xco0W-MOsxPpkILlN-zmtg3YiYlEz3qqiyxAuHw55ecHUaAl8qDR3A7EOOUjoc5UCy3x4c0": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1M5vahf6lsK_WBMWad_up5oPFlSjuMhRUmoDjWpZjwJSTQAVp5Xco0W-8M4RG7wdPhYrvm4FPZio1Ezi323HhN6ytp47tRWKcsrqCBigzDOLUjoc5UMQO3baE": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1M5vahf6lsK_WBMWad_up5oPFlSjuMhRUmoDjRpZjwJSTQAVp5Xco0W-8LuhXrm9ayMuPn4gHbitgUynn_2ChM531itu5UUqQtqKXUiwmQNrIjoc5U6_TK_Fs": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1M5vahf6lsK_WBMWad_v13oPFhRju2qhAmoT-Jn4bjJC_4Ml93UtZuF-MMt0btxtHlZr7m5gKKjYwRmH2oj3gcuH095e1QAqVwqKzUjluTMKp9v8cWgnOBZw": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1M5vahf6lsK_WBMWad_vxjsvhWQiihlxEiuieAnrD1KCzPKhgjDJt0TOZYsEWxm9C1ZOzqtgfW3oITxS_3jntJ6y5t4-YFA6YlrvaCkUifZtYs94Eq": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1M5vahf6lsK_WBMWad_ux6seJiXyyyhxEYvjyXmIP8KDHCOml8U8UoAfkC4UbuldyzNOy35lHc3opEyS2qhiocvHs_5bsHVPIgq_bQhgrBM7w9_9Bdc1T7Obpq": dopplerPhases.bp,
  // survival
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y7vyne5tsLc-XAXeAzetkj_FhTjq2xCIrujqNjsH8eX-TbAYpCZElTeFcs0a8x9eyP7uxsVOM2o8RziuojC4c5i9u4u8BT-N7rRTkBvdt": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y7vyne5tsLc-XAXeAzetkj_FhTjq2xyIrujqNjsH8dy6SbgFyXMAlQLIMtELuxNTuY77j51Hc3YJGyCX_insa6C5ot-5QT-N7rXTHzhfD": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y7vyne5tsLc-XAXeAzetkj_FhTjq2xiIrujqNjsH_IHmVbw4gDpIlF7Nb5kO4k9CzZr_q5FbaiopNyyqoii0cvSZjsOcKT-N7rcPcFrXZ": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y7vyne5tsLc-XAXeAzetkj_FhTjq2wSIrujqNjsH_J3jDZlV1AsAmE-QNtxG6koCxY-mx41bcjo9CnC35inkb6C06tb5QT-N7rTRepqpg": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y7vyne5tsLc-AD3eAyedktd5kTjuxmRguqTiBpYPwJiPTcAUjCpohTOYPtES7ldzvYrjl5laLi4JBnC_6iS1PvHtst7wDV_Ui-fLJz1aWWu-XwP8": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y7vyne5tsLc-BG2WJ_uN3ouNlSiCpkBkYvzSCkpu3dnLGOFMmXJJ5FLMC5Ba-w4CzP763tFHZ3Y8Xnir73yJB6So4sOtUU71lpPMvbRQrHg": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y7vyne5tsLc-RAmaTyv5zsfNlcCSyhx8rtjSfn4vGLSLANkI-CJQjFrQJsxHrktfjMu6z5gbYi49FyS-rh3lJuHxst7oLAvci-PDehxaBb-MyRwuVrw": dopplerPhases.bp,
  // skeleton
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I5PeibbBiLs-SA1iUzv5mvOR7cDm7lA4i4gKJk4jxNWWRbwR0XpokQuJYthW6kdXmZu_h5wHZ2YMRmC6s3X9IuH5i5r0LVasj5OSJ2E5r5oFO": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I5PeibbBiLs-SA1iUzv5mvOR7cDm7lA4i4QKJk4jxNWWTZg5zDpV4R-QOsEO7lNa2NL_h41Da34tCyCiqhyxN6yxv4OoBVqcs5OSJ2Fw1OS4C": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I5PeibbBiLs-SA1iUzv5mvOR7cDm7lA4i4AKJk4jxNWWSPA51DZomRuECtka6lYDhZbm3tQGI3d0XmS_4hysd63ltt-kHAKF35OSJ2Jqs4QDO": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I5PeibbBiLs-SA1iUzv5mvOR7cDm7lA4i5wKJk4jxNWWSbQ8iDsMkQ7QLtUO7kNXmZLy24wLZjYwQyy6v2y5Nvy9t67oCVKN05OSJ2CIEz_WG": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I5PeibbBiLs-SA1iDwP5muOh7Sha-lA8lvziMgIr9HifOOV5kFJN4FOMPtRi9wdK2MuvksVPa34NMyyX62C0a7Ho_5-pWBaQtrqXfjFzfcepq5_yhcsc": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I5PeibbBiLs-SA1iC1Oxvj-xoXSu_kBQ9tjm6lob-KT-JPVAnCJojELJetUG5wIC1ZLjr7wXXgolFmCivjXhN7Hxi4-YEUKok87qX0V8jai52PA": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I5PeibbBiLs-SA1iSze91u_FsTju_qhAmoT-Jn4bjJC_4Ml93UtZuR7JYtEO-mtzjN-_gs1DXjN9MyHr92n4d7S89sL4AWaR2_vbSigzFZKp9v8c7W1qI3g": dopplerPhases.bp,
  // nomad
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1U-uaqZ6t_H_GeMWOf0f56tfNWXyGyhhh2jDGMnYftb3mSbQF0A5NzEbMI5BO4l4bvNujh5gPaj95Mzy75iStI7ito5-tXVvY7uvqAlag3iO0": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1U-uaqZ6t_H_GeMWOf0f56tfNWXyGyhhh1jDGMnYftby6SPAV2X8N3Q7NcsEa_lNezMuPq5wzY2IpHmHn6j3tNvytq5OhXBaY7uvqAC7ut2F0": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1U-uaqZ6t_H_GeMWOf0f56tfNWXyGyhhh0jDGMnYftb3rDbQcmCsMlQrEP5xTsxIa2Yuy2tVDdjIITyi352iob7C1j47tUBfA7uvqAy8gEoCY": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1U-uaqZ6t_H_GeMWOf0f56tfNWXyGyhhhzjDGMnYftbyqeblVzX5ohROZbtxfpxNDvZOjmsVSKj98Wzi_5jilO6ilose8GBKE7uvqAQvAc2Rg": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1U-uaqZ6t_H_GeMXSR0f5-ufNscCSyhx8rtjSfn4vGLSLANkI-DZF4E7EL4xiwxILgMLni41SM3o8Uz3j4h3tJ6ik_sO9WU_F3-KPUjRaBb-NU6ZNx2A": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1U-uaqZ6t_H_GeMXWFw_dJveB7TSW2nAcitwKJk4jxNWWVOlUiWZt0RO4MtkW8ldK2ML7i4wHW2t9Bm3n2iH5Kv3pttuwBU6Rw5OSJ2BsJTr2y": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1U-uaqZ6t_H_GeMWWcwO19oORoXSWMmBw1sTGAk5X8JRTLN1F4TowlROMLuxe8k9DjP-rj4QONjNhAnCuojiNLvytpt-pRUPci-PffilzIL_Rjtq5H6bYu": dopplerPhases.bp,
  // paracord
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y4OCqV6VgH_ScHnecxPxJoOloXCziqhEutDWR1Nv6JHuXbQUpCpIkQe8KsBjsxNLgYevltlTe3olHyHiv3StK73pqtugcEf1yeFJGil8": dopplerPhases.p1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y4OCqV6VgH_ScHnecxPxJoOloXCzhqhEutDWR1In_cimXOAMpAsRyROdethi7xtbmPuu0sgDW2N4UxS2v3S9OuC9t5bkcEf1y7nwgVpQ": dopplerPhases.p2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y4OCqV6VgH_ScHnecxPxJoOloXCzgqhEutDWR1N38IiqfZwd1CMF5EeEOskaxlNWxNeLq5gCPjIJNyn322ykduH054-ccEf1ylmda9Aw": dopplerPhases.p3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y4OCqV6VgH_ScHnecxPxJoOloXCznqhEutDWR1Nz7eSnCOwEpA5twQu4CsRe8ltyzMOrntAaM3dpMzS2siypK7CY54-4cEf1yr5PbGSk": dopplerPhases.p4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y4OCqV6VgH-OSHneYyPxzj-xoXSu_kBQ9tjm6lob-KT-JbQEkC8dxFLFYthK-x9TgMeyx5Q2Pjo1DzC6r3ClNuCc94OhWVKoiqbqX0V_9YbYNGA": dopplerPhases.sh,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y4OCqV6VgH-KGDH6vzO9ksu1sRjO2kSIrujqNjsH6cnzCagN0DsciELRf4Be-x9OxZbjmtAOKgt8Uny_7jCoavy4-474FT-N7rYiv01su": dopplerPhases.rb,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Y4OCqV6VgH_KfD2Sb0et3ou1WQiihlxEiuieAnrD1KCzPKhh1WcB3F-IPu0O4x9HnMO62tA3bj9gWmCz6i3lNui5i67kHWKYmq_CCkUifZiWg2J7C": dopplerPhases.bp,
  // gamma butterflies
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2qvxu97veBWSyajhREioQKVko7qJHr4Ml93UtZuF7EMshHumoXnY76w4wLe2IxAn3r3iXhO6Sxj6rkBAvZ3-KOBjV2TNqp9v8eAgEBjpg": dopplerPhases.gp1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2qvxu97veBWSyajhREioQKVko7qJHn4Ml93UtZuF-AK4USwmtS2Nei05w2NjNoQzCX9iXwavHo-57oKVfFw__GFjVvGNKp9v8f8XHnkNg": dopplerPhases.gp2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2qvxu97veBWSyajhREioQKVko7qJHj4Ml93UtZuTbULtxfsxNDjZejqtFbajIMUyy36iytOvS1u5-ZXVPAt_PbejgiSZap9v8cjE0cexQ": dopplerPhases.gp3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2qvxu97veBWSyajhREioQKVko7qJH_4Ml93UtZuQrVe4EOxkNHvYryx5g2L39oXyS6q2ixM5i9s474GUast_6PU3AuXY6p9v8diATcRqA": dopplerPhases.gp4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1Z-ua6bbZrLOmsD2qvxONzouBlSxa-lA8lvziMgIr9HifOOV5kFJp2Ee9b4Rntm4GxY7_ntQHc2o1DmH6r3Hgcv3w4t-pXU6ZzrPHQjQnfcepq0dwfRJw": dopplerPhases.em,
  // gamma bowies
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-uC4YbJsLM-RAXCZxNF3vd5uTiS-lCIjvC2VlorrHjvPP0V1C_0sHLBS9g67l9G0Mu_q5ATZ3t1BxSn6in5B6yc9t7kHBaFw_aPQ3QiTNLQ_ssICOr_5Gko8dFgH": dopplerPhases.gp1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-uC4YbJsLM-RAXCZxNF3vd5uTiS-lCIjvC2VlorrHjvPP0V1CP0sHLBS9g7tl4fgPujh71CNg91En36si3kY6ns-4OlQWfclqPbQ21zHZbVp4ZdWOr_5GrvoSFRK": dopplerPhases.gp2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-uC4YbJsLM-RAXCZxNF3vd5uTiS-lCIjvC2VlorrHjvPP0V1Cf0sHLBS9g7sl9WzN-q27gLWiYxDxH3_2y4avyxp575WAvck_aGGjADAYrU6s8EBOr_5Gs3270vO": dopplerPhases.gp3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-uC4YbJsLM-RAXCZxNF3vd5uTiS-lCIjvC2VlorrHjvPP0V1Dv0sHLBS9g6-xoXnNr6xsQze2IxFy377iX4d7itr4ehWA_V0_aPT2VyTMudrs8YLOr_5GgyA1D52": dopplerPhases.gp4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1I-uC4YbJsLM-RAXCZxNF3vd5sQiyhlBEjjDCEiI31JCLdO1JPVssnHaMU4EG-ltyyPuLq5gHYj9lMzyz7hyxNuCs-5OoDVKImrKTe21mXZ-Zu5I5Deqhh5Zn_hA": dopplerPhases.em,
  // gamma falchions
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d7v6tYK1iLs-SA1iXwON7sd5tQDmjmRg1jC2Nm5z8cBTLN1F4TowmFu4P4xaxkIHjMOrhs1CLjo5FxCj83XxN6Cs_6upWUKJ3_PLShg6SL_RjttqUSV6v": dopplerPhases.gp1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d7v6tYK1iLs-SA1iXwON7sd5tQDmjmRg1jC2Nm5z8cxTLN1F4ToxxF-4P4BTtl4DvZem04wbejY5AyyqsjS0a6Xw4tuYFVvcmrvfRhw2TL_RjttGzwP08": dopplerPhases.gp2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d7v6tYK1iLs-SA1iXwON7sd5tQDmjmRg1jC2Nm5z8chTLN1F4Tox2EecPuha9m4bhZuLhtQTZid4UxCT8h39PvCo54egAVqF2-PaF3QGSL_RjtnjgxS7B": dopplerPhases.gp3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d7v6tYK1iLs-SA1iXwON7sd5tQDmjmRg1jC2Nm5z8dRTLN1F4Tox2RO8NtxG9kYCxYbvisw3bj9lByCyo3ylKuy9stboEUqcn_a3RiFuVL_Rjtvg0XKwV": dopplerPhases.gp4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1d7v6tYK1iLs-SA1iVzOtkse1tcCSyhx8rtjSfn4vGLSLANkI-WZEiR-cOu0Hrm9S1Nunm41PejopGny_-iStBuys5sukBVvYjrqTV2RaBb-OVFNXjzg": dopplerPhases.em,
  // gamma huntsman
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7vG6YadsLM-SA1iXwON7sd5tQDmjmRg1jC2Nm5z8cBTLN1F4Tox4R7JZs0bsldLnMurg5VfWg4wUyyn72yhIuiY6tu1UBaAlrKDT2Q3HL_Rjtkcw7QQm": dopplerPhases.gp1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7vG6YadsLM-SA1iXwON7sd5tQDmjmRg1jC2Nm5z8cxTLN1F4TowiQ-MD5xe_moa1P-7ltA2IjIlNz3_7jiwd5yw44-YLB6Zzr6LWjQ6VL_RjttkcOtMw": dopplerPhases.gp2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7vG6YadsLM-SA1iXwON7sd5tQDmjmRg1jC2Nm5z8chTLN1F4ToxwTLFe5EO5x4LhYuvi5w3eiIwRyi2qjXgYvyZj4ugCWKssr6XRhwiTL_RjthxPDqn6": dopplerPhases.gp3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7vG6YadsLM-SA1iXwON7sd5tQDmjmRg1jC2Nm5z8dRTLN1F4TowjF-ULthGxkdDhZuqw4A3diYwTyiX33S8f5yto4rkKUKsirqzTigySL_RjtsSe7bgM": dopplerPhases.gp4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1P7vG6YadsLM-SA1iVzOtkse1tcCSyhx8rtjSfn4vGLSLANkI-A5d0Q7EI4BPqwdHlNe3m4Q3Zj4IQnn6s2ilJ6y5i5r4AU_cg-qaBiBaBb-MAj17m6g": dopplerPhases.em,
  // gamma daggers
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1L-uGmV6VgH_eSA2qR_up5oPFlSjuMhRUmoDjUpYPwJiPTcAIhApZzQ7EN5BexxobmYbmw7lDb2d9FyiT6iSgcvC9ssb4KVqJ0qPHJz1aWdVHoWzY": dopplerPhases.gp1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1L-uGmV6VgH_eSA2qR_up5oPFlSjuMhRUmoDjXpYPwJiPTcAQnD8YhTbML50btkobnNu7m5ACL2owRzHj62igYvy1q5-tRUaEt-KbJz1aWfS6Wzvg": dopplerPhases.gp2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1L-uGmV6VgH_eSA2qR_up5oPFlSjuMhRUmoDjWpYPwJiPTcFV2W5p3TeUDtUS4lIaxY7zgsgGLiIkUzHj83ChJuyZjt7lWB_cmqaDJz1aW8z9pbLE": dopplerPhases.gp3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1L-uGmV6VgH_eSA2qR_up5oPFlSjuMhRUmoDjRpYPwJiPTcFB2DJB3F-4LsBG_kd21Ne23tVPait9HmX6t2n5P6i1q5uoHAKJwq6TJz1aWm5wQ7fM": dopplerPhases.gp4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL6kJ_m-B1L-uGmV6VgH_WeC3WRzepJveB7TSW2nAcitwKJk4jxNWWXaAYgXMBwEe5btxKwx9O1Pu-0tg3ZjN1Bzi782iwa6i1otroAVqAh5OSJ2JW4jdt1": dopplerPhases.em,
  // gamma glocks
  // fn, mw
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2paalgIc-XAXeAzetkj_FhTjq2xCIgvzKGkbD1KCzPKhhzD5d3QORbuxjrk4C1NLzm5Abcj44Uyi342HlI6ixi5edRAKp0-KGBkUifZrIv8MDM": dopplerPhases.gp1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2paalgIc-XAXeAzetkj_FhTjq2xyIgvzKGkbD1KCzPKhgnC5pwTLNYsRLrlNXlMe-05gDZ3toWyCmqhyhP5y9r6udQWKIk__XUkUifZoShMfFw": dopplerPhases.gp2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2paalgIc-XAXeAzetkj_FhTjq2xiIgvzKGkbD1KCzPKhgmWcN0FLJYtUK7k4DgMuOx7g3ajNhAyH37iygc6ypt5-pQUassqaCFkUifZvBAXI_s": dopplerPhases.gp3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2paalgIc-XAXeAzetkj_FhTjq2wSIgvzKGkbD1KCzPKhhxC5FyRbII4Ua_ltDhY-Ln41fW2I1Ayn_9ii5P7Xpr5ekHV6Mg__HekUifZpA8glcU": dopplerPhases.gp4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2rZaF_IfyXMWqR0-x6tehzSi2MkhEosDa6lob-KT-JPwZzA5J4F-8Mt0a-ktTvNeyws1PfjIsQyiX9h3gYvSpr5bwFWash-7qX0V9IgS2WPw": dopplerPhases.em,
  // ft, ww
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2paalgIc-XAXeAzetkj_FhTjq2xCIgvzKGkbD0JC_OK1s-DZB4RuVcu0Tuk9TvPuyw5AWIiowUxCioii9A5yppsOkGU6ol8q3U3BaBb-O90lrtcQ": dopplerPhases.gp1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2paalgIc-XAXeAzetkj_FhTjq2xyIgvzKGkbD0JC_OK1s-CZEmFuUJ5hbsm9WyZuLr71OIgokRxH75ji4Y5nxi5u0BBPYs-aSGjBaBb-Mq3WZThA": dopplerPhases.gp2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2paalgIc-XAXeAzetkj_FhTjq2xiIgvzKGkbD0JC_OK1s-CptwReUJshXtwNeyZb605ATZ3owTziz_iiIa735pt70HBKVx-KPV3haBb-PioPG43g": dopplerPhases.gp3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2paalgIc-XAXeAzetkj_FhTjq2wSIgvzKGkbD0JC_OK1s-XsYjTLFbthbux9PuY77r4QGM2IIQxH-tiS9PvydusedXUad086feiRaBb-OUVddLaw": dopplerPhases.gp4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2rZaF_IfyXMWqR0-x6tehzSi2MkhEosDa6l4r9KD7KcFUoCsAhFrUL4BO_wNXgMbjhsgOIj41Cyn3-i39A6S44se9RU6Zz-qTJz1aW80BuuuM": dopplerPhases.em,
  // bs
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2paalgIc-XAXeAzetkj_FhTjq2xCIgvzKGkbDxJCrRJxgmWJZ3FuIO5kHqxoG2ZLy0slHYjIJBy3_5jCgcvXtq5b0DAvIlr_bfkUifZuUEOhNg": dopplerPhases.gp1,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2paalgIc-XAXeAzetkj_FhTjq2xyIgvzKGkbDxJCrRJxhxXJZ0F-MOtxHuxNflM-7g4lPbiYlGmH75jS1O63096-4KV6EjrKSCkUifZjlFqmva": dopplerPhases.gp2,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2paalgIc-XAXeAzetkj_FhTjq2xiIgvzKGkbDxJCrRJxglXJZ2TbJZs0W-wdThMOi2tgbdgo0Wy379jipKu3054bxUWKIl-PfUkUifZgAYNJ9_": dopplerPhases.gp3,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2paalgIc-XAXeAzetkj_FhTjq2wSIgvzKGkbDxJCrRJxglW8MmE7QL5kS7xNfuNOrl4QDbi40UzC_7hyof7SdrsOwKA6Mk_fbQkUifZmR-IxWr": dopplerPhases.gp4,
  "i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyL2kpnj9h1a4s2rZaF_IfyXMWqR0-x6tehzSi2MkhEosDa6kor4NzKJagcnXpp0QLFf4UOxktXjNLzjsgaP3oJEn3r4h3sY6nxi5r4AWfV3-bqX0V9xsO79gQ": dopplerPhases.em
};
var getDopplerInfo = (iconUrl) => {
  const hash = iconUrl.includes("/") ? iconUrl.split("/").pop()?.split("?")[0] || iconUrl : iconUrl;
  return iconToPhaseMapping[hash] || null;
};

// src/shared/history-pricing.ts
var ECONOMY_IMAGE_PATH = "/economy/image/";
function economyIconHash(icon) {
  const at = icon.indexOf(ECONOMY_IMAGE_PATH);
  const path = at >= 0 ? icon.slice(at + ECONOMY_IMAGE_PATH.length) : icon;
  return path.split(/[/?#]/)[0] ?? "";
}
function historyPhaseOf(icon) {
  if (!icon) return null;
  const hash = economyIconHash(icon);
  if (!hash) return null;
  const phase = getDopplerInfo(hash);
  return phase ? { name: phase.name, short: phase.short } : null;
}
var cents = (value) => Math.round(value * 100) / 100;
function quantityOf(item) {
  const amount = Number(item.amount ?? "1");
  return Number.isInteger(amount) && amount > 0 ? amount : 1;
}
function priceItem(item, descriptions, priceOf) {
  const key = `${item.classId}:${item.instanceId}`;
  const iconUrl = descriptions.icons[key] ?? item.iconUrl;
  const nameColor = descriptions.nameColors[key];
  const phase = historyPhaseOf(iconUrl);
  const price = item.marketHashName ? priceOf(item.marketHashName, phase?.name) : null;
  return {
    ...item,
    ...price ? { priceUsd: price.raw, priceDisplay: price.display } : {},
    ...iconUrl ? { iconUrl } : {},
    ...nameColor ? { nameColor } : {},
    ...phase ? { phase } : {}
  };
}
function priceHistoryTrade(trade, descriptions, priceOf) {
  const itemsGiven = trade.itemsGiven.map((item) => priceItem(item, descriptions, priceOf));
  const itemsReceived = trade.itemsReceived.map((item) => priceItem(item, descriptions, priceOf));
  const sum = (items) => cents(items.reduce((total, item) => total + (item.priceUsd ?? 0) * quantityOf(item), 0));
  const totalGivenUsd = sum(itemsGiven);
  const totalReceivedUsd = sum(itemsReceived);
  const unpricedCount = [...itemsGiven, ...itemsReceived].filter((item) => item.priceUsd === void 0).length;
  return {
    ...trade,
    itemsGiven,
    itemsReceived,
    totalGivenUsd,
    totalReceivedUsd,
    profitLossUsd: cents(totalReceivedUsd - totalGivenUsd),
    unpricedCount
  };
}

// src/shared/retrying-lazy-promise.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function createRetryingLazyPromise(factory) {
  let pending = null;
  return () => {
    pending ??= factory().catch((error) => {
      pending = null;
      throw error;
    });
    return pending;
  };
}

// src/shared/steam-page-credential.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var STEAM_COMMUNITY_ORIGIN = "https://steamcommunity.com";
function cleanToken(raw) {
  if (!raw) return null;
  const token = raw.replace(/&quot;/g, "").replace(/"/g, "").trim();
  if (token.length < 16 || token.length > 4096 || /\s/.test(token)) return null;
  return token;
}
function steamTokenExpiresAt(token) {
  const payload = token.split(".")[1];
  if (!payload) return null;
  try {
    const claims = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
    const exp = claims?.exp;
    return typeof exp === "number" && Number.isFinite(exp) && exp > 0 ? exp * 1e3 : null;
  } catch {
    return null;
  }
}
var STEAM_TOKEN_EXPIRY_MARGIN_MS = 60 * 1e3;
function isSteamTokenExpired(token, now) {
  const expiresAt = steamTokenExpiresAt(token);
  return expiresAt !== null && expiresAt - STEAM_TOKEN_EXPIRY_MARGIN_MS <= now;
}
function normalizeSteamPageCredential(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const record = value;
  const keys = Object.keys(record).sort();
  if (keys.length !== 2 || keys[0] !== "pageAccessToken" || keys[1] !== "pageSteamId") {
    return null;
  }
  const token = typeof record["pageAccessToken"] === "string" ? cleanToken(record["pageAccessToken"]) : null;
  const steamId = typeof record["pageSteamId"] === "string" ? record["pageSteamId"] : "";
  if (!token || !/^7656119\d{10}$/.test(steamId)) return null;
  return { pageAccessToken: token, pageSteamId: steamId };
}
function normalizeSteamPageCredentialResponse(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const record = value;
  if (Object.keys(record).length !== 1 || !("credential" in record)) return null;
  return normalizeSteamPageCredential(record["credential"]);
}
function isTrustedSteamPageSender(sender, extensionId) {
  if (!extensionId || sender.id !== extensionId || !sender.url) return false;
  try {
    const url = new URL(sender.url);
    if (url.origin !== STEAM_COMMUNITY_ORIGIN || url.username || url.password) return false;
    return sender.origin === void 0 || sender.origin === STEAM_COMMUNITY_ORIGIN;
  } catch {
    return false;
  }
}

// src/popup/contracts.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var POPUP_SETTINGS_SCHEMA_VERSION = 2;
var SUPPORTED_CURRENCIES = [
  "USD",
  "EUR",
  "GBP",
  "CNY",
  "RUB",
  "UAH",
  "BRL",
  "TRY",
  "PLN",
  "KZT",
  "CAD",
  "AUD",
  "JPY",
  "KRW",
  "INR"
];
var SUPPORTED_PRICE_SOURCES = [
  "buff163",
  "buff163_buy",
  "steam",
  "skinport",
  "dmarket",
  "csfloat",
  "youpin",
  "lisskins"
];
var DEFAULT_POPUP_SETTINGS = {
  schemaVersion: POPUP_SETTINGS_SCHEMA_VERSION,
  currency: "USD",
  priceSource: "buff163",
  // Existing installs currently follow /auth/me. Migration must preserve that
  // behaviour unless the user explicitly turns it off.
  enhancementsEnabled: true,
  salesNotifications: true,
  autoAcceptGifts: false,
  followCsboardSettings: true,
  showOnSteam: true,
  showCsboardPricesOnCsfloat: true,
  showBetterBuffOnBuff: false,
  // Portfolio upload is a separate, explicit opt-in and is never enabled by
  // installing/upgrading the extension or by pairing a device.
  portfolioSyncEnabled: false,
  portfolioSources: {
    inventory: false,
    tradeOffers: false,
    tradeHistory: false,
    marketHistory: false
  }
};
var DEFAULT_PORTFOLIO_STATUS = {
  connectionState: "unpaired",
  steamId: null,
  paused: false,
  sources: {
    inventory: { enabled: false, state: "disabled" },
    tradeOffers: { enabled: false, state: "disabled" },
    tradeHistory: { enabled: false, state: "disabled" },
    marketHistory: { enabled: false, state: "disabled" }
  },
  lastAttemptedAt: null,
  lastSuccessfulAt: null,
  queuedRecords: 0,
  retryAt: null
};
function isSupportedCurrency(value) {
  return typeof value === "string" && SUPPORTED_CURRENCIES.includes(value);
}
function isSupportedPriceSource(value) {
  return typeof value === "string" && SUPPORTED_PRICE_SOURCES.includes(value);
}

// src/background/steam-read-session-provider.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/steam-asset-properties.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@csfloat/cs2-inspect-serializer/dist/index.mjs
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@protobuf-ts/runtime/build/es2015/index.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@protobuf-ts/runtime/build/es2015/json-typings.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function typeofJsonValue(value) {
  let t2 = typeof value;
  if (t2 == "object") {
    if (Array.isArray(value))
      return "array";
    if (value === null)
      return "null";
  }
  return t2;
}
function isJsonObject(value) {
  return value !== null && typeof value == "object" && !Array.isArray(value);
}

// node_modules/@protobuf-ts/runtime/build/es2015/base64.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var encTable = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
var decTable = [];
for (let i = 0; i < encTable.length; i++)
  decTable[encTable[i].charCodeAt(0)] = i;
decTable["-".charCodeAt(0)] = encTable.indexOf("+");
decTable["_".charCodeAt(0)] = encTable.indexOf("/");
function base64decode(base64Str) {
  let es = base64Str.length * 3 / 4;
  if (base64Str[base64Str.length - 2] == "=")
    es -= 2;
  else if (base64Str[base64Str.length - 1] == "=")
    es -= 1;
  let bytes = new Uint8Array(es), bytePos = 0, groupPos = 0, b, p = 0;
  for (let i = 0; i < base64Str.length; i++) {
    b = decTable[base64Str.charCodeAt(i)];
    if (b === void 0) {
      switch (base64Str[i]) {
        case "=":
          groupPos = 0;
        // reset state when padding found
        case "\n":
        case "\r":
        case "	":
        case " ":
          continue;
        // skip white-space, and padding
        default:
          throw Error(`invalid base64 string.`);
      }
    }
    switch (groupPos) {
      case 0:
        p = b;
        groupPos = 1;
        break;
      case 1:
        bytes[bytePos++] = p << 2 | (b & 48) >> 4;
        p = b;
        groupPos = 2;
        break;
      case 2:
        bytes[bytePos++] = (p & 15) << 4 | (b & 60) >> 2;
        p = b;
        groupPos = 3;
        break;
      case 3:
        bytes[bytePos++] = (p & 3) << 6 | b;
        groupPos = 0;
        break;
    }
  }
  if (groupPos == 1)
    throw Error(`invalid base64 string.`);
  return bytes.subarray(0, bytePos);
}
function base64encode(bytes) {
  let base64 = "", groupPos = 0, b, p = 0;
  for (let i = 0; i < bytes.length; i++) {
    b = bytes[i];
    switch (groupPos) {
      case 0:
        base64 += encTable[b >> 2];
        p = (b & 3) << 4;
        groupPos = 1;
        break;
      case 1:
        base64 += encTable[p | b >> 4];
        p = (b & 15) << 2;
        groupPos = 2;
        break;
      case 2:
        base64 += encTable[p | b >> 6];
        base64 += encTable[b & 63];
        groupPos = 0;
        break;
    }
  }
  if (groupPos) {
    base64 += encTable[p];
    base64 += "=";
    if (groupPos == 1)
      base64 += "=";
  }
  return base64;
}

// node_modules/@protobuf-ts/runtime/build/es2015/binary-format-contract.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var UnknownFieldHandler;
(function(UnknownFieldHandler2) {
  UnknownFieldHandler2.symbol = /* @__PURE__ */ Symbol.for("protobuf-ts/unknown");
  UnknownFieldHandler2.onRead = (typeName, message, fieldNo, wireType, data) => {
    let container = is(message) ? message[UnknownFieldHandler2.symbol] : message[UnknownFieldHandler2.symbol] = [];
    container.push({ no: fieldNo, wireType, data });
  };
  UnknownFieldHandler2.onWrite = (typeName, message, writer) => {
    for (let { no, wireType, data } of UnknownFieldHandler2.list(message))
      writer.tag(no, wireType).raw(data);
  };
  UnknownFieldHandler2.list = (message, fieldNo) => {
    if (is(message)) {
      let all = message[UnknownFieldHandler2.symbol];
      return fieldNo ? all.filter((uf) => uf.no == fieldNo) : all;
    }
    return [];
  };
  UnknownFieldHandler2.last = (message, fieldNo) => UnknownFieldHandler2.list(message, fieldNo).slice(-1)[0];
  const is = (message) => message && Array.isArray(message[UnknownFieldHandler2.symbol]);
})(UnknownFieldHandler || (UnknownFieldHandler = {}));
var WireType;
(function(WireType2) {
  WireType2[WireType2["Varint"] = 0] = "Varint";
  WireType2[WireType2["Bit64"] = 1] = "Bit64";
  WireType2[WireType2["LengthDelimited"] = 2] = "LengthDelimited";
  WireType2[WireType2["StartGroup"] = 3] = "StartGroup";
  WireType2[WireType2["EndGroup"] = 4] = "EndGroup";
  WireType2[WireType2["Bit32"] = 5] = "Bit32";
})(WireType || (WireType = {}));

// node_modules/@protobuf-ts/runtime/build/es2015/binary-reader.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@protobuf-ts/runtime/build/es2015/pb-long.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@protobuf-ts/runtime/build/es2015/goog-varint.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function varint64read() {
  let lowBits = 0;
  let highBits = 0;
  for (let shift = 0; shift < 28; shift += 7) {
    let b = this.buf[this.pos++];
    lowBits |= (b & 127) << shift;
    if ((b & 128) == 0) {
      this.assertBounds();
      return [lowBits, highBits];
    }
  }
  let middleByte = this.buf[this.pos++];
  lowBits |= (middleByte & 15) << 28;
  highBits = (middleByte & 112) >> 4;
  if ((middleByte & 128) == 0) {
    this.assertBounds();
    return [lowBits, highBits];
  }
  for (let shift = 3; shift <= 31; shift += 7) {
    let b = this.buf[this.pos++];
    highBits |= (b & 127) << shift;
    if ((b & 128) == 0) {
      this.assertBounds();
      return [lowBits, highBits];
    }
  }
  throw new Error("invalid varint");
}
function varint64write(lo, hi, bytes) {
  for (let i = 0; i < 28; i = i + 7) {
    const shift = lo >>> i;
    const hasNext = !(shift >>> 7 == 0 && hi == 0);
    const byte = (hasNext ? shift | 128 : shift) & 255;
    bytes.push(byte);
    if (!hasNext) {
      return;
    }
  }
  const splitBits = lo >>> 28 & 15 | (hi & 7) << 4;
  const hasMoreBits = !(hi >> 3 == 0);
  bytes.push((hasMoreBits ? splitBits | 128 : splitBits) & 255);
  if (!hasMoreBits) {
    return;
  }
  for (let i = 3; i < 31; i = i + 7) {
    const shift = hi >>> i;
    const hasNext = !(shift >>> 7 == 0);
    const byte = (hasNext ? shift | 128 : shift) & 255;
    bytes.push(byte);
    if (!hasNext) {
      return;
    }
  }
  bytes.push(hi >>> 31 & 1);
}
var TWO_PWR_32_DBL = (1 << 16) * (1 << 16);
function int64fromString(dec) {
  let minus = dec[0] == "-";
  if (minus)
    dec = dec.slice(1);
  const base = 1e6;
  let lowBits = 0;
  let highBits = 0;
  function add1e6digit(begin, end) {
    const digit1e6 = Number(dec.slice(begin, end));
    highBits *= base;
    lowBits = lowBits * base + digit1e6;
    if (lowBits >= TWO_PWR_32_DBL) {
      highBits = highBits + (lowBits / TWO_PWR_32_DBL | 0);
      lowBits = lowBits % TWO_PWR_32_DBL;
    }
  }
  add1e6digit(-24, -18);
  add1e6digit(-18, -12);
  add1e6digit(-12, -6);
  add1e6digit(-6);
  return [minus, lowBits, highBits];
}
function int64toString(bitsLow, bitsHigh) {
  if (bitsHigh >>> 0 <= 2097151) {
    return "" + (TWO_PWR_32_DBL * bitsHigh + (bitsLow >>> 0));
  }
  let low = bitsLow & 16777215;
  let mid = (bitsLow >>> 24 | bitsHigh << 8) >>> 0 & 16777215;
  let high = bitsHigh >> 16 & 65535;
  let digitA = low + mid * 6777216 + high * 6710656;
  let digitB = mid + high * 8147497;
  let digitC = high * 2;
  let base = 1e7;
  if (digitA >= base) {
    digitB += Math.floor(digitA / base);
    digitA %= base;
  }
  if (digitB >= base) {
    digitC += Math.floor(digitB / base);
    digitB %= base;
  }
  function decimalFrom1e7(digit1e7, needLeadingZeros) {
    let partial = digit1e7 ? String(digit1e7) : "";
    if (needLeadingZeros) {
      return "0000000".slice(partial.length) + partial;
    }
    return partial;
  }
  return decimalFrom1e7(
    digitC,
    /*needLeadingZeros=*/
    0
  ) + decimalFrom1e7(
    digitB,
    /*needLeadingZeros=*/
    digitC
  ) + // If the final 1e7 digit didn't need leading zeros, we would have
  // returned via the trivial code path at the top.
  decimalFrom1e7(
    digitA,
    /*needLeadingZeros=*/
    1
  );
}
function varint32write(value, bytes) {
  if (value >= 0) {
    while (value > 127) {
      bytes.push(value & 127 | 128);
      value = value >>> 7;
    }
    bytes.push(value);
  } else {
    for (let i = 0; i < 9; i++) {
      bytes.push(value & 127 | 128);
      value = value >> 7;
    }
    bytes.push(1);
  }
}
function varint32read() {
  let b = this.buf[this.pos++];
  let result = b & 127;
  if ((b & 128) == 0) {
    this.assertBounds();
    return result;
  }
  b = this.buf[this.pos++];
  result |= (b & 127) << 7;
  if ((b & 128) == 0) {
    this.assertBounds();
    return result;
  }
  b = this.buf[this.pos++];
  result |= (b & 127) << 14;
  if ((b & 128) == 0) {
    this.assertBounds();
    return result;
  }
  b = this.buf[this.pos++];
  result |= (b & 127) << 21;
  if ((b & 128) == 0) {
    this.assertBounds();
    return result;
  }
  b = this.buf[this.pos++];
  result |= (b & 15) << 28;
  for (let readBytes = 5; (b & 128) !== 0 && readBytes < 10; readBytes++)
    b = this.buf[this.pos++];
  if ((b & 128) != 0)
    throw new Error("invalid varint");
  this.assertBounds();
  return result >>> 0;
}

// node_modules/@protobuf-ts/runtime/build/es2015/pb-long.js
var BI;
function detectBi() {
  const dv = new DataView(new ArrayBuffer(8));
  const ok = globalThis.BigInt !== void 0 && typeof dv.getBigInt64 === "function" && typeof dv.getBigUint64 === "function" && typeof dv.setBigInt64 === "function" && typeof dv.setBigUint64 === "function";
  BI = ok ? {
    MIN: BigInt("-9223372036854775808"),
    MAX: BigInt("9223372036854775807"),
    UMIN: BigInt("0"),
    UMAX: BigInt("18446744073709551615"),
    C: BigInt,
    V: dv
  } : void 0;
}
detectBi();
function assertBi(bi) {
  if (!bi)
    throw new Error("BigInt unavailable, see https://github.com/timostamm/protobuf-ts/blob/v1.0.8/MANUAL.md#bigint-support");
}
var RE_DECIMAL_STR = /^-?[0-9]+$/;
var TWO_PWR_32_DBL2 = 4294967296;
var HALF_2_PWR_32 = 2147483648;
var SharedPbLong = class {
  /**
   * Create a new instance with the given bits.
   */
  constructor(lo, hi) {
    this.lo = lo | 0;
    this.hi = hi | 0;
  }
  /**
   * Is this instance equal to 0?
   */
  isZero() {
    return this.lo == 0 && this.hi == 0;
  }
  /**
   * Convert to a native number.
   */
  toNumber() {
    let result = this.hi * TWO_PWR_32_DBL2 + (this.lo >>> 0);
    if (!Number.isSafeInteger(result))
      throw new Error("cannot convert to safe number");
    return result;
  }
};
var PbULong = class _PbULong extends SharedPbLong {
  /**
   * Create instance from a `string`, `number` or `bigint`.
   */
  static from(value) {
    if (BI)
      switch (typeof value) {
        case "string":
          if (value == "0")
            return this.ZERO;
          if (value == "")
            throw new Error("string is no integer");
          value = BI.C(value);
        case "number":
          if (value === 0)
            return this.ZERO;
          value = BI.C(value);
        case "bigint":
          if (!value)
            return this.ZERO;
          if (value < BI.UMIN)
            throw new Error("signed value for ulong");
          if (value > BI.UMAX)
            throw new Error("ulong too large");
          BI.V.setBigUint64(0, value, true);
          return new _PbULong(BI.V.getInt32(0, true), BI.V.getInt32(4, true));
      }
    else
      switch (typeof value) {
        case "string":
          if (value == "0")
            return this.ZERO;
          value = value.trim();
          if (!RE_DECIMAL_STR.test(value))
            throw new Error("string is no integer");
          let [minus, lo, hi] = int64fromString(value);
          if (minus)
            throw new Error("signed value for ulong");
          return new _PbULong(lo, hi);
        case "number":
          if (value == 0)
            return this.ZERO;
          if (!Number.isSafeInteger(value))
            throw new Error("number is no integer");
          if (value < 0)
            throw new Error("signed value for ulong");
          return new _PbULong(value, value / TWO_PWR_32_DBL2);
      }
    throw new Error("unknown value " + typeof value);
  }
  /**
   * Convert to decimal string.
   */
  toString() {
    return BI ? this.toBigInt().toString() : int64toString(this.lo, this.hi);
  }
  /**
   * Convert to native bigint.
   */
  toBigInt() {
    assertBi(BI);
    BI.V.setInt32(0, this.lo, true);
    BI.V.setInt32(4, this.hi, true);
    return BI.V.getBigUint64(0, true);
  }
};
PbULong.ZERO = new PbULong(0, 0);
var PbLong = class _PbLong extends SharedPbLong {
  /**
   * Create instance from a `string`, `number` or `bigint`.
   */
  static from(value) {
    if (BI)
      switch (typeof value) {
        case "string":
          if (value == "0")
            return this.ZERO;
          if (value == "")
            throw new Error("string is no integer");
          value = BI.C(value);
        case "number":
          if (value === 0)
            return this.ZERO;
          value = BI.C(value);
        case "bigint":
          if (!value)
            return this.ZERO;
          if (value < BI.MIN)
            throw new Error("signed long too small");
          if (value > BI.MAX)
            throw new Error("signed long too large");
          BI.V.setBigInt64(0, value, true);
          return new _PbLong(BI.V.getInt32(0, true), BI.V.getInt32(4, true));
      }
    else
      switch (typeof value) {
        case "string":
          if (value == "0")
            return this.ZERO;
          value = value.trim();
          if (!RE_DECIMAL_STR.test(value))
            throw new Error("string is no integer");
          let [minus, lo, hi] = int64fromString(value);
          if (minus) {
            if (hi > HALF_2_PWR_32 || hi == HALF_2_PWR_32 && lo != 0)
              throw new Error("signed long too small");
          } else if (hi >= HALF_2_PWR_32)
            throw new Error("signed long too large");
          let pbl = new _PbLong(lo, hi);
          return minus ? pbl.negate() : pbl;
        case "number":
          if (value == 0)
            return this.ZERO;
          if (!Number.isSafeInteger(value))
            throw new Error("number is no integer");
          return value > 0 ? new _PbLong(value, value / TWO_PWR_32_DBL2) : new _PbLong(-value, -value / TWO_PWR_32_DBL2).negate();
      }
    throw new Error("unknown value " + typeof value);
  }
  /**
   * Do we have a minus sign?
   */
  isNegative() {
    return (this.hi & HALF_2_PWR_32) !== 0;
  }
  /**
   * Negate two's complement.
   * Invert all the bits and add one to the result.
   */
  negate() {
    let hi = ~this.hi, lo = this.lo;
    if (lo)
      lo = ~lo + 1;
    else
      hi += 1;
    return new _PbLong(lo, hi);
  }
  /**
   * Convert to decimal string.
   */
  toString() {
    if (BI)
      return this.toBigInt().toString();
    if (this.isNegative()) {
      let n = this.negate();
      return "-" + int64toString(n.lo, n.hi);
    }
    return int64toString(this.lo, this.hi);
  }
  /**
   * Convert to native bigint.
   */
  toBigInt() {
    assertBi(BI);
    BI.V.setInt32(0, this.lo, true);
    BI.V.setInt32(4, this.hi, true);
    return BI.V.getBigInt64(0, true);
  }
};
PbLong.ZERO = new PbLong(0, 0);

// node_modules/@protobuf-ts/runtime/build/es2015/binary-reader.js
var defaultsRead = {
  readUnknownField: true,
  readerFactory: (bytes) => new BinaryReader(bytes)
};
function binaryReadOptions(options) {
  return options ? Object.assign(Object.assign({}, defaultsRead), options) : defaultsRead;
}
var BinaryReader = class {
  constructor(buf, textDecoder) {
    this.varint64 = varint64read;
    this.uint32 = varint32read;
    this.buf = buf;
    this.len = buf.length;
    this.pos = 0;
    this.view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
    this.textDecoder = textDecoder !== null && textDecoder !== void 0 ? textDecoder : new TextDecoder("utf-8", {
      fatal: true,
      ignoreBOM: true
    });
  }
  /**
   * Reads a tag - field number and wire type.
   */
  tag() {
    let tag = this.uint32(), fieldNo = tag >>> 3, wireType = tag & 7;
    if (fieldNo <= 0 || wireType < 0 || wireType > 5)
      throw new Error("illegal tag: field no " + fieldNo + " wire type " + wireType);
    return [fieldNo, wireType];
  }
  /**
   * Skip one element on the wire and return the skipped data.
   * Supports WireType.StartGroup since v2.0.0-alpha.23.
   */
  skip(wireType) {
    let start = this.pos;
    switch (wireType) {
      case WireType.Varint:
        while (this.buf[this.pos++] & 128) {
        }
        break;
      case WireType.Bit64:
        this.pos += 4;
      case WireType.Bit32:
        this.pos += 4;
        break;
      case WireType.LengthDelimited:
        let len = this.uint32();
        this.pos += len;
        break;
      case WireType.StartGroup:
        let t2;
        while ((t2 = this.tag()[1]) !== WireType.EndGroup) {
          this.skip(t2);
        }
        break;
      default:
        throw new Error("cant skip wire type " + wireType);
    }
    this.assertBounds();
    return this.buf.subarray(start, this.pos);
  }
  /**
   * Throws error if position in byte array is out of range.
   */
  assertBounds() {
    if (this.pos > this.len)
      throw new RangeError("premature EOF");
  }
  /**
   * Read a `int32` field, a signed 32 bit varint.
   */
  int32() {
    return this.uint32() | 0;
  }
  /**
   * Read a `sint32` field, a signed, zigzag-encoded 32-bit varint.
   */
  sint32() {
    let zze = this.uint32();
    return zze >>> 1 ^ -(zze & 1);
  }
  /**
   * Read a `int64` field, a signed 64-bit varint.
   */
  int64() {
    return new PbLong(...this.varint64());
  }
  /**
   * Read a `uint64` field, an unsigned 64-bit varint.
   */
  uint64() {
    return new PbULong(...this.varint64());
  }
  /**
   * Read a `sint64` field, a signed, zig-zag-encoded 64-bit varint.
   */
  sint64() {
    let [lo, hi] = this.varint64();
    let s = -(lo & 1);
    lo = (lo >>> 1 | (hi & 1) << 31) ^ s;
    hi = hi >>> 1 ^ s;
    return new PbLong(lo, hi);
  }
  /**
   * Read a `bool` field, a variant.
   */
  bool() {
    let [lo, hi] = this.varint64();
    return lo !== 0 || hi !== 0;
  }
  /**
   * Read a `fixed32` field, an unsigned, fixed-length 32-bit integer.
   */
  fixed32() {
    return this.view.getUint32((this.pos += 4) - 4, true);
  }
  /**
   * Read a `sfixed32` field, a signed, fixed-length 32-bit integer.
   */
  sfixed32() {
    return this.view.getInt32((this.pos += 4) - 4, true);
  }
  /**
   * Read a `fixed64` field, an unsigned, fixed-length 64 bit integer.
   */
  fixed64() {
    return new PbULong(this.sfixed32(), this.sfixed32());
  }
  /**
   * Read a `fixed64` field, a signed, fixed-length 64-bit integer.
   */
  sfixed64() {
    return new PbLong(this.sfixed32(), this.sfixed32());
  }
  /**
   * Read a `float` field, 32-bit floating point number.
   */
  float() {
    return this.view.getFloat32((this.pos += 4) - 4, true);
  }
  /**
   * Read a `double` field, a 64-bit floating point number.
   */
  double() {
    return this.view.getFloat64((this.pos += 8) - 8, true);
  }
  /**
   * Read a `bytes` field, length-delimited arbitrary data.
   */
  bytes() {
    let len = this.uint32();
    let start = this.pos;
    this.pos += len;
    this.assertBounds();
    return this.buf.subarray(start, start + len);
  }
  /**
   * Read a `string` field, length-delimited data converted to UTF-8 text.
   */
  string() {
    return this.textDecoder.decode(this.bytes());
  }
};

// node_modules/@protobuf-ts/runtime/build/es2015/binary-writer.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@protobuf-ts/runtime/build/es2015/assert.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function assert(condition, msg) {
  if (!condition) {
    throw new Error(msg);
  }
}
var FLOAT32_MAX = 34028234663852886e22;
var FLOAT32_MIN = -34028234663852886e22;
var UINT32_MAX = 4294967295;
var INT32_MAX = 2147483647;
var INT32_MIN = -2147483648;
function assertInt32(arg) {
  if (typeof arg !== "number")
    throw new Error("invalid int 32: " + typeof arg);
  if (!Number.isInteger(arg) || arg > INT32_MAX || arg < INT32_MIN)
    throw new Error("invalid int 32: " + arg);
}
function assertUInt32(arg) {
  if (typeof arg !== "number")
    throw new Error("invalid uint 32: " + typeof arg);
  if (!Number.isInteger(arg) || arg > UINT32_MAX || arg < 0)
    throw new Error("invalid uint 32: " + arg);
}
function assertFloat32(arg) {
  if (typeof arg !== "number")
    throw new Error("invalid float 32: " + typeof arg);
  if (!Number.isFinite(arg))
    return;
  if (arg > FLOAT32_MAX || arg < FLOAT32_MIN)
    throw new Error("invalid float 32: " + arg);
}

// node_modules/@protobuf-ts/runtime/build/es2015/binary-writer.js
var defaultsWrite = {
  writeUnknownFields: true,
  writerFactory: () => new BinaryWriter()
};
function binaryWriteOptions(options) {
  return options ? Object.assign(Object.assign({}, defaultsWrite), options) : defaultsWrite;
}
var BinaryWriter = class {
  constructor(textEncoder) {
    this.stack = [];
    this.textEncoder = textEncoder !== null && textEncoder !== void 0 ? textEncoder : new TextEncoder();
    this.chunks = [];
    this.buf = [];
  }
  /**
   * Return all bytes written and reset this writer.
   */
  finish() {
    this.chunks.push(new Uint8Array(this.buf));
    let len = 0;
    for (let i = 0; i < this.chunks.length; i++)
      len += this.chunks[i].length;
    let bytes = new Uint8Array(len);
    let offset = 0;
    for (let i = 0; i < this.chunks.length; i++) {
      bytes.set(this.chunks[i], offset);
      offset += this.chunks[i].length;
    }
    this.chunks = [];
    return bytes;
  }
  /**
   * Start a new fork for length-delimited data like a message
   * or a packed repeated field.
   *
   * Must be joined later with `join()`.
   */
  fork() {
    this.stack.push({ chunks: this.chunks, buf: this.buf });
    this.chunks = [];
    this.buf = [];
    return this;
  }
  /**
   * Join the last fork. Write its length and bytes, then
   * return to the previous state.
   */
  join() {
    let chunk = this.finish();
    let prev = this.stack.pop();
    if (!prev)
      throw new Error("invalid state, fork stack empty");
    this.chunks = prev.chunks;
    this.buf = prev.buf;
    this.uint32(chunk.byteLength);
    return this.raw(chunk);
  }
  /**
   * Writes a tag (field number and wire type).
   *
   * Equivalent to `uint32( (fieldNo << 3 | type) >>> 0 )`.
   *
   * Generated code should compute the tag ahead of time and call `uint32()`.
   */
  tag(fieldNo, type) {
    return this.uint32((fieldNo << 3 | type) >>> 0);
  }
  /**
   * Write a chunk of raw bytes.
   */
  raw(chunk) {
    if (this.buf.length) {
      this.chunks.push(new Uint8Array(this.buf));
      this.buf = [];
    }
    this.chunks.push(chunk);
    return this;
  }
  /**
   * Write a `uint32` value, an unsigned 32 bit varint.
   */
  uint32(value) {
    assertUInt32(value);
    while (value > 127) {
      this.buf.push(value & 127 | 128);
      value = value >>> 7;
    }
    this.buf.push(value);
    return this;
  }
  /**
   * Write a `int32` value, a signed 32 bit varint.
   */
  int32(value) {
    assertInt32(value);
    varint32write(value, this.buf);
    return this;
  }
  /**
   * Write a `bool` value, a variant.
   */
  bool(value) {
    this.buf.push(value ? 1 : 0);
    return this;
  }
  /**
   * Write a `bytes` value, length-delimited arbitrary data.
   */
  bytes(value) {
    this.uint32(value.byteLength);
    return this.raw(value);
  }
  /**
   * Write a `string` value, length-delimited data converted to UTF-8 text.
   */
  string(value) {
    let chunk = this.textEncoder.encode(value);
    this.uint32(chunk.byteLength);
    return this.raw(chunk);
  }
  /**
   * Write a `float` value, 32-bit floating point number.
   */
  float(value) {
    assertFloat32(value);
    let chunk = new Uint8Array(4);
    new DataView(chunk.buffer).setFloat32(0, value, true);
    return this.raw(chunk);
  }
  /**
   * Write a `double` value, a 64-bit floating point number.
   */
  double(value) {
    let chunk = new Uint8Array(8);
    new DataView(chunk.buffer).setFloat64(0, value, true);
    return this.raw(chunk);
  }
  /**
   * Write a `fixed32` value, an unsigned, fixed-length 32-bit integer.
   */
  fixed32(value) {
    assertUInt32(value);
    let chunk = new Uint8Array(4);
    new DataView(chunk.buffer).setUint32(0, value, true);
    return this.raw(chunk);
  }
  /**
   * Write a `sfixed32` value, a signed, fixed-length 32-bit integer.
   */
  sfixed32(value) {
    assertInt32(value);
    let chunk = new Uint8Array(4);
    new DataView(chunk.buffer).setInt32(0, value, true);
    return this.raw(chunk);
  }
  /**
   * Write a `sint32` value, a signed, zigzag-encoded 32-bit varint.
   */
  sint32(value) {
    assertInt32(value);
    value = (value << 1 ^ value >> 31) >>> 0;
    varint32write(value, this.buf);
    return this;
  }
  /**
   * Write a `fixed64` value, a signed, fixed-length 64-bit integer.
   */
  sfixed64(value) {
    let chunk = new Uint8Array(8);
    let view = new DataView(chunk.buffer);
    let long = PbLong.from(value);
    view.setInt32(0, long.lo, true);
    view.setInt32(4, long.hi, true);
    return this.raw(chunk);
  }
  /**
   * Write a `fixed64` value, an unsigned, fixed-length 64 bit integer.
   */
  fixed64(value) {
    let chunk = new Uint8Array(8);
    let view = new DataView(chunk.buffer);
    let long = PbULong.from(value);
    view.setInt32(0, long.lo, true);
    view.setInt32(4, long.hi, true);
    return this.raw(chunk);
  }
  /**
   * Write a `int64` value, a signed 64-bit varint.
   */
  int64(value) {
    let long = PbLong.from(value);
    varint64write(long.lo, long.hi, this.buf);
    return this;
  }
  /**
   * Write a `sint64` value, a signed, zig-zag-encoded 64-bit varint.
   */
  sint64(value) {
    let long = PbLong.from(value), sign = long.hi >> 31, lo = long.lo << 1 ^ sign, hi = (long.hi << 1 | long.lo >>> 31) ^ sign;
    varint64write(lo, hi, this.buf);
    return this;
  }
  /**
   * Write a `uint64` value, an unsigned 64-bit varint.
   */
  uint64(value) {
    let long = PbULong.from(value);
    varint64write(long.lo, long.hi, this.buf);
    return this;
  }
};

// node_modules/@protobuf-ts/runtime/build/es2015/json-format-contract.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var defaultsWrite2 = {
  emitDefaultValues: false,
  enumAsInteger: false,
  useProtoFieldName: false,
  prettySpaces: 0
};
var defaultsRead2 = {
  ignoreUnknownFields: false
};
function jsonReadOptions(options) {
  return options ? Object.assign(Object.assign({}, defaultsRead2), options) : defaultsRead2;
}
function jsonWriteOptions(options) {
  return options ? Object.assign(Object.assign({}, defaultsWrite2), options) : defaultsWrite2;
}

// node_modules/@protobuf-ts/runtime/build/es2015/message-type-contract.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var MESSAGE_TYPE = /* @__PURE__ */ Symbol.for("protobuf-ts/message-type");

// node_modules/@protobuf-ts/runtime/build/es2015/message-type.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-info.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@protobuf-ts/runtime/build/es2015/lower-camel-case.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function lowerCamelCase(snakeCase) {
  let capNext = false;
  const sb = [];
  for (let i = 0; i < snakeCase.length; i++) {
    let next = snakeCase.charAt(i);
    if (next == "_") {
      capNext = true;
    } else if (/\d/.test(next)) {
      sb.push(next);
      capNext = true;
    } else if (capNext) {
      sb.push(next.toUpperCase());
      capNext = false;
    } else if (i == 0) {
      sb.push(next.toLowerCase());
    } else {
      sb.push(next);
    }
  }
  return sb.join("");
}

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-info.js
var ScalarType;
(function(ScalarType2) {
  ScalarType2[ScalarType2["DOUBLE"] = 1] = "DOUBLE";
  ScalarType2[ScalarType2["FLOAT"] = 2] = "FLOAT";
  ScalarType2[ScalarType2["INT64"] = 3] = "INT64";
  ScalarType2[ScalarType2["UINT64"] = 4] = "UINT64";
  ScalarType2[ScalarType2["INT32"] = 5] = "INT32";
  ScalarType2[ScalarType2["FIXED64"] = 6] = "FIXED64";
  ScalarType2[ScalarType2["FIXED32"] = 7] = "FIXED32";
  ScalarType2[ScalarType2["BOOL"] = 8] = "BOOL";
  ScalarType2[ScalarType2["STRING"] = 9] = "STRING";
  ScalarType2[ScalarType2["BYTES"] = 12] = "BYTES";
  ScalarType2[ScalarType2["UINT32"] = 13] = "UINT32";
  ScalarType2[ScalarType2["SFIXED32"] = 15] = "SFIXED32";
  ScalarType2[ScalarType2["SFIXED64"] = 16] = "SFIXED64";
  ScalarType2[ScalarType2["SINT32"] = 17] = "SINT32";
  ScalarType2[ScalarType2["SINT64"] = 18] = "SINT64";
})(ScalarType || (ScalarType = {}));
var LongType;
(function(LongType2) {
  LongType2[LongType2["BIGINT"] = 0] = "BIGINT";
  LongType2[LongType2["STRING"] = 1] = "STRING";
  LongType2[LongType2["NUMBER"] = 2] = "NUMBER";
})(LongType || (LongType = {}));
var RepeatType;
(function(RepeatType2) {
  RepeatType2[RepeatType2["NO"] = 0] = "NO";
  RepeatType2[RepeatType2["PACKED"] = 1] = "PACKED";
  RepeatType2[RepeatType2["UNPACKED"] = 2] = "UNPACKED";
})(RepeatType || (RepeatType = {}));
function normalizeFieldInfo(field) {
  var _a, _b, _c, _d;
  field.localName = (_a = field.localName) !== null && _a !== void 0 ? _a : lowerCamelCase(field.name);
  field.jsonName = (_b = field.jsonName) !== null && _b !== void 0 ? _b : lowerCamelCase(field.name);
  field.repeat = (_c = field.repeat) !== null && _c !== void 0 ? _c : RepeatType.NO;
  field.opt = (_d = field.opt) !== null && _d !== void 0 ? _d : field.repeat ? false : field.oneof ? false : field.kind == "message";
  return field;
}

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-type-check.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@protobuf-ts/runtime/build/es2015/oneof.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function isOneofGroup(any) {
  if (typeof any != "object" || any === null || !any.hasOwnProperty("oneofKind")) {
    return false;
  }
  switch (typeof any.oneofKind) {
    case "string":
      if (any[any.oneofKind] === void 0)
        return false;
      return Object.keys(any).length == 2;
    case "undefined":
      return Object.keys(any).length == 1;
    default:
      return false;
  }
}

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-type-check.js
var ReflectionTypeCheck = class {
  constructor(info) {
    var _a;
    this.fields = (_a = info.fields) !== null && _a !== void 0 ? _a : [];
  }
  prepare() {
    if (this.data)
      return;
    const req = [], known = [], oneofs = [];
    for (let field of this.fields) {
      if (field.oneof) {
        if (!oneofs.includes(field.oneof)) {
          oneofs.push(field.oneof);
          req.push(field.oneof);
          known.push(field.oneof);
        }
      } else {
        known.push(field.localName);
        switch (field.kind) {
          case "scalar":
          case "enum":
            if (!field.opt || field.repeat)
              req.push(field.localName);
            break;
          case "message":
            if (field.repeat)
              req.push(field.localName);
            break;
          case "map":
            req.push(field.localName);
            break;
        }
      }
    }
    this.data = { req, known, oneofs: Object.values(oneofs) };
  }
  /**
   * Is the argument a valid message as specified by the
   * reflection information?
   *
   * Checks all field types recursively. The `depth`
   * specifies how deep into the structure the check will be.
   *
   * With a depth of 0, only the presence of fields
   * is checked.
   *
   * With a depth of 1 or more, the field types are checked.
   *
   * With a depth of 2 or more, the members of map, repeated
   * and message fields are checked.
   *
   * Message fields will be checked recursively with depth - 1.
   *
   * The number of map entries / repeated values being checked
   * is < depth.
   */
  is(message, depth, allowExcessProperties = false) {
    if (depth < 0)
      return true;
    if (message === null || message === void 0 || typeof message != "object")
      return false;
    this.prepare();
    let keys = Object.keys(message), data = this.data;
    if (keys.length < data.req.length || data.req.some((n) => !keys.includes(n)))
      return false;
    if (!allowExcessProperties) {
      if (keys.some((k) => !data.known.includes(k)))
        return false;
    }
    if (depth < 1) {
      return true;
    }
    for (const name of data.oneofs) {
      const group = message[name];
      if (!isOneofGroup(group))
        return false;
      if (group.oneofKind === void 0)
        continue;
      const field = this.fields.find((f) => f.localName === group.oneofKind);
      if (!field)
        return false;
      if (!this.field(group[group.oneofKind], field, allowExcessProperties, depth))
        return false;
    }
    for (const field of this.fields) {
      if (field.oneof !== void 0)
        continue;
      if (!this.field(message[field.localName], field, allowExcessProperties, depth))
        return false;
    }
    return true;
  }
  field(arg, field, allowExcessProperties, depth) {
    let repeated = field.repeat;
    switch (field.kind) {
      case "scalar":
        if (arg === void 0)
          return field.opt;
        if (repeated)
          return this.scalars(arg, field.T, depth, field.L);
        return this.scalar(arg, field.T, field.L);
      case "enum":
        if (arg === void 0)
          return field.opt;
        if (repeated)
          return this.scalars(arg, ScalarType.INT32, depth);
        return this.scalar(arg, ScalarType.INT32);
      case "message":
        if (arg === void 0)
          return true;
        if (repeated)
          return this.messages(arg, field.T(), allowExcessProperties, depth);
        return this.message(arg, field.T(), allowExcessProperties, depth);
      case "map":
        if (typeof arg != "object" || arg === null)
          return false;
        if (depth < 2)
          return true;
        if (!this.mapKeys(arg, field.K, depth))
          return false;
        switch (field.V.kind) {
          case "scalar":
            return this.scalars(Object.values(arg), field.V.T, depth, field.V.L);
          case "enum":
            return this.scalars(Object.values(arg), ScalarType.INT32, depth);
          case "message":
            return this.messages(Object.values(arg), field.V.T(), allowExcessProperties, depth);
        }
        break;
    }
    return true;
  }
  message(arg, type, allowExcessProperties, depth) {
    if (allowExcessProperties) {
      return type.isAssignable(arg, depth);
    }
    return type.is(arg, depth);
  }
  messages(arg, type, allowExcessProperties, depth) {
    if (!Array.isArray(arg))
      return false;
    if (depth < 2)
      return true;
    if (allowExcessProperties) {
      for (let i = 0; i < arg.length && i < depth; i++)
        if (!type.isAssignable(arg[i], depth - 1))
          return false;
    } else {
      for (let i = 0; i < arg.length && i < depth; i++)
        if (!type.is(arg[i], depth - 1))
          return false;
    }
    return true;
  }
  scalar(arg, type, longType) {
    let argType = typeof arg;
    switch (type) {
      case ScalarType.UINT64:
      case ScalarType.FIXED64:
      case ScalarType.INT64:
      case ScalarType.SFIXED64:
      case ScalarType.SINT64:
        switch (longType) {
          case LongType.BIGINT:
            return argType == "bigint";
          case LongType.NUMBER:
            return argType == "number" && !isNaN(arg);
          default:
            return argType == "string";
        }
      case ScalarType.BOOL:
        return argType == "boolean";
      case ScalarType.STRING:
        return argType == "string";
      case ScalarType.BYTES:
        return arg instanceof Uint8Array;
      case ScalarType.DOUBLE:
      case ScalarType.FLOAT:
        return argType == "number" && !isNaN(arg);
      default:
        return argType == "number" && Number.isInteger(arg);
    }
  }
  scalars(arg, type, depth, longType) {
    if (!Array.isArray(arg))
      return false;
    if (depth < 2)
      return true;
    if (Array.isArray(arg)) {
      for (let i = 0; i < arg.length && i < depth; i++)
        if (!this.scalar(arg[i], type, longType))
          return false;
    }
    return true;
  }
  mapKeys(map, type, depth) {
    let keys = Object.keys(map);
    switch (type) {
      case ScalarType.INT32:
      case ScalarType.FIXED32:
      case ScalarType.SFIXED32:
      case ScalarType.SINT32:
      case ScalarType.UINT32:
        return this.scalars(keys.slice(0, depth).map((k) => parseInt(k)), type, depth);
      case ScalarType.BOOL:
        return this.scalars(keys.slice(0, depth).map((k) => k == "true" ? true : k == "false" ? false : k), type, depth);
      default:
        return this.scalars(keys, type, depth, LongType.STRING);
    }
  }
};

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-json-reader.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-long-convert.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function reflectionLongConvert(long, type) {
  switch (type) {
    case LongType.BIGINT:
      return long.toBigInt();
    case LongType.NUMBER:
      return long.toNumber();
    default:
      return long.toString();
  }
}

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-json-reader.js
var ReflectionJsonReader = class {
  constructor(info) {
    this.info = info;
  }
  prepare() {
    var _a;
    if (this.fMap === void 0) {
      this.fMap = {};
      const fieldsInput = (_a = this.info.fields) !== null && _a !== void 0 ? _a : [];
      for (const field of fieldsInput) {
        this.fMap[field.name] = field;
        this.fMap[field.jsonName] = field;
        this.fMap[field.localName] = field;
      }
    }
  }
  // Cannot parse JSON <type of jsonValue> for <type name>#<fieldName>.
  assert(condition, fieldName, jsonValue) {
    if (!condition) {
      let what = typeofJsonValue(jsonValue);
      if (what == "number" || what == "boolean")
        what = jsonValue.toString();
      throw new Error(`Cannot parse JSON ${what} for ${this.info.typeName}#${fieldName}`);
    }
  }
  /**
   * Reads a message from canonical JSON format into the target message.
   *
   * Repeated fields are appended. Map entries are added, overwriting
   * existing keys.
   *
   * If a message field is already present, it will be merged with the
   * new data.
   */
  read(input, message, options) {
    this.prepare();
    const oneofsHandled = [];
    for (const [jsonKey, jsonValue] of Object.entries(input)) {
      const field = this.fMap[jsonKey];
      if (!field) {
        if (!options.ignoreUnknownFields)
          throw new Error(`Found unknown field while reading ${this.info.typeName} from JSON format. JSON key: ${jsonKey}`);
        continue;
      }
      const localName = field.localName;
      let target;
      if (field.oneof) {
        if (jsonValue === null && (field.kind !== "enum" || field.T()[0] !== "google.protobuf.NullValue")) {
          continue;
        }
        if (oneofsHandled.includes(field.oneof))
          throw new Error(`Multiple members of the oneof group "${field.oneof}" of ${this.info.typeName} are present in JSON.`);
        oneofsHandled.push(field.oneof);
        target = message[field.oneof] = {
          oneofKind: localName
        };
      } else {
        target = message;
      }
      if (field.kind == "map") {
        if (jsonValue === null) {
          continue;
        }
        this.assert(isJsonObject(jsonValue), field.name, jsonValue);
        const fieldObj = target[localName];
        for (const [jsonObjKey, jsonObjValue] of Object.entries(jsonValue)) {
          this.assert(jsonObjValue !== null, field.name + " map value", null);
          let val;
          switch (field.V.kind) {
            case "message":
              val = field.V.T().internalJsonRead(jsonObjValue, options);
              break;
            case "enum":
              val = this.enum(field.V.T(), jsonObjValue, field.name, options.ignoreUnknownFields);
              if (val === false)
                continue;
              break;
            case "scalar":
              val = this.scalar(jsonObjValue, field.V.T, field.V.L, field.name);
              break;
          }
          this.assert(val !== void 0, field.name + " map value", jsonObjValue);
          let key = jsonObjKey;
          if (field.K == ScalarType.BOOL)
            key = key == "true" ? true : key == "false" ? false : key;
          key = this.scalar(key, field.K, LongType.STRING, field.name).toString();
          fieldObj[key] = val;
        }
      } else if (field.repeat) {
        if (jsonValue === null)
          continue;
        this.assert(Array.isArray(jsonValue), field.name, jsonValue);
        const fieldArr = target[localName];
        for (const jsonItem of jsonValue) {
          this.assert(jsonItem !== null, field.name, null);
          let val;
          switch (field.kind) {
            case "message":
              val = field.T().internalJsonRead(jsonItem, options);
              break;
            case "enum":
              val = this.enum(field.T(), jsonItem, field.name, options.ignoreUnknownFields);
              if (val === false)
                continue;
              break;
            case "scalar":
              val = this.scalar(jsonItem, field.T, field.L, field.name);
              break;
          }
          this.assert(val !== void 0, field.name, jsonValue);
          fieldArr.push(val);
        }
      } else {
        switch (field.kind) {
          case "message":
            if (jsonValue === null && field.T().typeName != "google.protobuf.Value") {
              this.assert(field.oneof === void 0, field.name + " (oneof member)", null);
              continue;
            }
            target[localName] = field.T().internalJsonRead(jsonValue, options, target[localName]);
            break;
          case "enum":
            if (jsonValue === null)
              continue;
            let val = this.enum(field.T(), jsonValue, field.name, options.ignoreUnknownFields);
            if (val === false)
              continue;
            target[localName] = val;
            break;
          case "scalar":
            if (jsonValue === null)
              continue;
            target[localName] = this.scalar(jsonValue, field.T, field.L, field.name);
            break;
        }
      }
    }
  }
  /**
   * Returns `false` for unrecognized string representations.
   *
   * google.protobuf.NullValue accepts only JSON `null` (or the old `"NULL_VALUE"`).
   */
  enum(type, json, fieldName, ignoreUnknownFields) {
    if (type[0] == "google.protobuf.NullValue")
      assert(json === null || json === "NULL_VALUE", `Unable to parse field ${this.info.typeName}#${fieldName}, enum ${type[0]} only accepts null.`);
    if (json === null)
      return 0;
    switch (typeof json) {
      case "number":
        assert(Number.isInteger(json), `Unable to parse field ${this.info.typeName}#${fieldName}, enum can only be integral number, got ${json}.`);
        return json;
      case "string":
        let localEnumName = json;
        if (type[2] && json.substring(0, type[2].length) === type[2])
          localEnumName = json.substring(type[2].length);
        let enumNumber = type[1][localEnumName];
        if (typeof enumNumber === "undefined" && ignoreUnknownFields) {
          return false;
        }
        assert(typeof enumNumber == "number", `Unable to parse field ${this.info.typeName}#${fieldName}, enum ${type[0]} has no value for "${json}".`);
        return enumNumber;
    }
    assert(false, `Unable to parse field ${this.info.typeName}#${fieldName}, cannot parse enum value from ${typeof json}".`);
  }
  scalar(json, type, longType, fieldName) {
    let e;
    try {
      switch (type) {
        // float, double: JSON value will be a number or one of the special string values "NaN", "Infinity", and "-Infinity".
        // Either numbers or strings are accepted. Exponent notation is also accepted.
        case ScalarType.DOUBLE:
        case ScalarType.FLOAT:
          if (json === null)
            return 0;
          if (json === "NaN")
            return Number.NaN;
          if (json === "Infinity")
            return Number.POSITIVE_INFINITY;
          if (json === "-Infinity")
            return Number.NEGATIVE_INFINITY;
          if (json === "") {
            e = "empty string";
            break;
          }
          if (typeof json == "string" && json.trim().length !== json.length) {
            e = "extra whitespace";
            break;
          }
          if (typeof json != "string" && typeof json != "number") {
            break;
          }
          let float = Number(json);
          if (Number.isNaN(float)) {
            e = "not a number";
            break;
          }
          if (!Number.isFinite(float)) {
            e = "too large or small";
            break;
          }
          if (type == ScalarType.FLOAT)
            assertFloat32(float);
          return float;
        // int32, fixed32, uint32: JSON value will be a decimal number. Either numbers or strings are accepted.
        case ScalarType.INT32:
        case ScalarType.FIXED32:
        case ScalarType.SFIXED32:
        case ScalarType.SINT32:
        case ScalarType.UINT32:
          if (json === null)
            return 0;
          let int32;
          if (typeof json == "number")
            int32 = json;
          else if (json === "")
            e = "empty string";
          else if (typeof json == "string") {
            if (json.trim().length !== json.length)
              e = "extra whitespace";
            else
              int32 = Number(json);
          }
          if (int32 === void 0)
            break;
          if (type == ScalarType.UINT32)
            assertUInt32(int32);
          else
            assertInt32(int32);
          return int32;
        // int64, fixed64, uint64: JSON value will be a decimal string. Either numbers or strings are accepted.
        case ScalarType.INT64:
        case ScalarType.SFIXED64:
        case ScalarType.SINT64:
          if (json === null)
            return reflectionLongConvert(PbLong.ZERO, longType);
          if (typeof json != "number" && typeof json != "string")
            break;
          return reflectionLongConvert(PbLong.from(json), longType);
        case ScalarType.FIXED64:
        case ScalarType.UINT64:
          if (json === null)
            return reflectionLongConvert(PbULong.ZERO, longType);
          if (typeof json != "number" && typeof json != "string")
            break;
          return reflectionLongConvert(PbULong.from(json), longType);
        // bool:
        case ScalarType.BOOL:
          if (json === null)
            return false;
          if (typeof json !== "boolean")
            break;
          return json;
        // string:
        case ScalarType.STRING:
          if (json === null)
            return "";
          if (typeof json !== "string") {
            e = "extra whitespace";
            break;
          }
          try {
            encodeURIComponent(json);
          } catch (e2) {
            e2 = "invalid UTF8";
            break;
          }
          return json;
        // bytes: JSON value will be the data encoded as a string using standard base64 encoding with paddings.
        // Either standard or URL-safe base64 encoding with/without paddings are accepted.
        case ScalarType.BYTES:
          if (json === null || json === "")
            return new Uint8Array(0);
          if (typeof json !== "string")
            break;
          return base64decode(json);
      }
    } catch (error) {
      e = error.message;
    }
    this.assert(false, fieldName + (e ? " - " + e : ""), json);
  }
};

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-json-writer.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var ReflectionJsonWriter = class {
  constructor(info) {
    var _a;
    this.fields = (_a = info.fields) !== null && _a !== void 0 ? _a : [];
  }
  /**
   * Converts the message to a JSON object, based on the field descriptors.
   */
  write(message, options) {
    const json = {}, source = message;
    for (const field of this.fields) {
      if (!field.oneof) {
        let jsonValue2 = this.field(field, source[field.localName], options);
        if (jsonValue2 !== void 0)
          json[options.useProtoFieldName ? field.name : field.jsonName] = jsonValue2;
        continue;
      }
      const group = source[field.oneof];
      if (group.oneofKind !== field.localName)
        continue;
      const opt = field.kind == "scalar" || field.kind == "enum" ? Object.assign(Object.assign({}, options), { emitDefaultValues: true }) : options;
      let jsonValue = this.field(field, group[field.localName], opt);
      assert(jsonValue !== void 0);
      json[options.useProtoFieldName ? field.name : field.jsonName] = jsonValue;
    }
    return json;
  }
  field(field, value, options) {
    let jsonValue = void 0;
    if (field.kind == "map") {
      assert(typeof value == "object" && value !== null);
      const jsonObj = {};
      switch (field.V.kind) {
        case "scalar":
          for (const [entryKey, entryValue] of Object.entries(value)) {
            const val = this.scalar(field.V.T, entryValue, field.name, false, true);
            assert(val !== void 0);
            jsonObj[entryKey.toString()] = val;
          }
          break;
        case "message":
          const messageType = field.V.T();
          for (const [entryKey, entryValue] of Object.entries(value)) {
            const val = this.message(messageType, entryValue, field.name, options);
            assert(val !== void 0);
            jsonObj[entryKey.toString()] = val;
          }
          break;
        case "enum":
          const enumInfo = field.V.T();
          for (const [entryKey, entryValue] of Object.entries(value)) {
            assert(entryValue === void 0 || typeof entryValue == "number");
            const val = this.enum(enumInfo, entryValue, field.name, false, true, options.enumAsInteger);
            assert(val !== void 0);
            jsonObj[entryKey.toString()] = val;
          }
          break;
      }
      if (options.emitDefaultValues || Object.keys(jsonObj).length > 0)
        jsonValue = jsonObj;
    } else if (field.repeat) {
      assert(Array.isArray(value));
      const jsonArr = [];
      switch (field.kind) {
        case "scalar":
          for (let i = 0; i < value.length; i++) {
            const val = this.scalar(field.T, value[i], field.name, field.opt, true);
            assert(val !== void 0);
            jsonArr.push(val);
          }
          break;
        case "enum":
          const enumInfo = field.T();
          for (let i = 0; i < value.length; i++) {
            assert(value[i] === void 0 || typeof value[i] == "number");
            const val = this.enum(enumInfo, value[i], field.name, field.opt, true, options.enumAsInteger);
            assert(val !== void 0);
            jsonArr.push(val);
          }
          break;
        case "message":
          const messageType = field.T();
          for (let i = 0; i < value.length; i++) {
            const val = this.message(messageType, value[i], field.name, options);
            assert(val !== void 0);
            jsonArr.push(val);
          }
          break;
      }
      if (options.emitDefaultValues || jsonArr.length > 0 || options.emitDefaultValues)
        jsonValue = jsonArr;
    } else {
      switch (field.kind) {
        case "scalar":
          jsonValue = this.scalar(field.T, value, field.name, field.opt, options.emitDefaultValues);
          break;
        case "enum":
          jsonValue = this.enum(field.T(), value, field.name, field.opt, options.emitDefaultValues, options.enumAsInteger);
          break;
        case "message":
          jsonValue = this.message(field.T(), value, field.name, options);
          break;
      }
    }
    return jsonValue;
  }
  /**
   * Returns `null` as the default for google.protobuf.NullValue.
   */
  enum(type, value, fieldName, optional, emitDefaultValues, enumAsInteger) {
    if (type[0] == "google.protobuf.NullValue")
      return !emitDefaultValues && !optional ? void 0 : null;
    if (value === void 0) {
      assert(optional);
      return void 0;
    }
    if (value === 0 && !emitDefaultValues && !optional)
      return void 0;
    assert(typeof value == "number");
    assert(Number.isInteger(value));
    if (enumAsInteger || !type[1].hasOwnProperty(value))
      return value;
    if (type[2])
      return type[2] + type[1][value];
    return type[1][value];
  }
  message(type, value, fieldName, options) {
    if (value === void 0)
      return options.emitDefaultValues ? null : void 0;
    return type.internalJsonWrite(value, options);
  }
  scalar(type, value, fieldName, optional, emitDefaultValues) {
    if (value === void 0) {
      assert(optional);
      return void 0;
    }
    const ed = emitDefaultValues || optional;
    switch (type) {
      // int32, fixed32, uint32: JSON value will be a decimal number. Either numbers or strings are accepted.
      case ScalarType.INT32:
      case ScalarType.SFIXED32:
      case ScalarType.SINT32:
        if (value === 0)
          return ed ? 0 : void 0;
        assertInt32(value);
        return value;
      case ScalarType.FIXED32:
      case ScalarType.UINT32:
        if (value === 0)
          return ed ? 0 : void 0;
        assertUInt32(value);
        return value;
      // float, double: JSON value will be a number or one of the special string values "NaN", "Infinity", and "-Infinity".
      // Either numbers or strings are accepted. Exponent notation is also accepted.
      case ScalarType.FLOAT:
        assertFloat32(value);
      case ScalarType.DOUBLE:
        if (value === 0)
          return ed ? 0 : void 0;
        assert(typeof value == "number");
        if (Number.isNaN(value))
          return "NaN";
        if (value === Number.POSITIVE_INFINITY)
          return "Infinity";
        if (value === Number.NEGATIVE_INFINITY)
          return "-Infinity";
        return value;
      // string:
      case ScalarType.STRING:
        if (value === "")
          return ed ? "" : void 0;
        assert(typeof value == "string");
        return value;
      // bool:
      case ScalarType.BOOL:
        if (value === false)
          return ed ? false : void 0;
        assert(typeof value == "boolean");
        return value;
      // JSON value will be a decimal string. Either numbers or strings are accepted.
      case ScalarType.UINT64:
      case ScalarType.FIXED64:
        assert(typeof value == "number" || typeof value == "string" || typeof value == "bigint");
        let ulong = PbULong.from(value);
        if (ulong.isZero() && !ed)
          return void 0;
        return ulong.toString();
      // JSON value will be a decimal string. Either numbers or strings are accepted.
      case ScalarType.INT64:
      case ScalarType.SFIXED64:
      case ScalarType.SINT64:
        assert(typeof value == "number" || typeof value == "string" || typeof value == "bigint");
        let long = PbLong.from(value);
        if (long.isZero() && !ed)
          return void 0;
        return long.toString();
      // bytes: JSON value will be the data encoded as a string using standard base64 encoding with paddings.
      // Either standard or URL-safe base64 encoding with/without paddings are accepted.
      case ScalarType.BYTES:
        assert(value instanceof Uint8Array);
        if (!value.byteLength)
          return ed ? "" : void 0;
        return base64encode(value);
    }
  }
};

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-binary-reader.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-scalar-default.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function reflectionScalarDefault(type, longType = LongType.STRING) {
  switch (type) {
    case ScalarType.BOOL:
      return false;
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
      return reflectionLongConvert(PbULong.ZERO, longType);
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      return reflectionLongConvert(PbLong.ZERO, longType);
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      return 0;
    case ScalarType.BYTES:
      return new Uint8Array(0);
    case ScalarType.STRING:
      return "";
    default:
      return 0;
  }
}

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-binary-reader.js
var ReflectionBinaryReader = class {
  constructor(info) {
    this.info = info;
  }
  prepare() {
    var _a;
    if (!this.fieldNoToField) {
      const fieldsInput = (_a = this.info.fields) !== null && _a !== void 0 ? _a : [];
      this.fieldNoToField = new Map(fieldsInput.map((field) => [field.no, field]));
    }
  }
  /**
   * Reads a message from binary format into the target message.
   *
   * Repeated fields are appended. Map entries are added, overwriting
   * existing keys.
   *
   * If a message field is already present, it will be merged with the
   * new data.
   */
  read(reader, message, options, length) {
    this.prepare();
    const end = length === void 0 ? reader.len : reader.pos + length;
    while (reader.pos < end) {
      const [fieldNo, wireType] = reader.tag(), field = this.fieldNoToField.get(fieldNo);
      if (!field) {
        let u = options.readUnknownField;
        if (u == "throw")
          throw new Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.info.typeName}`);
        let d = reader.skip(wireType);
        if (u !== false)
          (u === true ? UnknownFieldHandler.onRead : u)(this.info.typeName, message, fieldNo, wireType, d);
        continue;
      }
      let target = message, repeated = field.repeat, localName = field.localName;
      if (field.oneof) {
        target = target[field.oneof];
        if (target.oneofKind !== localName)
          target = message[field.oneof] = {
            oneofKind: localName
          };
      }
      switch (field.kind) {
        case "scalar":
        case "enum":
          let T = field.kind == "enum" ? ScalarType.INT32 : field.T;
          let L = field.kind == "scalar" ? field.L : void 0;
          if (repeated) {
            let arr = target[localName];
            if (wireType == WireType.LengthDelimited && T != ScalarType.STRING && T != ScalarType.BYTES) {
              let e = reader.uint32() + reader.pos;
              while (reader.pos < e)
                arr.push(this.scalar(reader, T, L));
            } else
              arr.push(this.scalar(reader, T, L));
          } else
            target[localName] = this.scalar(reader, T, L);
          break;
        case "message":
          if (repeated) {
            let arr = target[localName];
            let msg = field.T().internalBinaryRead(reader, reader.uint32(), options);
            arr.push(msg);
          } else
            target[localName] = field.T().internalBinaryRead(reader, reader.uint32(), options, target[localName]);
          break;
        case "map":
          let [mapKey, mapVal] = this.mapEntry(field, reader, options);
          target[localName][mapKey] = mapVal;
          break;
      }
    }
  }
  /**
   * Read a map field, expecting key field = 1, value field = 2
   */
  mapEntry(field, reader, options) {
    let length = reader.uint32();
    let end = reader.pos + length;
    let key = void 0;
    let val = void 0;
    while (reader.pos < end) {
      let [fieldNo, wireType] = reader.tag();
      switch (fieldNo) {
        case 1:
          if (field.K == ScalarType.BOOL)
            key = reader.bool().toString();
          else
            key = this.scalar(reader, field.K, LongType.STRING);
          break;
        case 2:
          switch (field.V.kind) {
            case "scalar":
              val = this.scalar(reader, field.V.T, field.V.L);
              break;
            case "enum":
              val = reader.int32();
              break;
            case "message":
              val = field.V.T().internalBinaryRead(reader, reader.uint32(), options);
              break;
          }
          break;
        default:
          throw new Error(`Unknown field ${fieldNo} (wire type ${wireType}) in map entry for ${this.info.typeName}#${field.name}`);
      }
    }
    if (key === void 0) {
      let keyRaw = reflectionScalarDefault(field.K);
      key = field.K == ScalarType.BOOL ? keyRaw.toString() : keyRaw;
    }
    if (val === void 0)
      switch (field.V.kind) {
        case "scalar":
          val = reflectionScalarDefault(field.V.T, field.V.L);
          break;
        case "enum":
          val = 0;
          break;
        case "message":
          val = field.V.T().create();
          break;
      }
    return [key, val];
  }
  scalar(reader, type, longType) {
    switch (type) {
      case ScalarType.INT32:
        return reader.int32();
      case ScalarType.STRING:
        return reader.string();
      case ScalarType.BOOL:
        return reader.bool();
      case ScalarType.DOUBLE:
        return reader.double();
      case ScalarType.FLOAT:
        return reader.float();
      case ScalarType.INT64:
        return reflectionLongConvert(reader.int64(), longType);
      case ScalarType.UINT64:
        return reflectionLongConvert(reader.uint64(), longType);
      case ScalarType.FIXED64:
        return reflectionLongConvert(reader.fixed64(), longType);
      case ScalarType.FIXED32:
        return reader.fixed32();
      case ScalarType.BYTES:
        return reader.bytes();
      case ScalarType.UINT32:
        return reader.uint32();
      case ScalarType.SFIXED32:
        return reader.sfixed32();
      case ScalarType.SFIXED64:
        return reflectionLongConvert(reader.sfixed64(), longType);
      case ScalarType.SINT32:
        return reader.sint32();
      case ScalarType.SINT64:
        return reflectionLongConvert(reader.sint64(), longType);
    }
  }
};

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-binary-writer.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var ReflectionBinaryWriter = class {
  constructor(info) {
    this.info = info;
  }
  prepare() {
    if (!this.fields) {
      const fieldsInput = this.info.fields ? this.info.fields.concat() : [];
      this.fields = fieldsInput.sort((a, b) => a.no - b.no);
    }
  }
  /**
   * Writes the message to binary format.
   */
  write(message, writer, options) {
    this.prepare();
    for (const field of this.fields) {
      let value, emitDefault, repeated = field.repeat, localName = field.localName;
      if (field.oneof) {
        const group = message[field.oneof];
        if (group.oneofKind !== localName)
          continue;
        value = group[localName];
        emitDefault = true;
      } else {
        value = message[localName];
        emitDefault = false;
      }
      switch (field.kind) {
        case "scalar":
        case "enum":
          let T = field.kind == "enum" ? ScalarType.INT32 : field.T;
          if (repeated) {
            assert(Array.isArray(value));
            if (repeated == RepeatType.PACKED)
              this.packed(writer, T, field.no, value);
            else
              for (const item of value)
                this.scalar(writer, T, field.no, item, true);
          } else if (value === void 0)
            assert(field.opt);
          else
            this.scalar(writer, T, field.no, value, emitDefault || field.opt);
          break;
        case "message":
          if (repeated) {
            assert(Array.isArray(value));
            for (const item of value)
              this.message(writer, options, field.T(), field.no, item);
          } else {
            this.message(writer, options, field.T(), field.no, value);
          }
          break;
        case "map":
          assert(typeof value == "object" && value !== null);
          for (const [key, val] of Object.entries(value))
            this.mapEntry(writer, options, field, key, val);
          break;
      }
    }
    let u = options.writeUnknownFields;
    if (u !== false)
      (u === true ? UnknownFieldHandler.onWrite : u)(this.info.typeName, message, writer);
  }
  mapEntry(writer, options, field, key, value) {
    writer.tag(field.no, WireType.LengthDelimited);
    writer.fork();
    let keyValue = key;
    switch (field.K) {
      case ScalarType.INT32:
      case ScalarType.FIXED32:
      case ScalarType.UINT32:
      case ScalarType.SFIXED32:
      case ScalarType.SINT32:
        keyValue = Number.parseInt(key);
        break;
      case ScalarType.BOOL:
        assert(key == "true" || key == "false");
        keyValue = key == "true";
        break;
    }
    this.scalar(writer, field.K, 1, keyValue, true);
    switch (field.V.kind) {
      case "scalar":
        this.scalar(writer, field.V.T, 2, value, true);
        break;
      case "enum":
        this.scalar(writer, ScalarType.INT32, 2, value, true);
        break;
      case "message":
        this.message(writer, options, field.V.T(), 2, value);
        break;
    }
    writer.join();
  }
  message(writer, options, handler, fieldNo, value) {
    if (value === void 0)
      return;
    handler.internalBinaryWrite(value, writer.tag(fieldNo, WireType.LengthDelimited).fork(), options);
    writer.join();
  }
  /**
   * Write a single scalar value.
   */
  scalar(writer, type, fieldNo, value, emitDefault) {
    let [wireType, method, isDefault] = this.scalarInfo(type, value);
    if (!isDefault || emitDefault) {
      writer.tag(fieldNo, wireType);
      writer[method](value);
    }
  }
  /**
   * Write an array of scalar values in packed format.
   */
  packed(writer, type, fieldNo, value) {
    if (!value.length)
      return;
    assert(type !== ScalarType.BYTES && type !== ScalarType.STRING);
    writer.tag(fieldNo, WireType.LengthDelimited);
    writer.fork();
    let [, method] = this.scalarInfo(type);
    for (let i = 0; i < value.length; i++)
      writer[method](value[i]);
    writer.join();
  }
  /**
   * Get information for writing a scalar value.
   *
   * Returns tuple:
   * [0]: appropriate WireType
   * [1]: name of the appropriate method of IBinaryWriter
   * [2]: whether the given value is a default value
   *
   * If argument `value` is omitted, [2] is always false.
   */
  scalarInfo(type, value) {
    let t2 = WireType.Varint;
    let m;
    let i = value === void 0;
    let d = value === 0;
    switch (type) {
      case ScalarType.INT32:
        m = "int32";
        break;
      case ScalarType.STRING:
        d = i || !value.length;
        t2 = WireType.LengthDelimited;
        m = "string";
        break;
      case ScalarType.BOOL:
        d = value === false;
        m = "bool";
        break;
      case ScalarType.UINT32:
        m = "uint32";
        break;
      case ScalarType.DOUBLE:
        t2 = WireType.Bit64;
        m = "double";
        break;
      case ScalarType.FLOAT:
        t2 = WireType.Bit32;
        m = "float";
        break;
      case ScalarType.INT64:
        d = i || PbLong.from(value).isZero();
        m = "int64";
        break;
      case ScalarType.UINT64:
        d = i || PbULong.from(value).isZero();
        m = "uint64";
        break;
      case ScalarType.FIXED64:
        d = i || PbULong.from(value).isZero();
        t2 = WireType.Bit64;
        m = "fixed64";
        break;
      case ScalarType.BYTES:
        d = i || !value.byteLength;
        t2 = WireType.LengthDelimited;
        m = "bytes";
        break;
      case ScalarType.FIXED32:
        t2 = WireType.Bit32;
        m = "fixed32";
        break;
      case ScalarType.SFIXED32:
        t2 = WireType.Bit32;
        m = "sfixed32";
        break;
      case ScalarType.SFIXED64:
        d = i || PbLong.from(value).isZero();
        t2 = WireType.Bit64;
        m = "sfixed64";
        break;
      case ScalarType.SINT32:
        m = "sint32";
        break;
      case ScalarType.SINT64:
        d = i || PbLong.from(value).isZero();
        m = "sint64";
        break;
    }
    return [t2, m, i || d];
  }
};

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-create.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function reflectionCreate(type) {
  const msg = type.messagePrototype ? Object.create(type.messagePrototype) : Object.defineProperty({}, MESSAGE_TYPE, { value: type });
  for (let field of type.fields) {
    let name = field.localName;
    if (field.opt)
      continue;
    if (field.oneof)
      msg[field.oneof] = { oneofKind: void 0 };
    else if (field.repeat)
      msg[name] = [];
    else
      switch (field.kind) {
        case "scalar":
          msg[name] = reflectionScalarDefault(field.T, field.L);
          break;
        case "enum":
          msg[name] = 0;
          break;
        case "map":
          msg[name] = {};
          break;
      }
  }
  return msg;
}

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-merge-partial.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function reflectionMergePartial(info, target, source) {
  let fieldValue, input = source, output;
  for (let field of info.fields) {
    let name = field.localName;
    if (field.oneof) {
      const group = input[field.oneof];
      if ((group === null || group === void 0 ? void 0 : group.oneofKind) == void 0) {
        continue;
      }
      fieldValue = group[name];
      output = target[field.oneof];
      output.oneofKind = group.oneofKind;
      if (fieldValue == void 0) {
        delete output[name];
        continue;
      }
    } else {
      fieldValue = input[name];
      output = target;
      if (fieldValue == void 0) {
        continue;
      }
    }
    if (field.repeat)
      output[name].length = fieldValue.length;
    switch (field.kind) {
      case "scalar":
      case "enum":
        if (field.repeat)
          for (let i = 0; i < fieldValue.length; i++)
            output[name][i] = fieldValue[i];
        else
          output[name] = fieldValue;
        break;
      case "message":
        let T = field.T();
        if (field.repeat)
          for (let i = 0; i < fieldValue.length; i++)
            output[name][i] = T.create(fieldValue[i]);
        else if (output[name] === void 0)
          output[name] = T.create(fieldValue);
        else
          T.mergePartial(output[name], fieldValue);
        break;
      case "map":
        switch (field.V.kind) {
          case "scalar":
          case "enum":
            Object.assign(output[name], fieldValue);
            break;
          case "message":
            let T2 = field.V.T();
            for (let k of Object.keys(fieldValue))
              output[name][k] = T2.create(fieldValue[k]);
            break;
        }
        break;
    }
  }
}

// node_modules/@protobuf-ts/runtime/build/es2015/reflection-equals.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function reflectionEquals(info, a, b) {
  if (a === b)
    return true;
  if (!a || !b)
    return false;
  for (let field of info.fields) {
    let localName = field.localName;
    let val_a = field.oneof ? a[field.oneof][localName] : a[localName];
    let val_b = field.oneof ? b[field.oneof][localName] : b[localName];
    switch (field.kind) {
      case "enum":
      case "scalar":
        let t2 = field.kind == "enum" ? ScalarType.INT32 : field.T;
        if (!(field.repeat ? repeatedPrimitiveEq(t2, val_a, val_b) : primitiveEq(t2, val_a, val_b)))
          return false;
        break;
      case "map":
        if (!(field.V.kind == "message" ? repeatedMsgEq(field.V.T(), objectValues(val_a), objectValues(val_b)) : repeatedPrimitiveEq(field.V.kind == "enum" ? ScalarType.INT32 : field.V.T, objectValues(val_a), objectValues(val_b))))
          return false;
        break;
      case "message":
        let T = field.T();
        if (!(field.repeat ? repeatedMsgEq(T, val_a, val_b) : T.equals(val_a, val_b)))
          return false;
        break;
    }
  }
  return true;
}
var objectValues = Object.values;
function primitiveEq(type, a, b) {
  if (a === b)
    return true;
  if (type !== ScalarType.BYTES)
    return false;
  let ba = a;
  let bb = b;
  if (ba.length !== bb.length)
    return false;
  for (let i = 0; i < ba.length; i++)
    if (ba[i] != bb[i])
      return false;
  return true;
}
function repeatedPrimitiveEq(type, a, b) {
  if (a.length !== b.length)
    return false;
  for (let i = 0; i < a.length; i++)
    if (!primitiveEq(type, a[i], b[i]))
      return false;
  return true;
}
function repeatedMsgEq(type, a, b) {
  if (a.length !== b.length)
    return false;
  for (let i = 0; i < a.length; i++)
    if (!type.equals(a[i], b[i]))
      return false;
  return true;
}

// node_modules/@protobuf-ts/runtime/build/es2015/message-type.js
var baseDescriptors = Object.getOwnPropertyDescriptors(Object.getPrototypeOf({}));
var messageTypeDescriptor = baseDescriptors[MESSAGE_TYPE] = {};
var MessageType = class {
  constructor(name, fields, options) {
    this.defaultCheckDepth = 16;
    this.typeName = name;
    this.fields = fields.map(normalizeFieldInfo);
    this.options = options !== null && options !== void 0 ? options : {};
    messageTypeDescriptor.value = this;
    this.messagePrototype = Object.create(null, baseDescriptors);
    this.refTypeCheck = new ReflectionTypeCheck(this);
    this.refJsonReader = new ReflectionJsonReader(this);
    this.refJsonWriter = new ReflectionJsonWriter(this);
    this.refBinReader = new ReflectionBinaryReader(this);
    this.refBinWriter = new ReflectionBinaryWriter(this);
  }
  create(value) {
    let message = reflectionCreate(this);
    if (value !== void 0) {
      reflectionMergePartial(this, message, value);
    }
    return message;
  }
  /**
   * Clone the message.
   *
   * Unknown fields are discarded.
   */
  clone(message) {
    let copy = this.create();
    reflectionMergePartial(this, copy, message);
    return copy;
  }
  /**
   * Determines whether two message of the same type have the same field values.
   * Checks for deep equality, traversing repeated fields, oneof groups, maps
   * and messages recursively.
   * Will also return true if both messages are `undefined`.
   */
  equals(a, b) {
    return reflectionEquals(this, a, b);
  }
  /**
   * Is the given value assignable to our message type
   * and contains no [excess properties](https://www.typescriptlang.org/docs/handbook/interfaces.html#excess-property-checks)?
   */
  is(arg, depth = this.defaultCheckDepth) {
    return this.refTypeCheck.is(arg, depth, false);
  }
  /**
   * Is the given value assignable to our message type,
   * regardless of [excess properties](https://www.typescriptlang.org/docs/handbook/interfaces.html#excess-property-checks)?
   */
  isAssignable(arg, depth = this.defaultCheckDepth) {
    return this.refTypeCheck.is(arg, depth, true);
  }
  /**
   * Copy partial data into the target message.
   */
  mergePartial(target, source) {
    reflectionMergePartial(this, target, source);
  }
  /**
   * Create a new message from binary format.
   */
  fromBinary(data, options) {
    let opt = binaryReadOptions(options);
    return this.internalBinaryRead(opt.readerFactory(data), data.byteLength, opt);
  }
  /**
   * Read a new message from a JSON value.
   */
  fromJson(json, options) {
    return this.internalJsonRead(json, jsonReadOptions(options));
  }
  /**
   * Read a new message from a JSON string.
   * This is equivalent to `T.fromJson(JSON.parse(json))`.
   */
  fromJsonString(json, options) {
    let value = JSON.parse(json);
    return this.fromJson(value, options);
  }
  /**
   * Write the message to canonical JSON value.
   */
  toJson(message, options) {
    return this.internalJsonWrite(message, jsonWriteOptions(options));
  }
  /**
   * Convert the message to canonical JSON string.
   * This is equivalent to `JSON.stringify(T.toJson(t))`
   */
  toJsonString(message, options) {
    var _a;
    let value = this.toJson(message, options);
    return JSON.stringify(value, null, (_a = options === null || options === void 0 ? void 0 : options.prettySpaces) !== null && _a !== void 0 ? _a : 0);
  }
  /**
   * Write the message to binary format.
   */
  toBinary(message, options) {
    let opt = binaryWriteOptions(options);
    return this.internalBinaryWrite(message, opt.writerFactory(), opt).finish();
  }
  /**
   * This is an internal method. If you just want to read a message from
   * JSON, use `fromJson()` or `fromJsonString()`.
   *
   * Reads JSON value and merges the fields into the target
   * according to protobuf rules. If the target is omitted,
   * a new instance is created first.
   */
  internalJsonRead(json, options, target) {
    if (json !== null && typeof json == "object" && !Array.isArray(json)) {
      let message = target !== null && target !== void 0 ? target : this.create();
      this.refJsonReader.read(json, message, options);
      return message;
    }
    throw new Error(`Unable to parse message ${this.typeName} from JSON ${typeofJsonValue(json)}.`);
  }
  /**
   * This is an internal method. If you just want to write a message
   * to JSON, use `toJson()` or `toJsonString().
   *
   * Writes JSON value and returns it.
   */
  internalJsonWrite(message, options) {
    return this.refJsonWriter.write(message, options);
  }
  /**
   * This is an internal method. If you just want to write a message
   * in binary format, use `toBinary()`.
   *
   * Serializes the message in binary format and appends it to the given
   * writer. Returns passed writer.
   */
  internalBinaryWrite(message, writer, options) {
    this.refBinWriter.write(message, writer, options);
    return writer;
  }
  /**
   * This is an internal method. If you just want to read a message from
   * binary data, use `fromBinary()`.
   *
   * Reads data from binary format and merges the fields into
   * the target according to protobuf rules. If the target is
   * omitted, a new instance is created first.
   */
  internalBinaryRead(reader, length, options, target) {
    let message = target !== null && target !== void 0 ? target : this.create();
    this.refBinReader.read(reader, message, options, length);
    return message;
  }
};

// node_modules/@csfloat/cs2-inspect-serializer/dist/index.mjs
var import_buffer = __toESM(require_buffer(), 1);
var import_buffer2 = __toESM(require_buffer(), 1);
var import_crc_32 = __toESM(require_crc32(), 1);
var import_buffer3 = __toESM(require_buffer(), 1);
var CEconItemPreviewDataBlock$Type = class extends MessageType {
  constructor() {
    super("CEconItemPreviewDataBlock", [
      {
        no: 1,
        name: "accountid",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 2,
        name: "itemid",
        kind: "scalar",
        opt: true,
        T: 4,
        L: 0
        /*LongType.BIGINT*/
      },
      {
        no: 3,
        name: "defindex",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 4,
        name: "paintindex",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 5,
        name: "rarity",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 6,
        name: "quality",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 7,
        name: "paintwear",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 8,
        name: "paintseed",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 9,
        name: "killeaterscoretype",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 10,
        name: "killeatervalue",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 11,
        name: "customname",
        kind: "scalar",
        opt: true,
        T: 9
        /*ScalarType.STRING*/
      },
      { no: 12, name: "stickers", kind: "message", repeat: 2, T: () => CEconItemPreviewDataBlock_Sticker },
      {
        no: 13,
        name: "inventory",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 14,
        name: "origin",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 15,
        name: "questid",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 16,
        name: "dropreason",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 17,
        name: "musicindex",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 18,
        name: "entindex",
        kind: "scalar",
        opt: true,
        T: 5
        /*ScalarType.INT32*/
      },
      {
        no: 19,
        name: "petindex",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      { no: 20, name: "keychains", kind: "message", repeat: 2, T: () => CEconItemPreviewDataBlock_Sticker },
      {
        no: 21,
        name: "style",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      { no: 22, name: "variations", kind: "message", repeat: 2, T: () => CEconItemPreviewDataBlock_Sticker },
      {
        no: 23,
        name: "upgrade_level",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      }
    ]);
  }
};
var CEconItemPreviewDataBlock = new CEconItemPreviewDataBlock$Type();
var CEconItemPreviewDataBlock_Sticker$Type = class extends MessageType {
  constructor() {
    super("CEconItemPreviewDataBlock.Sticker", [
      {
        no: 1,
        name: "slot",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 2,
        name: "sticker_id",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 3,
        name: "wear",
        kind: "scalar",
        opt: true,
        T: 2
        /*ScalarType.FLOAT*/
      },
      {
        no: 4,
        name: "scale",
        kind: "scalar",
        opt: true,
        T: 2
        /*ScalarType.FLOAT*/
      },
      {
        no: 5,
        name: "rotation",
        kind: "scalar",
        opt: true,
        T: 2
        /*ScalarType.FLOAT*/
      },
      {
        no: 6,
        name: "tint_id",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 7,
        name: "offset_x",
        kind: "scalar",
        opt: true,
        T: 2
        /*ScalarType.FLOAT*/
      },
      {
        no: 8,
        name: "offset_y",
        kind: "scalar",
        opt: true,
        T: 2
        /*ScalarType.FLOAT*/
      },
      {
        no: 9,
        name: "offset_z",
        kind: "scalar",
        opt: true,
        T: 2
        /*ScalarType.FLOAT*/
      },
      {
        no: 10,
        name: "pattern",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 11,
        name: "highlight_reel",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      },
      {
        no: 12,
        name: "wrapped_sticker",
        kind: "scalar",
        opt: true,
        T: 13
        /*ScalarType.UINT32*/
      }
    ]);
  }
};
var CEconItemPreviewDataBlock_Sticker = new CEconItemPreviewDataBlock_Sticker$Type();
var bytesToFloat = (uintValue) => {
  const buffer = new ArrayBuffer(4);
  const view = new DataView(buffer);
  view.setUint32(0, uintValue, true);
  return view.getFloat32(0, true);
};
var getChecksum = (payload) => {
  const bufferPayload = import_buffer3.Buffer.concat([Uint8Array.from([0]), payload]);
  const crc = import_crc_32.default.buf(bufferPayload);
  const x_crc = crc & 65535 ^ payload.byteLength * crc;
  return (x_crc & 4294967295) >>> 0;
};
var normalizeDecodedEcon = (econ) => {
  return {
    ...econ,
    paintwear: econ.paintwear === void 0 ? void 0 : bytesToFloat(econ.paintwear)
  };
};
var hasDecodedInspectPayload = (econ) => {
  return econ.itemid !== void 0 || econ.defindex !== void 0 || econ.paintindex !== void 0 || econ.paintseed !== void 0 || econ.stickers.length > 0 || econ.keychains.length > 0 || econ.variations.length > 0;
};
var assertValidHex = (hex) => {
  if (!/^[0-9A-F]+$/i.test(hex) || hex.length % 2 !== 0) {
    throw new Error("Invalid inspect hex payload");
  }
};
var decodePayload = (payload, isValidPayload) => {
  const econ = normalizeDecodedEcon(CEconItemPreviewDataBlock.fromBinary(payload));
  if (!isValidPayload(econ)) {
    throw new Error("Invalid inspect hex payload");
  }
  return econ;
};
var decodeWrappedBuffer = (buffer) => {
  if (buffer.length < 5 || buffer[0] !== 0) {
    throw new Error("Invalid inspect hex payload");
  }
  const payload = buffer.subarray(1, -4);
  const expectedChecksum = buffer.readUInt32BE(buffer.length - 4);
  const actualChecksum = getChecksum(payload);
  if (expectedChecksum !== actualChecksum) {
    throw new Error("Inspect hex checksum mismatch");
  }
  return decodePayload(payload, hasDecodedInspectPayload);
};
var isDecodedMaskedInspectPayload = (econ) => {
  return econ.itemid !== void 0 && econ.defindex !== void 0 && econ.paintindex !== void 0 && econ.inventory !== void 0 && econ.origin !== void 0;
};
var decodeMaskedBuffer = (buffer) => {
  if (buffer.length < 5) {
    throw new Error("Invalid inspect hex payload");
  }
  const unmaskedBuffer = xorMaskBuffer(buffer, buffer[0]);
  if (unmaskedBuffer[0] !== 0) {
    throw new Error("Invalid inspect hex payload");
  }
  return decodePayload(unmaskedBuffer.subarray(1, -4), isDecodedMaskedInspectPayload);
};
var xorMaskBuffer = (buffer, key) => {
  return import_buffer2.Buffer.from(buffer.map((byte) => byte ^ key));
};
var decodeHex = (hex) => {
  const normalizedHex = hex.trim();
  assertValidHex(normalizedHex);
  const buffer = import_buffer2.Buffer.from(normalizedHex, "hex");
  if (buffer[0] === 0) {
    return decodeWrappedBuffer(buffer);
  }
  return decodeMaskedBuffer(buffer);
};

// src/shared/steam-asset-properties.ts
function isRecord3(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function propertyRecords(value, depth = 0) {
  if (depth > 3) return [];
  if (isRecord3(value) && value["asset_properties"] !== void 0 && value["propertyid"] === void 0 && value["def_index"] === void 0) {
    return propertyRecords(value["asset_properties"], depth + 1);
  }
  const values = Array.isArray(value) ? value : isRecord3(value) ? Object.values(value) : [];
  const records = [];
  for (const entry of values) {
    if (!isRecord3(entry)) continue;
    if (entry["asset_properties"] !== void 0 && entry["propertyid"] === void 0 && entry["def_index"] === void 0) {
      records.push(...propertyRecords(entry["asset_properties"], depth + 1));
    } else {
      records.push(entry);
    }
  }
  return records;
}
function finiteNumber(value) {
  if (value === null || value === void 0 || value === "") return void 0;
  const numeric = typeof value === "number" ? value : Number(value);
  return Number.isFinite(numeric) ? numeric : void 0;
}
function nonNegativeInteger(value) {
  const numeric = finiteNumber(value);
  return numeric !== void 0 && Number.isSafeInteger(numeric) && numeric >= 0 ? numeric : void 0;
}
function boundedFloat(value) {
  const numeric = finiteNumber(value);
  return numeric !== void 0 && numeric >= 0 && numeric <= 1 ? numeric : void 0;
}
function parseSteamAssetProperties(value) {
  let floatValue;
  let paintSeed;
  let defIndex;
  let paintIndex;
  const certificates = [];
  for (const property of propertyRecords(value)) {
    const propertyId = nonNegativeInteger(property["propertyid"] ?? property["def_index"]);
    if (propertyId === 1 && paintSeed === void 0) {
      paintSeed = nonNegativeInteger(property["int_value"] ?? property["value"]);
    }
    if (propertyId === 2 && floatValue === void 0) {
      floatValue = boundedFloat(property["float_value"] ?? property["value"]);
    }
    if (propertyId === 6) {
      const certificate = property["string_value"] ?? property["value"];
      if (typeof certificate === "string" && certificate.length <= 16384) {
        certificates.push(certificate);
      }
    }
  }
  for (const certificate of certificates) {
    try {
      const decoded = decodeHex(certificate);
      floatValue ??= boundedFloat(decoded.paintwear);
      paintSeed ??= nonNegativeInteger(decoded.paintseed);
      defIndex ??= nonNegativeInteger(decoded.defindex);
      paintIndex ??= nonNegativeInteger(decoded.paintindex);
    } catch {
    }
  }
  return { floatValue, paintSeed, defIndex, paintIndex };
}

// src/background/steam-read-session-provider.ts
var STEAM_API_ROOT = "https://api.steampowered.com/IEconService";
var STEAM_TOKEN_PAGE = `${STEAM_HOME_URL}/`;
var MAX_INVENTORY_PAGES = 20;
var TOKEN_MEMORY_TTL_MS = 70 * 60 * 1e3;
var MINT_MIN_INTERVAL_MS = 60 * 1e3;
var OFFER_HISTORY_WINDOW_MS = 30 * 24 * 60 * 60 * 1e3;
var STEAM_OFFERS_TRUNCATED_WARNING = "TRADE_OFFERS_TRUNCATED";
function asRecord(value, path) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path });
  }
  return value;
}
function asArray(value) {
  return Array.isArray(value) ? value : [];
}
function optionalString(value, maxLength = 512) {
  if (typeof value !== "string" && typeof value !== "number") return void 0;
  const normalized = String(value).trim();
  if (!normalized || normalized.length > maxLength) return void 0;
  return normalized;
}
function requiredDigits(value, path, maxLength = 32) {
  const normalized = optionalString(value, maxLength);
  if (!normalized || !new RegExp(`^[0-9]{1,${maxLength}}$`).test(normalized)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path });
  }
  return normalized;
}
function optionalInteger(value) {
  const numeric = typeof value === "number" ? value : Number(value);
  return Number.isSafeInteger(numeric) && numeric >= 0 ? numeric : void 0;
}
function optionalPortfolioTimestamp(value) {
  const timestamp = optionalInteger(value);
  return timestamp !== void 0 && timestamp >= 1 && timestamp <= 9999999999 ? timestamp : void 0;
}
function buildAssetPropertiesMap(value) {
  const properties = /* @__PURE__ */ new Map();
  if (Array.isArray(value)) {
    for (const [index, entry] of value.entries()) {
      const property = asRecord(entry, `$.asset_properties[${index}]`);
      const assetId = optionalString(property["assetid"], 32);
      if (assetId && /^[0-9]+$/.test(assetId)) properties.set(assetId, property);
    }
    return properties;
  }
  if (value === void 0 || value === null) return properties;
  const propertyMap = asRecord(value, "$.asset_properties");
  for (const [assetId, entry] of Object.entries(propertyMap)) {
    if (!/^[0-9]{1,32}$/.test(assetId)) continue;
    properties.set(
      assetId,
      Array.isArray(entry) ? { asset_properties: entry } : asRecord(entry, `$.asset_properties.${assetId}`)
    );
  }
  return properties;
}
function marketplaceHintFromOfferMessage(value) {
  const message = optionalString(value, 1024)?.toLowerCase();
  if (!message) return void 0;
  const compactMessage = message.trim().replace(/\s+/g, " ");
  const hints = /* @__PURE__ */ new Set();
  const mentionsExplicitBuff = /\b(?:buff163|buff\.163(?:\.com)?|buff\.market)\b/.test(message);
  const mentionsBareBuff = /\bbuff\b/.test(message);
  const mentionsBareBuffVenue = compactMessage === "buff" || /\b(?:from|via|on)\s+buff\b/.test(message) || /\bbuff\s+(?:order|purchase|delivery)\b/.test(message);
  const mentionsCsfloat = /\b(?:csfloat|csgofloat)(?:\.com)?\b/.test(message);
  if ((mentionsExplicitBuff || mentionsBareBuff) && mentionsCsfloat) return void 0;
  if (mentionsExplicitBuff || mentionsBareBuffVenue) {
    hints.add("buff163");
  }
  if (mentionsCsfloat) hints.add("csfloat");
  return hints.size === 1 ? [...hints][0] : void 0;
}
function compareAscii(left, right) {
  return left < right ? -1 : left > right ? 1 : 0;
}
function compareDigitStringsDescending(left, right) {
  if (left.length !== right.length) return right.length - left.length;
  return -compareAscii(left, right);
}
function newestOfferFirst(left, right) {
  return right.createdAt - left.createdAt || compareDigitStringsDescending(left.offerId, right.offerId) || compareAscii(left.direction, right.direction);
}
function readResponseRoot(value) {
  const root = asRecord(value, "$");
  return asRecord(root["response"], "$.response");
}
function buildDescriptionMap(descriptions) {
  const map = /* @__PURE__ */ new Map();
  for (const entry of descriptions) {
    const description = asRecord(entry, "$.descriptions[]");
    const classId = optionalString(description["classid"], 32);
    const instanceId = optionalString(description["instanceid"], 32) ?? "0";
    if (classId && /^[0-9]+$/.test(classId) && /^[0-9]+$/.test(instanceId)) {
      map.set(`${classId}:${instanceId}`, description);
    }
  }
  return map;
}
function tradableAfterFromOwnerDescriptions(description) {
  let latest;
  for (const entry of asArray(description["owner_descriptions"])) {
    if (typeof entry !== "object" || entry === null || Array.isArray(entry)) continue;
    const value = optionalString(entry["value"], 1024);
    if (!value) continue;
    for (const match of value.matchAll(/\[date\](\d{1,10})\[\/date\]/g)) {
      const seconds = optionalInteger(match[1]);
      if (seconds === void 0 || seconds === 0) continue;
      if (latest === void 0 || seconds > latest) latest = seconds;
    }
  }
  return latest;
}
function normalizeIconUrl(value) {
  const iconPath = optionalString(value, 512);
  if (!iconPath) return void 0;
  if (!/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(iconPath)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.description.icon_url" });
  }
  const url = new URL(
    iconPath,
    "https://community.cloudflare.steamstatic.com/economy/image/"
  );
  if (url.origin !== "https://community.cloudflare.steamstatic.com" || !url.pathname.startsWith("/economy/image/") || url.search || url.hash) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.description.icon_url" });
  }
  return url.href;
}
function normalizeMarketName(description) {
  const value = optionalString(description["market_hash_name"], 240) ?? optionalString(description["name"], 240);
  if (!value) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", {
      path: "$.description.market_hash_name"
    });
  }
  return value;
}
var DISPLAY_DESCRIPTION_FIELDS = [
  "name",
  "market_hash_name",
  "name_color",
  "type",
  "icon_url",
  "tradable",
  "marketable",
  "tags",
  "descriptions",
  "owner_descriptions"
];
function readDisplayItems(value, descriptions, path) {
  return asArray(value).map((entry, position) => {
    const asset = asRecord(entry, `${path}[${position}]`);
    const classId = optionalString(asset["classid"], 32) ?? "";
    const instanceId = optionalString(asset["instanceid"], 32) ?? "0";
    const item = {
      appid: optionalString(asset["appid"], 10) ?? "",
      contextid: optionalString(asset["contextid"], 10) ?? "2",
      assetid: optionalString(asset["assetid"], 32) ?? "",
      classid: classId,
      instanceid: instanceId,
      amount: optionalString(asset["amount"], 12) ?? "1",
      position
    };
    const description = descriptions.get(`${classId}:${instanceId}`);
    if (description) {
      const writable = item;
      for (const field of DISPLAY_DESCRIPTION_FIELDS) {
        const raw = description[field];
        if (raw !== void 0) writable[field] = raw;
      }
    }
    return item;
  });
}
function normalizeTradeItem(value, descriptions, path, direction) {
  const asset = asRecord(value, path);
  const appId = optionalString(asset["appid"], 10) ?? "730";
  if (appId !== "730") return null;
  const classId = requiredDigits(asset["classid"], `${path}.classid`);
  const instanceId = requiredDigits(asset["instanceid"] ?? "0", `${path}.instanceid`);
  const description = descriptions.get(`${classId}:${instanceId}`);
  const iconUrl = description ? normalizeIconUrl(description["icon_url"]) : void 0;
  const newAssetId = direction === "received" ? optionalString(asset["new_assetid"], 32) : void 0;
  const newContextId = direction === "received" ? optionalString(asset["new_contextid"], 4) : void 0;
  const useReceivedIdentity = newAssetId !== void 0 && newContextId !== void 0 && /^[0-9]{1,32}$/.test(newAssetId) && /^[0-9]{1,4}$/.test(newContextId);
  return {
    appId: "730",
    contextId: useReceivedIdentity ? newContextId : requiredDigits(asset["contextid"] ?? "2", `${path}.contextid`, 4),
    assetId: useReceivedIdentity ? newAssetId : requiredDigits(asset["assetid"], `${path}.assetid`),
    ...useReceivedIdentity ? { originalAssetId: requiredDigits(asset["assetid"], `${path}.assetid`) } : {},
    classId,
    instanceId,
    amount: requiredDigits(asset["amount"] ?? "1", `${path}.amount`),
    ...description ? { marketHashName: normalizeMarketName(description) } : {},
    ...iconUrl ? { iconUrl } : {}
  };
}
function normalizeTradeItems(value, descriptions, path, direction) {
  return asArray(value).map((entry, index) => normalizeTradeItem(
    entry,
    descriptions,
    `${path}[${index}]`,
    direction
  )).filter((entry) => entry !== null);
}
var BrowserSteamReadSessionProvider = class {
  constructor(steamId, options) {
    this.steamId = steamId;
    assertSteamId64(steamId);
    this.fetchImpl = options.fetchImpl ?? fetch.bind(globalThis);
    this.now = options.now ?? Date.now;
    this.requestFirstPartyCredential = options.requestFirstPartyCredential;
  }
  memoryToken = null;
  pendingToken = null;
  /**
   * The token Steam last answered 401/403 to. A Steam tab open past its token's
   * lifetime re-offers the same dead token every few minutes, and accepting it
   * again is what turned one expiry into a failure on every pass.
   */
  refusedToken = null;
  lastMintAt = 0;
  fetchImpl;
  now;
  requestFirstPartyCredential;
  offerAccessToken(token, tokenSteamId) {
    if (tokenSteamId !== this.steamId) return;
    const normalized = token.replace(/&quot;/g, "").replace(/"/g, "").trim();
    if (normalized.length < 16 || normalized.length > 4096 || /\s/.test(normalized)) return;
    if (!this.isLive(normalized)) return;
    this.memoryToken = { value: normalized, mintedAt: this.now() };
  }
  /** Not past its own expiry, and not the one Steam has already refused. */
  isLive(token) {
    return token !== this.refusedToken && !isSteamTokenExpired(token, this.now());
  }
  hasUsableAccessToken() {
    return this.memoryToken !== null && this.now() - this.memoryToken.mintedAt < TOKEN_MEMORY_TTL_MS && this.isLive(this.memoryToken.value);
  }
  forgetSession() {
    this.memoryToken = null;
  }
  async refreshAccessToken() {
    const firstParty = await this.requestFirstPartyCredential?.();
    if (firstParty) {
      this.offerAccessToken(firstParty.token, firstParty.steamId);
      if (this.hasUsableAccessToken()) return;
    }
    await this.getAccessToken(true);
  }
  async mintAccessToken() {
    const response = await this.fetchImpl(STEAM_TOKEN_PAGE, {
      method: "GET",
      credentials: "include",
      cache: "no-store",
      redirect: "follow",
      referrerPolicy: "no-referrer",
      headers: { Accept: STEAM_PAGE_ACCEPT }
    });
    if (!response.ok) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", {
        reason: "steam-session-unavailable",
        status: response.status
      });
    }
    let responseOrigin;
    try {
      responseOrigin = new URL(response.url).origin;
    } catch {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "steam-session-unavailable" });
    }
    if (responseOrigin !== "https://steamcommunity.com") {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "steam-session-unavailable" });
    }
    const html = await response.text();
    const sessionSteamId = /g_steamID\s*=\s*"(\d+)"/.exec(html)?.[1];
    if (sessionSteamId && sessionSteamId !== this.steamId) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "steam-account-mismatch" });
    }
    const raw = /data-loyalty_webapi_token\s*=\s*"([^"]+)"/.exec(html)?.[1];
    const token = raw?.replace(/&quot;/g, "").replace(/"/g, "").trim();
    if (!token || token.length < 16 || token.length > 4096 || /\s/.test(token)) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "steam-session-unavailable" });
    }
    this.memoryToken = { value: token, mintedAt: this.now() };
    this.lastMintAt = this.now();
    if (token === this.refusedToken) this.refusedToken = null;
    return token;
  }
  async getAccessToken(forceRefresh = false) {
    if (!forceRefresh && this.memoryToken && this.hasUsableAccessToken()) {
      return this.memoryToken.value;
    }
    if (this.memoryToken && this.now() - this.lastMintAt < MINT_MIN_INTERVAL_MS) {
      return this.memoryToken.value;
    }
    if (!this.pendingToken) {
      this.pendingToken = this.mintAccessToken().finally(() => {
        this.pendingToken = null;
      });
    }
    return this.pendingToken;
  }
  async fetchSteamApi(method, params) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      if (attempt === 1) await this.refreshAccessToken();
      const token = await this.getAccessToken();
      const query = new URLSearchParams({ ...params, access_token: token });
      const response = await this.fetchImpl(`${STEAM_API_ROOT}/${method}/v1/?${query}`, {
        method: "GET",
        credentials: "omit",
        cache: "no-store",
        redirect: "error",
        referrerPolicy: "no-referrer",
        headers: { Accept: "application/json" }
      });
      if (response.status === 401 || response.status === 403) {
        this.refusedToken = token;
        if (attempt === 0) continue;
      }
      if (!response.ok) {
        throw new GatewayPayloadError("INVALID_PAYLOAD", {
          reason: "steam-read-failed",
          status: response.status
        });
      }
      if (token === this.refusedToken) this.refusedToken = null;
      return readResponseRoot(await response.json());
    }
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "steam-session-unavailable" });
  }
  async readInventoryContext(contextId) {
    if (contextId !== "2" && contextId !== "16") {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.contextId" });
    }
    const items = [];
    let startAssetId;
    for (let page = 0; page < MAX_INVENTORY_PAGES; page += 1) {
      const response = await this.fetchSteamApi("GetInventoryItemsWithDescriptions", {
        steamid: this.steamId,
        appid: "730",
        contextid: contextId,
        get_descriptions: "true",
        get_asset_properties: "true",
        for_trade_offer_verification: "true",
        language: "english",
        count: "2000",
        ...startAssetId ? { start_assetid: startAssetId } : {}
      });
      const descriptions = buildDescriptionMap(asArray(response["descriptions"]));
      const properties = buildAssetPropertiesMap(response["asset_properties"]);
      for (const [index, entry] of asArray(response["assets"]).entries()) {
        const asset = asRecord(entry, `$.assets[${index}]`);
        const assetId = requiredDigits(asset["assetid"], `$.assets[${index}].assetid`);
        const classId = requiredDigits(asset["classid"], `$.assets[${index}].classid`);
        const instanceId = requiredDigits(
          asset["instanceid"] ?? "0",
          `$.assets[${index}].instanceid`
        );
        const description = descriptions.get(`${classId}:${instanceId}`);
        if (!description) {
          throw new GatewayPayloadError("INVALID_PAYLOAD", {
            path: `$.assets[${index}]`,
            reason: "missing-description"
          });
        }
        const property = properties.get(assetId);
        const { floatValue, paintSeed, defIndex, paintIndex } = parseSteamAssetProperties(property);
        const tradable = Number(description["tradable"]) === 1;
        const marketable = Number(description["marketable"]) === 1;
        const tradableAfter = optionalInteger(
          property?.["tradable_after"] ?? asset["tradable_after"]
        ) ?? tradableAfterFromOwnerDescriptions(description);
        const name = optionalString(description["name"], 240);
        const iconUrl = normalizeIconUrl(description["icon_url"]);
        items.push({
          appId: "730",
          contextId,
          assetId,
          classId,
          instanceId,
          amount: requiredDigits(asset["amount"] ?? "1", `$.assets[${index}].amount`),
          marketHashName: normalizeMarketName(description),
          ...name ? { name } : {},
          ...iconUrl ? { iconUrl } : {},
          tradable,
          marketable,
          onHold: contextId === "16" || tradableAfter !== void 0 && tradableAfter > Math.floor(this.now() / 1e3),
          ...tradableAfter !== void 0 ? { tradableAfter } : {},
          ...floatValue !== void 0 ? { floatValue } : {},
          ...paintSeed !== void 0 ? { paintSeed } : {},
          ...defIndex !== void 0 ? { defIndex } : {},
          ...paintIndex !== void 0 ? { paintIndex } : {}
        });
      }
      const moreItems = response["more_items"] === true || Number(response["more_items"]) === 1;
      if (!moreItems) return { contextId, complete: true, items };
      const nextAssetId = optionalString(response["last_assetid"], 32);
      if (!nextAssetId || nextAssetId === startAssetId || !/^[0-9]+$/.test(nextAssetId)) {
        throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "inventory-pagination-invalid" });
      }
      startAssetId = nextAssetId;
    }
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "inventory-pagination-limit" });
  }
  /** One history row, strictly. Callers decide whether a bad row is fatal. */
  readTradeRowStrict(entry, index, descriptions) {
    const trade = asRecord(entry, `$.trades[${index}]`);
    const partnerSteamId = requiredDigits(
      trade["steamid_other"],
      `$.trades[${index}].steamid_other`,
      20
    );
    assertSteamId64(partnerSteamId);
    const occurredAt = optionalInteger(trade["time_init"]);
    if (!occurredAt || occurredAt <= 0) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", {
        path: `$.trades[${index}].time_init`
      });
    }
    return {
      tradeId: requiredDigits(trade["tradeid"], `$.trades[${index}].tradeid`),
      partnerSteamId,
      occurredAt,
      itemsGiven: normalizeTradeItems(
        trade["assets_given"],
        descriptions,
        `$.trades[${index}].assets_given`,
        "given"
      ),
      itemsReceived: normalizeTradeItems(
        trade["assets_received"],
        descriptions,
        `$.trades[${index}].assets_received`,
        "received"
      )
    };
  }
  async readRecentTrades(maxTrades = 100, options = {}) {
    if (!Number.isSafeInteger(maxTrades) || maxTrades < 1 || maxTrades > 250) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.maxTrades" });
    }
    const cursor = options.cursor;
    if (cursor && (!Number.isSafeInteger(cursor.startAfterTime) || cursor.startAfterTime <= 0 || cursor.startAfterTime > 4294967295 || !/^[0-9]{1,20}$/.test(cursor.startAfterTradeId))) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.tradeHistoryCursor" });
    }
    const wantDescriptions = options.getDescriptions !== false;
    const response = await this.fetchSteamApi("GetTradeHistory", {
      max_trades: String(maxTrades),
      get_descriptions: wantDescriptions ? "true" : "false",
      include_failed: "false",
      include_total: options.includeTotal ? "true" : "false",
      language: "english",
      navigating_back: "false",
      ...cursor ? {
        start_after_time: String(cursor.startAfterTime),
        start_after_tradeid: cursor.startAfterTradeId
      } : {}
    });
    const descriptions = buildDescriptionMap(asArray(response["descriptions"]));
    const skipUnreadable = options.skipUnreadableRows === true;
    const trades = asArray(response["trades"]).flatMap((entry, index) => {
      try {
        return [this.readTradeRowStrict(entry, index, descriptions)];
      } catch (error) {
        if (!skipUnreadable) throw error;
        return [];
      }
    });
    const icons = {};
    const nameColors = {};
    const statuses = {};
    const rollbacks = {};
    for (const [index, entry] of asArray(response["trades"]).entries()) {
      const trade = asRecord(entry, `$.trades[${index}]`);
      const tradeId = optionalString(trade["tradeid"], 32);
      const status = optionalInteger(trade["status"]);
      if (tradeId && status !== void 0) statuses[tradeId] = status;
      const rollback = optionalString(trade["rollback_trade"], 32);
      if (tradeId && rollback && /^[0-9]{1,20}$/.test(rollback) && rollback !== "0") rollbacks[tradeId] = rollback;
    }
    for (const [key, description] of descriptions) {
      const iconUrl = normalizeIconUrl(description["icon_url"]);
      if (iconUrl) icons[key] = /\/\d+f?x\d+f?$/.test(iconUrl) ? iconUrl : `${iconUrl}/96fx96f`;
      const color = optionalString(description["name_color"], 8);
      if (color && /^[0-9a-fA-F]{6}$/.test(color)) nameColors[key] = `#${color}`;
    }
    const totalTrades = optionalInteger(response["total_trades"]);
    const hasMore = response["more"] === true || Number(response["more"]) === 1;
    return {
      complete: true,
      trades: trades.slice(0, maxTrades),
      icons,
      nameColors,
      statuses,
      rollbacks,
      hasMore,
      ...totalTrades !== void 0 ? { totalTrades } : {}
    };
  }
  async readTradeOffers() {
    const historicalCutoff = Math.floor(
      (this.now() - OFFER_HISTORY_WINDOW_MS) / 1e3
    );
    const response = await this.fetchSteamApi("GetTradeOffers", {
      get_received_offers: "1",
      get_sent_offers: "1",
      active_only: "0",
      historical_only: "0",
      time_historical_cutoff: String(historicalCutoff),
      get_descriptions: "1",
      language: "english"
    });
    const descriptions = buildDescriptionMap(asArray(response["descriptions"]));
    const normalizeOffers = (value, direction) => asArray(value).flatMap((entry, index) => {
      const path = direction === "sent" ? "$.trade_offers_sent" : "$.trade_offers_received";
      const offer = asRecord(entry, `${path}[${index}]`);
      const state = optionalInteger(offer["trade_offer_state"]);
      if (!state || state > 32) {
        throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}[${index}]` });
      }
      if (state !== 3) return [];
      const createdAt = optionalInteger(offer["time_created"]);
      if (!createdAt) {
        throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}[${index}]` });
      }
      const completedTradeId = optionalString(offer["tradeid"], 32);
      const marketplaceHint = marketplaceHintFromOfferMessage(offer["message"]);
      const expiresAt = optionalPortfolioTimestamp(offer["expiration_time"]);
      const escrowEndAt = optionalPortfolioTimestamp(offer["escrow_end_date"]);
      return [{
        offerId: requiredDigits(offer["tradeofferid"], `${path}[${index}].tradeofferid`),
        direction,
        partnerAccountId: requiredDigits(
          offer["accountid_other"],
          `${path}[${index}].accountid_other`,
          12
        ),
        state,
        createdAt,
        ...completedTradeId !== void 0 ? {
          completedTradeId: requiredDigits(
            completedTradeId,
            `${path}[${index}].tradeid`
          )
        } : {},
        ...marketplaceHint !== void 0 ? { marketplaceHint } : {},
        ...expiresAt !== void 0 ? { expiresAt } : {},
        ...escrowEndAt !== void 0 ? { escrowEndAt } : {},
        itemsToGive: normalizeTradeItems(
          offer["items_to_give"],
          descriptions,
          `${path}[${index}].items_to_give`,
          "given"
        ),
        itemsToReceive: normalizeTradeItems(
          offer["items_to_receive"],
          descriptions,
          `${path}[${index}].items_to_receive`,
          "received"
        )
      }];
    });
    const normalized = [
      ...normalizeOffers(response["trade_offers_received"], "received"),
      ...normalizeOffers(response["trade_offers_sent"], "sent")
    ].sort(newestOfferFirst);
    const truncated = normalized.length > MAX_PORTFOLIO_OFFERS_PER_RUN;
    return {
      complete: true,
      offers: normalized.slice(0, MAX_PORTFOLIO_OFFERS_PER_RUN),
      ...truncated ? { warningCode: STEAM_OFFERS_TRUNCATED_WARNING } : {}
    };
  }
  /**
   * Page-facing sibling of `readTradeOffers`. Deliberately separate: the
   * portfolio read is strict (it throws on an odd row, caps the run and drops
   * non-CS2 items) because a malformed sync is worse than no sync. On the page
   * the opposite holds — one strange offer must not blank out prices, stickers
   * and rarity colours for the whole list, so this read skips what it cannot
   * parse and keeps going. The credential still never leaves the provider.
   */
  async readTradeOffersForDisplay(options = {}) {
    const historicalCutoff = Math.floor(
      (this.now() - OFFER_HISTORY_WINDOW_MS) / 1e3
    );
    const activeOnlyCutoff = Math.floor(this.now() / 1e3) + 365 * 24 * 60 * 60;
    const response = await this.fetchSteamApi("GetTradeOffers", {
      get_received_offers: options.received === false ? "0" : "1",
      get_sent_offers: options.sent === false ? "0" : "1",
      active_only: options.activeOnly ? "1" : "0",
      historical_only: "0",
      time_historical_cutoff: String(options.activeOnly ? activeOnlyCutoff : historicalCutoff),
      ...options.descriptions === false ? {} : { get_descriptions: "1", language: "english" }
    });
    const descriptions = buildDescriptionMap(asArray(response["descriptions"]));
    const readOffers = (value, direction) => {
      const path = `$.trade_offers_${direction}`;
      return asArray(value).flatMap((entry, index) => {
        const offer = asRecord(entry, `${path}[${index}]`);
        const offerId = optionalString(offer["tradeofferid"], 32);
        if (!offerId || !/^[0-9]+$/.test(offerId)) return [];
        return [{
          tradeofferid: offerId,
          accountid_other: optionalString(offer["accountid_other"], 12) ?? "",
          trade_offer_state: optionalInteger(offer["trade_offer_state"]) ?? 0,
          time_created: optionalInteger(offer["time_created"]) ?? 0,
          ...optionalInteger(offer["time_updated"]) !== void 0 ? { time_updated: optionalInteger(offer["time_updated"]) } : {},
          ...optionalInteger(offer["expiration_time"]) !== void 0 ? { expiration_time: optionalInteger(offer["expiration_time"]) } : {},
          ...optionalInteger(offer["escrow_end_date"]) !== void 0 ? { escrow_end_date: optionalInteger(offer["escrow_end_date"]) } : {},
          direction,
          items_to_give: readDisplayItems(
            offer["items_to_give"],
            descriptions,
            `${path}[${index}].items_to_give`
          ),
          items_to_receive: readDisplayItems(
            offer["items_to_receive"],
            descriptions,
            `${path}[${index}].items_to_receive`
          )
        }];
      });
    };
    return {
      complete: true,
      offers: [
        ...readOffers(response["trade_offers_received"], "received"),
        ...readOffers(response["trade_offers_sent"], "sent")
      ]
    };
  }
  async readTradeOfferState(offerId) {
    if (!/^[0-9]{1,32}$/.test(offerId)) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.tradeofferid" });
    }
    const response = await this.fetchSteamApi("GetTradeOffer", { tradeofferid: offerId });
    const offer = response["offer"];
    if (typeof offer !== "object" || offer === null || Array.isArray(offer)) return null;
    const record = offer;
    if (optionalString(record["tradeofferid"], 32) !== offerId) return null;
    const state = optionalInteger(record["trade_offer_state"]);
    return state !== void 0 && state > 0 && state <= 32 ? state : null;
  }
  async readTradeOfferTradeId(offerId) {
    if (!/^[0-9]{1,32}$/.test(offerId)) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.tradeofferid" });
    }
    const response = await this.fetchSteamApi("GetTradeOffer", { tradeofferid: offerId });
    const offer = response["offer"];
    if (typeof offer !== "object" || offer === null || Array.isArray(offer)) return null;
    const record = offer;
    if (optionalString(record["tradeofferid"], 32) !== offerId) return null;
    const tradeId = optionalString(record["tradeid"], 32);
    return tradeId && /^[0-9]+$/.test(tradeId) ? tradeId : null;
  }
  async notarizeTradeStatus(tradeId, prove) {
    if (!/^[0-9]{1,32}$/.test(tradeId)) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.tradeid" });
    }
    const secret = encodeURIComponent(await this.getAccessToken());
    const query = new URLSearchParams({ tradeid: tradeId, get_descriptions: "false" });
    return prove({
      uri: `${new URL(STEAM_API_ROOT).pathname}/GetTradeStatus/v1/?${query}&access_token=${secret}`,
      secret
    });
  }
};
function createSteamReadSessionProvider(options) {
  return new BrowserSteamReadSessionProvider(options.steamId, options);
}

// src/background/external-router.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var EXTERNAL_STATUS_MESSAGE_TYPE = "GET_EXTENSION_STATUS";
var EXTERNAL_PAIR_AND_ENABLE_MESSAGE_TYPE = "PAIR_AND_ENABLE_PORTFOLIO_SYNC";
var EXTERNAL_REACTIVATE_MESSAGE_TYPE = "REACTIVATE_PORTFOLIO_SYNC";
var EXTERNAL_RUN_SYNC_MESSAGE_TYPE = "RUN_MANUAL_SYNC";
var EXTERNAL_SEND_TRADE_MESSAGE_TYPE = "P2P_SEND_TRADE";
var EXTERNAL_TRACK_NOW_MESSAGE_TYPE = "P2P_TRACK_NOW";
var EXTERNAL_SEND_TOPUP_DEAL_MESSAGE_TYPE = "TOPUP_SEND_DEAL";
var EXTERNAL_TRADE_TASK_RUN_MESSAGE_TYPE = "TRADE_TASK_RUN";
var EXTERNAL_SYNC_STATUS_MESSAGE_TYPE = "GET_PORTFOLIO_SYNC_STATUS";
var EXTERNAL_PROTOCOL_VERSION = 1;
var MAX_EXTERNAL_REQUEST_BYTES = 2048;
var EXTERNAL_SYNC_REFUSAL_CODES = [
  "ACTION_IN_PROGRESS",
  "NOT_PAIRED",
  "SYNC_NOT_ENABLED",
  "STEAM_SESSION_REQUIRED",
  // The direct csboard road's four (1.1.7). Each is here because the seller
  // does something DIFFERENT about it, and a seller told the wrong thing goes
  // and fixes an account that was never broken:
  //   sign in to csboard · link a Steam account · sign Steam into the right
  //   account · the inventory is past the ingest ceiling.
  // Note what is still absent: no Steam id, no item, no count, no upstream
  // status. A refusal is the one thing a page learns about the Steam session,
  // so it stays a bare word.
  "CSBOARD_SIGN_IN_REQUIRED",
  "STEAM_ACCOUNT_NOT_LINKED",
  "STEAM_ACCOUNT_MISMATCH",
  "INVENTORY_TOO_LARGE",
  "SYNC_TRIGGER_FAILED"
];
function isExactExternalReactivateMessage(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const record = value;
  return Object.keys(record).sort().join(",") === "requestId,type,version" && record["version"] === EXTERNAL_PROTOCOL_VERSION && record["type"] === EXTERNAL_REACTIVATE_MESSAGE_TYPE && isSafeExternalRequestId(record["requestId"]);
}
function isExactBareExternalMessage(value, type) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const record = value;
  return Object.keys(record).sort().join(",") === "requestId,type,version" && record["version"] === EXTERNAL_PROTOCOL_VERSION && record["type"] === type && isSafeExternalRequestId(record["requestId"]);
}
function isExternalSyncRefusalCode(value) {
  return typeof value === "string" && EXTERNAL_SYNC_REFUSAL_CODES.includes(value);
}
function isSafeExternalRequestId(value) {
  return typeof value === "string" && /^(?:[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|[A-Za-z0-9_-]{1,64})$/i.test(value);
}
function isExactExternalStatusMessage(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const record = value;
  if (Object.keys(record).sort().join(",") !== "payload,requestId,type,version" || record["version"] !== EXTERNAL_PROTOCOL_VERSION || record["type"] !== EXTERNAL_STATUS_MESSAGE_TYPE || !isSafeExternalRequestId(record["requestId"]) || typeof record["payload"] !== "object" || record["payload"] === null || Array.isArray(record["payload"]) || Object.keys(record["payload"]).length !== 0) {
    return false;
  }
  return true;
}
function isExactExternalPairAndEnableMessage(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const record = value;
  if (Object.keys(record).sort().join(",") !== "code,requestId,type,version" || record["version"] !== EXTERNAL_PROTOCOL_VERSION || record["type"] !== EXTERNAL_PAIR_AND_ENABLE_MESSAGE_TYPE || !isSafeExternalRequestId(record["requestId"]) || typeof record["code"] !== "string") {
    return false;
  }
  try {
    assertPairingCode(record["code"]);
    return true;
  } catch {
    return false;
  }
}
function getSenderOrigin(sender) {
  if (!sender.url) return null;
  try {
    const url = new URL(sender.url);
    return url.protocol === "https:" ? url.origin : null;
  } catch {
    return null;
  }
}
function safeExternalRequestId(message) {
  if (typeof message !== "object" || message === null || Array.isArray(message)) return null;
  const requestId = message["requestId"];
  return isSafeExternalRequestId(requestId) ? requestId : null;
}
function externalError(requestId, code) {
  return { version: 1, requestId, ok: false, error: { code } };
}
function dispatchExternalStatus(message, senderOrigin, options) {
  const requestId = safeExternalRequestId(message);
  if (!senderOrigin || !options.allowedOrigins.has(senderOrigin)) {
    return externalError(requestId, "UNAUTHORIZED_ORIGIN");
  }
  let serializedBytes;
  try {
    serializedBytes = new TextEncoder().encode(JSON.stringify(message)).byteLength;
  } catch {
    return externalError(requestId, "INVALID_MESSAGE");
  }
  if (serializedBytes > MAX_EXTERNAL_REQUEST_BYTES) {
    return externalError(requestId, "INVALID_MESSAGE");
  }
  if (typeof message === "object" && message !== null && !Array.isArray(message) && "version" in message && message.version !== 1) {
    return externalError(requestId, "UNSUPPORTED_VERSION");
  }
  if (!isExactExternalStatusMessage(message)) {
    return externalError(requestId, "INVALID_MESSAGE");
  }
  return {
    version: 1,
    requestId: message.requestId,
    ok: true,
    data: {
      installed: true,
      extensionVersion: options.extensionVersion,
      capabilityVersion: 1,
      steamSession: options.steamSession ?? "unknown"
    }
  };
}
async function readExternalSteamSession(read) {
  if (!read) return "unknown";
  try {
    const state = await read();
    return state === "ok" || state === "missing" ? state : "unknown";
  } catch {
    return "unknown";
  }
}
function externalMessageType(message) {
  if (typeof message !== "object" || message === null || Array.isArray(message)) return null;
  const type = message["type"];
  return typeof type === "string" ? type : null;
}
async function failClosedAfterActivationError(handlers) {
  try {
    await handlers.disablePortfolioSync();
  } catch {
  }
}
function allowedOriginsForExternalType(type, options) {
  switch (type) {
    case EXTERNAL_STATUS_MESSAGE_TYPE:
      return options.statusAllowedOrigins;
    case EXTERNAL_PAIR_AND_ENABLE_MESSAGE_TYPE:
    case EXTERNAL_REACTIVATE_MESSAGE_TYPE:
      return options.pairingAllowedOrigins;
    case EXTERNAL_RUN_SYNC_MESSAGE_TYPE:
    case EXTERNAL_SYNC_STATUS_MESSAGE_TYPE:
    // Delivery rides the same allowlist as sync, and for the same reason: both
    // are csboard asking us to act on the seller's own order. It is NOT opened
    // to the pairing origins — CSFolder has no orders and no business sending
    // anybody's skins.
    case EXTERNAL_SEND_TRADE_MESSAGE_TYPE:
    // A deal send is the same act against the same seller's own record, so it
    // rides the same allowlist and is likewise closed to the pairing origins.
    case EXTERNAL_SEND_TOPUP_DEAL_MESSAGE_TYPE:
    // A trade task is the same act again, against the same user's own record.
    case EXTERNAL_TRADE_TASK_RUN_MESSAGE_TYPE:
    // Same allowlist again: asking us to look at Steam is strictly less than
    // asking us to send, and it is the same seller's own order either way.
    case EXTERNAL_TRACK_NOW_MESSAGE_TYPE:
      return options.syncAllowedOrigins;
    default:
      return /* @__PURE__ */ new Set([
        ...options.statusAllowedOrigins,
        ...options.pairingAllowedOrigins,
        ...options.syncAllowedOrigins
      ]);
  }
}
async function dispatchExternalMessage(message, senderOrigin, options) {
  const requestId = safeExternalRequestId(message);
  const type = externalMessageType(message);
  const allowed = allowedOriginsForExternalType(type, options);
  if (!senderOrigin || !allowed.has(senderOrigin)) {
    return externalError(requestId, "UNAUTHORIZED_ORIGIN");
  }
  let serializedBytes;
  try {
    serializedBytes = new TextEncoder().encode(JSON.stringify(message)).byteLength;
  } catch {
    return externalError(requestId, "INVALID_MESSAGE");
  }
  if (serializedBytes > MAX_EXTERNAL_REQUEST_BYTES) {
    return externalError(requestId, "INVALID_MESSAGE");
  }
  if (typeof message === "object" && message !== null && !Array.isArray(message) && "version" in message && message.version !== 1) {
    return externalError(requestId, "UNSUPPORTED_VERSION");
  }
  if (type === EXTERNAL_STATUS_MESSAGE_TYPE) {
    return dispatchExternalStatus(message, senderOrigin, {
      allowedOrigins: options.statusAllowedOrigins,
      extensionVersion: options.extensionVersion,
      // Storage is touched only for a probe that will be answered: a malformed
      // one is refused below without reading anything.
      steamSession: isExactExternalStatusMessage(message) ? await readExternalSteamSession(options.readSteamSession) : "unknown"
    });
  }
  if (type === EXTERNAL_RUN_SYNC_MESSAGE_TYPE) {
    if (requestId === null || !isExactBareExternalMessage(message, EXTERNAL_RUN_SYNC_MESSAGE_TYPE)) {
      return externalError(requestId, "INVALID_MESSAGE");
    }
    let result;
    try {
      result = await options.syncHandlers.requestManualSync();
    } catch {
      return externalError(requestId, "SYNC_TRIGGER_FAILED");
    }
    const outcome = result;
    if (outcome && outcome.started === true) {
      return { version: 1, requestId, ok: true, data: { syncTriggered: true } };
    }
    return externalError(
      requestId,
      isExternalSyncRefusalCode(outcome?.refused) ? outcome.refused : "SYNC_TRIGGER_FAILED"
    );
  }
  if (type === EXTERNAL_SEND_TRADE_MESSAGE_TYPE) {
    const payload = message?.payload;
    const orderId = payload?.orderId;
    const payloadKeys = payload && typeof payload === "object" ? Object.keys(payload) : [];
    if (requestId === null || typeof orderId !== "string" || orderId.length === 0 || orderId.length > 64 || payloadKeys.length !== 1) {
      return externalError(requestId, "INVALID_MESSAGE");
    }
    let outcome;
    try {
      outcome = await options.syncHandlers.sendTradeForOrder(orderId);
    } catch {
      return externalError(requestId, "SYNC_TRIGGER_FAILED");
    }
    if (outcome.ok) {
      return {
        version: 1,
        requestId,
        ok: true,
        data: {
          steamTradeOfferId: outcome.steamTradeOfferId,
          needsMobileConfirmation: outcome.needsMobileConfirmation === true
        }
      };
    }
    return {
      version: 1,
      requestId,
      ok: true,
      data: { sendFailed: true, code: outcome.code, detail: outcome.detail ?? null }
    };
  }
  if (type === EXTERNAL_SEND_TOPUP_DEAL_MESSAGE_TYPE) {
    const payload = message?.payload;
    const dealId = payload?.dealId;
    const payloadKeys = payload && typeof payload === "object" ? Object.keys(payload) : [];
    if (requestId === null || typeof dealId !== "string" || dealId.length === 0 || dealId.length > 64 || payloadKeys.length !== 1) {
      return externalError(requestId, "INVALID_MESSAGE");
    }
    let outcome;
    try {
      outcome = await options.syncHandlers.sendTopUpDeal(dealId);
    } catch {
      return externalError(requestId, "SYNC_TRIGGER_FAILED");
    }
    if (outcome.ok) {
      return {
        version: 1,
        requestId,
        ok: true,
        data: {
          steamTradeOfferId: outcome.steamTradeOfferId,
          needsMobileConfirmation: outcome.needsMobileConfirmation === true
        }
      };
    }
    return {
      version: 1,
      requestId,
      ok: true,
      data: { sendFailed: true, code: outcome.code, detail: outcome.detail ?? null }
    };
  }
  if (type === EXTERNAL_TRADE_TASK_RUN_MESSAGE_TYPE) {
    const record = message;
    const payload = record["payload"];
    const payloadKeys = payload && typeof payload === "object" && !Array.isArray(payload) ? Object.keys(payload) : null;
    const taskId = payload?.taskId;
    if (requestId === null || Object.keys(record).sort().join(",") !== "payload,requestId,type,version" || payloadKeys === null || payloadKeys.length !== 1 || typeof taskId !== "string" || !TRADE_TASK_ID_PATTERN.test(taskId)) {
      return externalError(requestId, "INVALID_MESSAGE");
    }
    let started;
    try {
      started = await options.syncHandlers.runTradeTask(taskId);
    } catch {
      return externalError(requestId, "SYNC_TRIGGER_FAILED");
    }
    return {
      version: 1,
      requestId,
      ok: true,
      data: started?.alreadyRunning === true ? { started: true, alreadyRunning: true } : { started: true }
    };
  }
  if (type === EXTERNAL_TRACK_NOW_MESSAGE_TYPE) {
    const payload = message?.payload;
    const payloadKeys = payload && typeof payload === "object" ? Object.keys(payload) : [];
    if (requestId === null || payloadKeys.length !== 0) {
      return externalError(requestId, "INVALID_MESSAGE");
    }
    try {
      await options.syncHandlers.trackTradesNow();
    } catch {
      return externalError(requestId, "SYNC_TRIGGER_FAILED");
    }
    return { version: 1, requestId, ok: true, data: { ran: true } };
  }
  if (type === EXTERNAL_SYNC_STATUS_MESSAGE_TYPE) {
    if (requestId === null || !isExactBareExternalMessage(message, EXTERNAL_SYNC_STATUS_MESSAGE_TYPE)) {
      return externalError(requestId, "INVALID_MESSAGE");
    }
    let snapshot;
    try {
      snapshot = await options.syncHandlers.readSyncStatus();
    } catch {
      return externalError(requestId, "SYNC_STATUS_UNAVAILABLE");
    }
    const syncState = snapshot?.syncState;
    return {
      version: 1,
      requestId,
      ok: true,
      data: {
        paired: snapshot?.paired === true,
        syncState: syncState === "syncing" || syncState === "error" ? syncState : "idle"
      }
    };
  }
  const isFreshPair = isExactExternalPairAndEnableMessage(message);
  const isReactivation = isExactExternalReactivateMessage(message);
  if (!isFreshPair && !isReactivation) {
    return externalError(requestId, "INVALID_MESSAGE");
  }
  if (isFreshPair) {
    try {
      await options.handlers.pair(message.code);
    } catch {
      return externalError(message.requestId, "PAIRING_FAILED");
    }
  } else {
    let paired;
    try {
      paired = await options.handlers.isPaired();
    } catch {
      return externalError(message.requestId, "ACTIVATION_FAILED");
    }
    if (!paired) return externalError(message.requestId, "NOT_PAIRED");
  }
  try {
    await options.handlers.enablePortfolioSync();
  } catch {
    await failClosedAfterActivationError(options.handlers);
    return externalError(message.requestId, "ACTIVATION_FAILED");
  }
  try {
    await options.handlers.syncNow();
  } catch {
    await failClosedAfterActivationError(options.handlers);
    return externalError(message.requestId, "SYNC_TRIGGER_FAILED");
  }
  return {
    version: 1,
    requestId: message.requestId,
    ok: true,
    data: {
      paired: true,
      portfolioSyncEnabled: true,
      enabledSources: ["inventory", "tradeHistory"],
      syncTriggered: true
    }
  };
}
function exactHttpsOrigins(values) {
  return new Set(values.map((value) => {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.origin !== value || url.pathname !== "/") {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-external-origin" });
    }
    return url.origin;
  }));
}
function registerExternalStatusRouter(options) {
  const statusAllowedOrigins = exactHttpsOrigins(options.statusAllowedOrigins);
  const pairingAllowedOrigins = exactHttpsOrigins(options.pairingAllowedOrigins);
  const syncAllowedOrigins = exactHttpsOrigins(options.syncAllowedOrigins);
  let activationInFlight = null;
  const listener = (message, sender, sendResponse) => {
    const senderOrigin = getSenderOrigin(sender);
    const messageType = externalMessageType(message);
    const isActivation = messageType === EXTERNAL_PAIR_AND_ENABLE_MESSAGE_TYPE || messageType === EXTERNAL_REACTIVATE_MESSAGE_TYPE;
    const isAuthorizedActivation = isActivation && senderOrigin !== null && pairingAllowedOrigins.has(senderOrigin);
    const shouldTrackActivation = isAuthorizedActivation && (isExactExternalPairAndEnableMessage(message) || isExactExternalReactivateMessage(message));
    if (shouldTrackActivation && activationInFlight) {
      sendResponse(externalError(safeExternalRequestId(message), "ACTION_IN_PROGRESS"));
      return false;
    }
    const pending = dispatchExternalMessage(message, senderOrigin, {
      statusAllowedOrigins,
      pairingAllowedOrigins,
      syncAllowedOrigins,
      extensionVersion: options.extensionVersion,
      ...options.readSteamSession ? { readSteamSession: options.readSteamSession } : {},
      handlers: options.handlers,
      syncHandlers: options.syncHandlers
    });
    if (shouldTrackActivation) activationInFlight = pending;
    pending.then(sendResponse).finally(() => {
      if (activationInFlight === pending) activationInFlight = null;
    });
    return true;
  };
  chrome.runtime.onMessageExternal.addListener(listener);
  return () => chrome.runtime.onMessageExternal.removeListener(listener);
}

// src/background/device-key-store.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var DATABASE_NAME = "csboard-secure-gateway";
var DATABASE_VERSION = 1;
var KEY_STORE_NAME = "device-keys";
var STATE_STORE_NAME = "device-state";
var ACTIVE_KEY_RECORD_ID = "active-es256";
var REGISTRATION_RECORD_ID = "registration";
function requestResult(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new GatewayPayloadError("INVALID_KEY", {
      reason: "indexeddb-request-failed"
    }));
  });
}
function transactionDone(transaction) {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(new GatewayPayloadError("INVALID_KEY", {
      reason: "indexeddb-transaction-failed"
    }));
    transaction.onabort = () => reject(new GatewayPayloadError("INVALID_KEY", {
      reason: "indexeddb-transaction-aborted"
    }));
  });
}
function openDatabase(factory) {
  return new Promise((resolve, reject) => {
    const request = factory.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(KEY_STORE_NAME)) {
        database.createObjectStore(KEY_STORE_NAME, { keyPath: "id" });
      }
      if (!database.objectStoreNames.contains(STATE_STORE_NAME)) {
        database.createObjectStore(STATE_STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new GatewayPayloadError("INVALID_KEY", {
      reason: "indexeddb-open-failed"
    }));
    request.onblocked = () => reject(new GatewayPayloadError("INVALID_KEY", {
      reason: "indexeddb-open-blocked"
    }));
  });
}
function isP256Key(key, usage, mustBeExtractable) {
  if (typeof key !== "object" || key === null) return false;
  const candidate = key;
  const algorithm = candidate.algorithm;
  return candidate.type === (usage === "sign" ? "private" : "public") && candidate.extractable === mustBeExtractable && candidate.usages.includes(usage) && algorithm?.name === "ECDSA" && algorithm.namedCurve === "P-256";
}
function isSafePublicJwk(jwk) {
  return jwk.kty === "EC" && jwk.crv === "P-256" && typeof jwk.x === "string" && typeof jwk.y === "string" && jwk.d === void 0;
}
function toIdentity(record) {
  if (!isP256Key(record.privateKey, "sign", false) || !isP256Key(record.publicKey, "verify", true) || !isSafePublicJwk(record.publicJwk) || !/^[A-Za-z0-9_-]{22,86}$/.test(record.deviceKeyId)) {
    throw new GatewayPayloadError("INVALID_KEY", { reason: "invalid-stored-device-key" });
  }
  return {
    deviceKeyId: record.deviceKeyId,
    publicJwk: record.publicJwk,
    publicKey: record.publicKey,
    privateKey: record.privateKey,
    createdAt: record.createdAt
  };
}
async function generateDeviceKeyRecord() {
  const generated = await crypto.subtle.generateKey(
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign", "verify"]
  );
  const keyPair = generated;
  if (!isP256Key(keyPair.privateKey, "sign", false) || !isP256Key(keyPair.publicKey, "verify", true)) {
    throw new GatewayPayloadError("INVALID_KEY", { reason: "non-extractable-key-generation-failed" });
  }
  const exported = await crypto.subtle.exportKey("jwk", keyPair.publicKey);
  if (!isSafePublicJwk(exported)) {
    throw new GatewayPayloadError("INVALID_KEY", { reason: "invalid-generated-public-key" });
  }
  const publicJwk = {
    kty: "EC",
    crv: "P-256",
    x: exported.x,
    y: exported.y,
    ext: true,
    key_ops: ["verify"],
    alg: "ES256"
  };
  const deviceKeyId = await sha256Base64Url(utf8Bytes(canonicalJson(publicJwk)));
  return {
    id: ACTIVE_KEY_RECORD_ID,
    deviceKeyId,
    publicKey: keyPair.publicKey,
    privateKey: keyPair.privateKey,
    publicJwk,
    createdAt: Date.now()
  };
}
var IndexedDbDeviceKeyStore = class {
  constructor(factory = globalThis.indexedDB) {
    this.factory = factory;
    if (!factory) {
      throw new GatewayPayloadError("INVALID_KEY", { reason: "indexeddb-unavailable" });
    }
  }
  pendingIdentity;
  async getExistingIdentity() {
    const database = await openDatabase(this.factory);
    try {
      const transaction = database.transaction(KEY_STORE_NAME, "readonly");
      const record = await requestResult(
        transaction.objectStore(KEY_STORE_NAME).get(ACTIVE_KEY_RECORD_ID)
      );
      await transactionDone(transaction);
      return record ? toIdentity(record) : null;
    } finally {
      database.close();
    }
  }
  async getOrCreateIdentity() {
    if (!this.pendingIdentity) {
      this.pendingIdentity = this.loadOrCreateIdentity().finally(() => {
        this.pendingIdentity = void 0;
      });
    }
    return this.pendingIdentity;
  }
  async loadOrCreateIdentity() {
    try {
      const existing = await this.getExistingIdentity();
      if (existing) return existing;
    } catch (error) {
      if (!(error instanceof GatewayPayloadError) || error.code !== "INVALID_KEY") throw error;
      await this.deleteIdentity();
    }
    const record = await generateDeviceKeyRecord();
    const database = await openDatabase(this.factory);
    try {
      const transaction = database.transaction(KEY_STORE_NAME, "readwrite");
      transaction.objectStore(KEY_STORE_NAME).put(record);
      await transactionDone(transaction);
    } finally {
      database.close();
    }
    return toIdentity(record);
  }
  async getRegistration() {
    const database = await openDatabase(this.factory);
    try {
      const transaction = database.transaction(STATE_STORE_NAME, "readonly");
      const record = await requestResult(
        transaction.objectStore(STATE_STORE_NAME).get(REGISTRATION_RECORD_ID)
      );
      await transactionDone(transaction);
      if (!record) return null;
      if (!/^[A-Za-z0-9_-]{16,128}$/.test(record.deviceId) || !isSteamId64(record.steamId) || !record.gatewayOrigin.startsWith("https://") || !/^[A-Za-z0-9._-]{1,128}$/.test(record.recipientKeyId)) {
        throw new GatewayPayloadError("INVALID_KEY", { reason: "invalid-device-registration" });
      }
      return record;
    } finally {
      database.close();
    }
  }
  async saveRegistration(registration) {
    const origin = new URL(registration.gatewayOrigin);
    if (origin.protocol !== "https:" || origin.origin !== registration.gatewayOrigin || !/^[A-Za-z0-9_-]{16,128}$/.test(registration.deviceId) || !isSteamId64(registration.steamId) || !/^[A-Za-z0-9._-]{1,128}$/.test(registration.recipientKeyId)) {
      throw new GatewayPayloadError("INVALID_KEY", { reason: "invalid-device-registration" });
    }
    const record = { id: REGISTRATION_RECORD_ID, ...registration };
    const database = await openDatabase(this.factory);
    try {
      const transaction = database.transaction(STATE_STORE_NAME, "readwrite");
      transaction.objectStore(STATE_STORE_NAME).put(record);
      await transactionDone(transaction);
    } finally {
      database.close();
    }
  }
  async deleteIdentity() {
    const database = await openDatabase(this.factory);
    try {
      const transaction = database.transaction(
        [KEY_STORE_NAME, STATE_STORE_NAME],
        "readwrite"
      );
      transaction.objectStore(KEY_STORE_NAME).delete(ACTIVE_KEY_RECORD_ID);
      transaction.objectStore(STATE_STORE_NAME).delete(REGISTRATION_RECORD_ID);
      await transactionDone(transaction);
    } finally {
      database.close();
    }
  }
  async clearRegistration() {
    const database = await openDatabase(this.factory);
    try {
      const transaction = database.transaction(STATE_STORE_NAME, "readwrite");
      transaction.objectStore(STATE_STORE_NAME).delete(REGISTRATION_RECORD_ID);
      await transactionDone(transaction);
    } finally {
      database.close();
    }
  }
  async sign(data) {
    const identity = await this.getOrCreateIdentity();
    const bytes = new Uint8Array(data.byteLength);
    bytes.set(data);
    const signature = await crypto.subtle.sign(
      { name: "ECDSA", hash: "SHA-256" },
      identity.privateKey,
      bytes.buffer
    );
    return { deviceKeyId: identity.deviceKeyId, signature: base64UrlEncode(signature) };
  }
};

// src/background/gateway-client.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/background/gateway-crypto.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/core/esm/mod.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/mod.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/src/errors.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var HpkeError = class extends Error {
  constructor(e) {
    let message;
    if (e instanceof Error) {
      message = e.message;
    } else if (typeof e === "string") {
      message = e;
    } else {
      message = "";
    }
    super(message);
    this.name = this.constructor.name;
  }
};
var InvalidParamError = class extends HpkeError {
};
var SerializeError = class extends HpkeError {
};
var DeserializeError = class extends HpkeError {
};
var EncapError = class extends HpkeError {
};
var DecapError = class extends HpkeError {
};
var ExportError = class extends HpkeError {
};
var SealError = class extends HpkeError {
};
var OpenError = class extends HpkeError {
};
var MessageLimitReachedError = class extends HpkeError {
};
var DeriveKeyPairError = class extends HpkeError {
};
var NotSupportedError = class extends HpkeError {
};

// node_modules/@hpke/common/esm/src/algorithm.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/_dnt.shims.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var dntGlobals = {};
var dntGlobalThis = createMergeProxy(globalThis, dntGlobals);
function createMergeProxy(baseObj, extObj) {
  return new Proxy(baseObj, {
    get(_target, prop, _receiver) {
      if (prop in extObj) {
        return extObj[prop];
      } else {
        return baseObj[prop];
      }
    },
    set(_target, prop, value) {
      if (prop in extObj) {
        delete extObj[prop];
      }
      baseObj[prop] = value;
      return true;
    },
    deleteProperty(_target, prop) {
      let success = false;
      if (prop in extObj) {
        delete extObj[prop];
        success = true;
      }
      if (prop in baseObj) {
        delete baseObj[prop];
        success = true;
      }
      return success;
    },
    ownKeys(_target) {
      const baseKeys = Reflect.ownKeys(baseObj);
      const extKeys = Reflect.ownKeys(extObj);
      const extKeysSet = new Set(extKeys);
      return [...baseKeys.filter((k) => !extKeysSet.has(k)), ...extKeys];
    },
    defineProperty(_target, prop, desc) {
      if (prop in extObj) {
        delete extObj[prop];
      }
      Reflect.defineProperty(baseObj, prop, desc);
      return true;
    },
    getOwnPropertyDescriptor(_target, prop) {
      if (prop in extObj) {
        return Reflect.getOwnPropertyDescriptor(extObj, prop);
      } else {
        return Reflect.getOwnPropertyDescriptor(baseObj, prop);
      }
    },
    has(_target, prop) {
      return prop in extObj || prop in baseObj;
    }
  });
}

// node_modules/@hpke/common/esm/src/algorithm.js
async function loadSubtleCrypto() {
  if (dntGlobalThis !== void 0 && globalThis.crypto !== void 0) {
    return globalThis.crypto.subtle;
  }
  try {
    const { webcrypto } = await import("crypto");
    return webcrypto.subtle;
  } catch (e) {
    throw new NotSupportedError(e);
  }
}
var NativeAlgorithm = class {
  constructor() {
    Object.defineProperty(this, "_api", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
  }
  async _setup() {
    if (this._api !== void 0) {
      return;
    }
    this._api = await loadSubtleCrypto();
  }
};

// node_modules/@hpke/common/esm/src/identifiers.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var Mode = {
  Base: 0,
  Psk: 1,
  Auth: 2,
  AuthPsk: 3
};
var KemId = {
  NotAssigned: 0,
  DhkemP256HkdfSha256: 16,
  DhkemP384HkdfSha384: 17,
  DhkemP521HkdfSha512: 18,
  DhkemSecp256k1HkdfSha256: 19,
  DhkemX25519HkdfSha256: 32,
  DhkemX448HkdfSha512: 33,
  HybridkemX25519Kyber768: 48,
  MlKem512: 64,
  MlKem768: 65,
  MlKem1024: 66,
  XWing: 25722
};
var KdfId = {
  HkdfSha256: 1,
  HkdfSha384: 2,
  HkdfSha512: 3,
  Sha3256: 4,
  Sha3384: 5,
  Sha3512: 6,
  Shake128: 16,
  Shake256: 17,
  TurboShake128: 18,
  TurboShake256: 19
};
var AeadId = {
  Aes128Gcm: 1,
  Aes256Gcm: 2,
  Chacha20Poly1305: 3,
  ExportOnly: 65535
};

// node_modules/@hpke/common/esm/src/kems/dhkem.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/src/consts.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var INPUT_LENGTH_LIMIT = 8192;
var INFO_LENGTH_LIMIT = 268435456;
var MINIMUM_PSK_LENGTH = 32;
var EMPTY = /* @__PURE__ */ new Uint8Array(0);

// node_modules/@hpke/common/esm/src/interfaces/kemInterface.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var SUITE_ID_HEADER_KEM = /* @__PURE__ */ new Uint8Array([
  75,
  69,
  77,
  0,
  0
]);

// node_modules/@hpke/common/esm/src/kdfs/hkdf.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var HPKE_VERSION = /* @__PURE__ */ new Uint8Array([
  72,
  80,
  75,
  69,
  45,
  118,
  49
]);
function toUint8Array(input) {
  return new Uint8Array(toArrayBuffer(input));
}
function toArrayBuffer(input) {
  if (input instanceof ArrayBuffer) {
    return input;
  }
  if (ArrayBuffer.isView(input)) {
    return new Uint8Array(input.buffer, input.byteOffset, input.byteLength).slice().buffer;
  }
  return new Uint8Array(input).slice().buffer;
}
var HkdfNative = class extends NativeAlgorithm {
  constructor() {
    super();
    Object.defineProperty(this, "id", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: KdfId.HkdfSha256
    });
    Object.defineProperty(this, "hashSize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 0
    });
    Object.defineProperty(this, "_suiteId", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: EMPTY
    });
    Object.defineProperty(this, "algHash", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: {
        name: "HMAC",
        hash: "SHA-256",
        length: 256
      }
    });
  }
  init(suiteId) {
    this._suiteId = suiteId;
  }
  buildLabeledIkm(label, ikm) {
    this._checkInit();
    const ret = new Uint8Array(7 + this._suiteId.byteLength + label.byteLength + ikm.byteLength);
    ret.set(HPKE_VERSION, 0);
    ret.set(this._suiteId, 7);
    ret.set(label, 7 + this._suiteId.byteLength);
    ret.set(ikm, 7 + this._suiteId.byteLength + label.byteLength);
    return ret;
  }
  buildLabeledInfo(label, info, len) {
    this._checkInit();
    const ret = new Uint8Array(9 + this._suiteId.byteLength + label.byteLength + info.byteLength);
    ret.set(new Uint8Array([0, len]), 0);
    ret.set(HPKE_VERSION, 2);
    ret.set(this._suiteId, 9);
    ret.set(label, 9 + this._suiteId.byteLength);
    ret.set(info, 9 + this._suiteId.byteLength + label.byteLength);
    return ret;
  }
  async extract(salt, ikm) {
    await this._setup();
    const saltBuf = salt.byteLength === 0 ? new ArrayBuffer(this.hashSize) : toArrayBuffer(salt);
    if (saltBuf.byteLength !== this.hashSize) {
      throw new InvalidParamError("The salt length must be the same as the hashSize");
    }
    const ikmBuf = toArrayBuffer(ikm);
    const key = await this._api.importKey("raw", saltBuf, this.algHash, false, [
      "sign"
    ]);
    return await this._api.sign("HMAC", key, ikmBuf);
  }
  async expand(prk, info, len) {
    await this._setup();
    const prkBuf = toArrayBuffer(prk);
    const key = await this._api.importKey("raw", prkBuf, this.algHash, false, [
      "sign"
    ]);
    const okm = new ArrayBuffer(len);
    const okmBytes = new Uint8Array(okm);
    let prev = EMPTY;
    const mid = toUint8Array(info);
    const tail = new Uint8Array(1);
    if (len > 255 * this.hashSize) {
      throw new Error("Entropy limit reached");
    }
    const tmp = new Uint8Array(this.hashSize + mid.length + 1);
    for (let i = 1, cur = 0; cur < okmBytes.length; i++) {
      tail[0] = i;
      tmp.set(prev, 0);
      tmp.set(mid, prev.length);
      tmp.set(tail, prev.length + mid.length);
      prev = new Uint8Array(await this._api.sign("HMAC", key, tmp.slice(0, prev.length + mid.length + 1)));
      if (okmBytes.length - cur >= prev.length) {
        okmBytes.set(prev, cur);
        cur += prev.length;
      } else {
        okmBytes.set(prev.slice(0, okmBytes.length - cur), cur);
        cur += okmBytes.length - cur;
      }
    }
    return okm;
  }
  async extractAndExpand(salt, ikm, info, len) {
    await this._setup();
    const ikmBuf = toArrayBuffer(ikm);
    const baseKey = await this._api.importKey("raw", ikmBuf, "HKDF", false, ["deriveBits"]);
    return await this._api.deriveBits({
      name: "HKDF",
      hash: this.algHash.hash,
      salt: toArrayBuffer(salt),
      info: toArrayBuffer(info)
    }, baseKey, len * 8);
  }
  async labeledExtract(salt, label, ikm) {
    return await this.extract(salt, this.buildLabeledIkm(label, ikm));
  }
  async labeledExpand(prk, label, info, len) {
    return await this.expand(prk, this.buildLabeledInfo(label, info, len), len);
  }
  _checkInit() {
    if (this._suiteId === EMPTY) {
      throw new Error("Not initialized. Call init()");
    }
  }
};
var HkdfSha256Native = class extends HkdfNative {
  constructor() {
    super(...arguments);
    Object.defineProperty(this, "id", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: KdfId.HkdfSha256
    });
    Object.defineProperty(this, "hashSize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 32
    });
    Object.defineProperty(this, "algHash", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: {
        name: "HMAC",
        hash: "SHA-256",
        length: 256
      }
    });
  }
};

// node_modules/@hpke/common/esm/src/utils/misc.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var isCryptoKeyPair = (x) => typeof x === "object" && x !== null && typeof x.privateKey === "object" && typeof x.publicKey === "object";
function i2Osp(n, w) {
  if (w <= 0) {
    throw new Error("i2Osp: too small size");
  }
  if (n >= 256 ** w) {
    throw new Error("i2Osp: too large integer");
  }
  const ret = new Uint8Array(w);
  for (let i = 0; i < w && n; i++) {
    ret[w - (i + 1)] = n % 256;
    n = Math.floor(n / 256);
  }
  return ret;
}
function concat(a, b) {
  const ret = new Uint8Array(a.length + b.length);
  ret.set(a, 0);
  ret.set(b, a.length);
  return ret;
}
function base64UrlToBytes(v) {
  const base64 = v.replace(/-/g, "+").replace(/_/g, "/");
  const byteString = atob(base64);
  const ret = new Uint8Array(byteString.length);
  for (let i = 0; i < byteString.length; i++) {
    ret[i] = byteString.charCodeAt(i);
  }
  return ret;
}
function xor(a, b) {
  if (a.byteLength !== b.byteLength) {
    throw new Error("xor: different length inputs");
  }
  const buf = new Uint8Array(a.byteLength);
  for (let i = 0; i < a.byteLength; i++) {
    buf[i] = a[i] ^ b[i];
  }
  return buf;
}

// node_modules/@hpke/common/esm/src/kems/dhkem.js
var LABEL_EAE_PRK = /* @__PURE__ */ new Uint8Array([
  101,
  97,
  101,
  95,
  112,
  114,
  107
]);
var LABEL_SHARED_SECRET = /* @__PURE__ */ new Uint8Array([
  115,
  104,
  97,
  114,
  101,
  100,
  95,
  115,
  101,
  99,
  114,
  101,
  116
]);
function concat3(a, b, c) {
  const ret = new Uint8Array(a.length + b.length + c.length);
  ret.set(a, 0);
  ret.set(b, a.length);
  ret.set(c, a.length + b.length);
  return ret;
}
var Dhkem = class {
  constructor(id, prim, kdf) {
    Object.defineProperty(this, "id", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "secretSize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 0
    });
    Object.defineProperty(this, "encSize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 0
    });
    Object.defineProperty(this, "publicKeySize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 0
    });
    Object.defineProperty(this, "privateKeySize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 0
    });
    Object.defineProperty(this, "_prim", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_kdf", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    this.id = id;
    this._prim = prim;
    this._kdf = kdf;
    const suiteId = new Uint8Array(SUITE_ID_HEADER_KEM);
    suiteId.set(i2Osp(this.id, 2), 3);
    this._kdf.init(suiteId);
  }
  async serializePublicKey(key) {
    return await this._prim.serializePublicKey(key);
  }
  async deserializePublicKey(key) {
    return await this._prim.deserializePublicKey(toArrayBuffer(key));
  }
  async serializePrivateKey(key) {
    return await this._prim.serializePrivateKey(key);
  }
  async deserializePrivateKey(key) {
    return await this._prim.deserializePrivateKey(toArrayBuffer(key));
  }
  async importKey(format, key, isPublic = true) {
    return await this._prim.importKey(format, key, isPublic);
  }
  async generateKeyPair() {
    return await this._prim.generateKeyPair();
  }
  async deriveKeyPair(ikm) {
    const rawIkm = toArrayBuffer(ikm);
    if (rawIkm.byteLength > INPUT_LENGTH_LIMIT) {
      throw new InvalidParamError("Too long ikm");
    }
    return await this._prim.deriveKeyPair(rawIkm);
  }
  async encap(params) {
    let ke;
    if (params.ekm === void 0) {
      ke = await this.generateKeyPair();
    } else if (isCryptoKeyPair(params.ekm)) {
      ke = params.ekm;
    } else {
      ke = await this.deriveKeyPair(params.ekm);
    }
    const enc = await this._prim.serializePublicKey(ke.publicKey);
    const pkrm = await this._prim.serializePublicKey(params.recipientPublicKey);
    try {
      let dh;
      if (params.senderKey === void 0) {
        dh = new Uint8Array(await this._prim.dh(ke.privateKey, params.recipientPublicKey));
      } else {
        const sks = isCryptoKeyPair(params.senderKey) ? params.senderKey.privateKey : params.senderKey;
        const dh1 = new Uint8Array(await this._prim.dh(ke.privateKey, params.recipientPublicKey));
        const dh2 = new Uint8Array(await this._prim.dh(sks, params.recipientPublicKey));
        dh = concat(dh1, dh2);
      }
      let kemContext;
      if (params.senderKey === void 0) {
        kemContext = concat(new Uint8Array(enc), new Uint8Array(pkrm));
      } else {
        const pks = isCryptoKeyPair(params.senderKey) ? params.senderKey.publicKey : await this._prim.derivePublicKey(params.senderKey);
        const pksm = await this._prim.serializePublicKey(pks);
        kemContext = concat3(new Uint8Array(enc), new Uint8Array(pkrm), new Uint8Array(pksm));
      }
      const sharedSecret = await this._generateSharedSecret(dh, kemContext);
      return {
        enc,
        sharedSecret
      };
    } catch (e) {
      throw new EncapError(e);
    }
  }
  async decap(params) {
    const enc = toArrayBuffer(params.enc);
    const pke = await this._prim.deserializePublicKey(enc);
    const skr = isCryptoKeyPair(params.recipientKey) ? params.recipientKey.privateKey : params.recipientKey;
    const pkr = isCryptoKeyPair(params.recipientKey) ? params.recipientKey.publicKey : await this._prim.derivePublicKey(params.recipientKey);
    const pkrm = await this._prim.serializePublicKey(pkr);
    try {
      let dh;
      if (params.senderPublicKey === void 0) {
        dh = new Uint8Array(await this._prim.dh(skr, pke));
      } else {
        const dh1 = new Uint8Array(await this._prim.dh(skr, pke));
        const dh2 = new Uint8Array(await this._prim.dh(skr, params.senderPublicKey));
        dh = concat(dh1, dh2);
      }
      let kemContext;
      if (params.senderPublicKey === void 0) {
        kemContext = concat(new Uint8Array(enc), new Uint8Array(pkrm));
      } else {
        const pksm = await this._prim.serializePublicKey(params.senderPublicKey);
        kemContext = new Uint8Array(enc.byteLength + pkrm.byteLength + pksm.byteLength);
        kemContext.set(new Uint8Array(enc), 0);
        kemContext.set(new Uint8Array(pkrm), enc.byteLength);
        kemContext.set(new Uint8Array(pksm), enc.byteLength + pkrm.byteLength);
      }
      return await this._generateSharedSecret(dh, kemContext);
    } catch (e) {
      throw new DecapError(e);
    }
  }
  async _generateSharedSecret(dh, kemContext) {
    const labeledIkm = this._kdf.buildLabeledIkm(LABEL_EAE_PRK, dh);
    const labeledInfo = this._kdf.buildLabeledInfo(LABEL_SHARED_SECRET, kemContext, this.secretSize);
    return await this._kdf.extractAndExpand(EMPTY, labeledIkm, labeledInfo, this.secretSize);
  }
};

// node_modules/@hpke/common/esm/src/kems/dhkemPrimitives/ec.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/src/interfaces/dhkemPrimitives.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var KEM_USAGES = ["deriveBits"];
var LABEL_DKP_PRK = /* @__PURE__ */ new Uint8Array([
  100,
  107,
  112,
  95,
  112,
  114,
  107
]);
var LABEL_SK = /* @__PURE__ */ new Uint8Array([115, 107]);

// node_modules/@hpke/common/esm/src/utils/bignum.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/src/kems/dhkemPrimitives/ec.js
var EC_P_521_PARAMS = {
  p: (1n << 521n) - 1n,
  b: 0x0051953eb9618e1c9a1f929a21a0b68540eea2da725b99b315f3b8b489918ef109e156193951ec7e937b1652c0bd3bb1bf073573df883d2c34f1ef451fd46b503f00n,
  gx: 0x00c6858e06b70404e9cd9e3ecb662395b4429c648139053fb521f828af606b4d3dbaa14b5e77efe75928fe1dc127a2ffa8de3348b3c1856a429bf97e7e31c2e5bd66n,
  gy: 0x011839296a789a3bc0045c8a5fb42c7d1bd998f54449579b446817afbd17273e662c97ee72995ef42640c550b9013fad0761353c7086a272c24088be94769fd16650n,
  coordinateSize: 66
};

// node_modules/@hpke/common/esm/src/kems/dhkemPrimitives/xCurve.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/src/xCryptoKey.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/src/kems/hybridkem.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/src/interfaces/aeadEncryptionContext.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var AEAD_USAGES = ["encrypt", "decrypt"];

// node_modules/@hpke/common/esm/src/utils/noble.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
}
function anumber(n, title = "") {
  if (!Number.isSafeInteger(n) || n < 0) {
    const prefix = title && `"${title}" `;
    throw new Error(`${prefix}expected integer >0, got ${n}`);
  }
}
function abytes(value, length, title = "") {
  const bytes = isBytes(value);
  const len = value?.length;
  const needsLen = length !== void 0;
  if (!bytes || needsLen && len !== length) {
    const prefix = title && `"${title}" `;
    const ofLen = needsLen ? ` of length ${length}` : "";
    const got = bytes ? `length=${len}` : `type=${typeof value}`;
    throw new Error(prefix + "expected Uint8Array" + ofLen + ", got " + got);
  }
  return value;
}
function aexists(instance, checkFinished = true) {
  if (instance.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (checkFinished && instance.finished) {
    throw new Error("Hash#digest() has already been called");
  }
}
function clean(...arrays) {
  for (let i = 0; i < arrays.length; i++) {
    arrays[i].fill(0);
  }
}
var _endianTestBuffer = /* @__PURE__ */ new Uint32Array([287454020]);
var _endianTestBytes = /* @__PURE__ */ new Uint8Array(_endianTestBuffer.buffer);
var isLE = _endianTestBytes[0] === 68;

// node_modules/@hpke/common/esm/src/hash/hmac.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/src/hash/hash.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function ahash(h) {
  if (typeof h !== "function" || typeof h.create !== "function") {
    throw new Error("Hash must wrapped by utils.createHasher");
  }
  anumber(h.outputLen);
  anumber(h.blockLen);
}

// node_modules/@hpke/common/esm/src/hash/hmac.js
var _HMAC = class {
  constructor(hash, key) {
    Object.defineProperty(this, "oHash", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "iHash", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "blockLen", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "outputLen", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "finished", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: false
    });
    Object.defineProperty(this, "destroyed", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: false
    });
    ahash(hash);
    abytes(key, void 0, "key");
    this.iHash = hash.create();
    if (typeof this.iHash.update !== "function") {
      throw new Error("Expected instance of class which extends utils.Hash");
    }
    this.blockLen = this.iHash.blockLen;
    this.outputLen = this.iHash.outputLen;
    const blockLen = this.blockLen;
    const pad = new Uint8Array(blockLen);
    pad.set(key.length > blockLen ? hash.create().update(key).digest() : key);
    for (let i = 0; i < pad.length; i++)
      pad[i] ^= 54;
    this.iHash.update(pad);
    this.oHash = hash.create();
    for (let i = 0; i < pad.length; i++)
      pad[i] ^= 54 ^ 92;
    this.oHash.update(pad);
    clean(pad);
  }
  update(buf) {
    aexists(this);
    this.iHash.update(buf);
    return this;
  }
  digestInto(out) {
    aexists(this);
    abytes(out, this.outputLen, "output");
    this.finished = true;
    this.iHash.digestInto(out);
    this.oHash.update(out);
    this.oHash.digestInto(out);
    this.destroy();
  }
  digest() {
    const out = new Uint8Array(this.oHash.outputLen);
    this.digestInto(out);
    return out;
  }
  _cloneInto(to) {
    to ||= Object.create(Object.getPrototypeOf(this), {});
    const { oHash, iHash, finished, destroyed, blockLen, outputLen } = this;
    to = to;
    to.finished = finished;
    to.destroyed = destroyed;
    to.blockLen = blockLen;
    to.outputLen = outputLen;
    to.oHash = oHash._cloneInto(to.oHash);
    to.iHash = iHash._cloneInto(to.iHash);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
  destroy() {
    this.destroyed = true;
    this.oHash.destroy();
    this.iHash.destroy();
  }
};
var hmac = (hash, key, message) => new _HMAC(hash, key).update(message).digest();
hmac.create = (hash, key) => new _HMAC(hash, key);

// node_modules/@hpke/common/esm/src/hash/sha2.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/src/hash/md.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/src/hash/u64.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var U32_MASK64 = 0xffffffffn;
var _32n = 32n;
function fromBig(n, le = false) {
  if (le) {
    return { h: Number(n & U32_MASK64), l: Number(n >> _32n & U32_MASK64) };
  }
  return {
    h: Number(n >> _32n & U32_MASK64) | 0,
    l: Number(n & U32_MASK64) | 0
  };
}
function split(lst, le = false) {
  const len = lst.length;
  const Ah = new Uint32Array(len);
  const Al = new Uint32Array(len);
  for (let i = 0; i < len; i++) {
    const { h, l } = fromBig(lst[i], le);
    [Ah[i], Al[i]] = [h, l];
  }
  return [Ah, Al];
}

// node_modules/@hpke/common/esm/src/hash/sha3.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var _0n = 0n;
var _1n = 1n;
var _2n = 2n;
var _7n = 7n;
var _256n = 256n;
var _0x71n = 0x71n;
var SHA3_PI = [];
var SHA3_ROTL = [];
var _SHA3_IOTA = [];
for (let round = 0, R = _1n, x = 1, y = 0; round < 24; round++) {
  [x, y] = [y, (2 * x + 3 * y) % 5];
  SHA3_PI.push(2 * (5 * y + x));
  SHA3_ROTL.push((round + 1) * (round + 2) / 2 % 64);
  let t2 = _0n;
  for (let j = 0; j < 7; j++) {
    R = (R << _1n ^ (R >> _7n) * _0x71n) % _256n;
    if (R & _2n)
      t2 ^= _1n << (_1n << BigInt(j)) - _1n;
  }
  _SHA3_IOTA.push(t2);
}
var IOTAS = split(_SHA3_IOTA, true);
var SHA3_IOTA_H = IOTAS[0];
var SHA3_IOTA_L = IOTAS[1];

// node_modules/@hpke/common/esm/src/curve/modular.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/src/curve/montgomery.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/common/esm/src/curve/curve.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/core/esm/src/aeads/aesGcm.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var AesGcmContext = class extends NativeAlgorithm {
  constructor(key) {
    super();
    Object.defineProperty(this, "_rawKey", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_key", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    this._rawKey = toArrayBuffer(key);
  }
  async seal(iv, data, aad) {
    await this._setupKey();
    const alg = {
      name: "AES-GCM",
      iv: toArrayBuffer(iv),
      additionalData: toArrayBuffer(aad)
    };
    const ct = await this._api.encrypt(alg, this._key, toArrayBuffer(data));
    return ct;
  }
  async open(iv, data, aad) {
    await this._setupKey();
    const alg = {
      name: "AES-GCM",
      iv: toArrayBuffer(iv),
      additionalData: toArrayBuffer(aad)
    };
    const pt = await this._api.decrypt(alg, this._key, toArrayBuffer(data));
    return pt;
  }
  async _setupKey() {
    if (this._key !== void 0) {
      return;
    }
    await this._setup();
    const key = await this._importKey(this._rawKey);
    new Uint8Array(this._rawKey).fill(0);
    this._key = key;
    return;
  }
  async _importKey(key) {
    return await this._api.importKey("raw", key, { name: "AES-GCM" }, true, AEAD_USAGES);
  }
};
var Aes128Gcm = class {
  constructor() {
    Object.defineProperty(this, "id", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: AeadId.Aes128Gcm
    });
    Object.defineProperty(this, "keySize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 16
    });
    Object.defineProperty(this, "nonceSize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 12
    });
    Object.defineProperty(this, "tagSize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 16
    });
  }
  createEncryptionContext(key) {
    return new AesGcmContext(key);
  }
};
var Aes256Gcm = class extends Aes128Gcm {
  constructor() {
    super(...arguments);
    Object.defineProperty(this, "id", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: AeadId.Aes256Gcm
    });
    Object.defineProperty(this, "keySize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 32
    });
    Object.defineProperty(this, "nonceSize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 12
    });
    Object.defineProperty(this, "tagSize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 16
    });
  }
};

// node_modules/@hpke/core/esm/src/aeads/exportOnly.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/core/esm/src/native.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/core/esm/src/cipherSuiteNative.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/core/esm/src/exporterContext.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/core/esm/src/utils/emitNotSupported.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function emitNotSupported() {
  return new Promise((_resolve, reject) => {
    reject(new NotSupportedError("Not supported"));
  });
}

// node_modules/@hpke/core/esm/src/exporterContext.js
var LABEL_SEC = new Uint8Array([115, 101, 99]);
var ExporterContextImpl = class {
  constructor(api, kdf, exporterSecret) {
    Object.defineProperty(this, "_api", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "exporterSecret", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_kdf", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    this._api = api;
    this._kdf = kdf;
    this.exporterSecret = exporterSecret;
  }
  async seal(_data, _aad) {
    return await emitNotSupported();
  }
  async open(_data, _aad) {
    return await emitNotSupported();
  }
  async export(exporterContext, len) {
    const rawExporterContext = toArrayBuffer(exporterContext);
    if (rawExporterContext.byteLength > INPUT_LENGTH_LIMIT) {
      throw new InvalidParamError("Too long exporter context");
    }
    try {
      return await this._kdf.labeledExpand(this.exporterSecret, LABEL_SEC, new Uint8Array(rawExporterContext), len);
    } catch (e) {
      throw new ExportError(e);
    }
  }
};
var RecipientExporterContextImpl = class extends ExporterContextImpl {
};
var SenderExporterContextImpl = class extends ExporterContextImpl {
  constructor(api, kdf, exporterSecret, enc) {
    super(api, kdf, exporterSecret);
    Object.defineProperty(this, "enc", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    this.enc = enc;
    return;
  }
};

// node_modules/@hpke/core/esm/src/recipientContext.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/core/esm/src/encryptionContext.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var EncryptionContextImpl = class extends ExporterContextImpl {
  constructor(api, kdf, params) {
    super(api, kdf, params.exporterSecret);
    Object.defineProperty(this, "_aead", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_nK", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_nN", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_nT", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_ctx", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    if (params.key === void 0 || params.baseNonce === void 0 || params.seq === void 0) {
      throw new Error("Required parameters are missing");
    }
    this._aead = params.aead;
    this._nK = this._aead.keySize;
    this._nN = this._aead.nonceSize;
    this._nT = this._aead.tagSize;
    const key = this._aead.createEncryptionContext(params.key);
    this._ctx = {
      key,
      baseNonce: params.baseNonce,
      seq: params.seq
    };
  }
  computeNonce(k) {
    const seqBytes = i2Osp(k.seq, k.baseNonce.byteLength);
    return xor(k.baseNonce, seqBytes).buffer;
  }
  incrementSeq(k) {
    if (k.seq > Number.MAX_SAFE_INTEGER) {
      throw new MessageLimitReachedError("Message limit reached");
    }
    k.seq += 1;
    return;
  }
};

// node_modules/@hpke/core/esm/src/mutex.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var __classPrivateFieldGet = function(receiver, state, kind, f) {
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = function(receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
};
var _Mutex_locked;
var Mutex = class {
  constructor() {
    _Mutex_locked.set(this, Promise.resolve());
  }
  async lock() {
    let releaseLock;
    const nextLock = new Promise((resolve) => {
      releaseLock = resolve;
    });
    const previousLock = __classPrivateFieldGet(this, _Mutex_locked, "f");
    __classPrivateFieldSet(this, _Mutex_locked, nextLock, "f");
    await previousLock;
    return releaseLock;
  }
};
_Mutex_locked = /* @__PURE__ */ new WeakMap();

// node_modules/@hpke/core/esm/src/recipientContext.js
var __classPrivateFieldGet2 = function(receiver, state, kind, f) {
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet2 = function(receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
};
var _RecipientContextImpl_mutex;
var RecipientContextImpl = class extends EncryptionContextImpl {
  constructor() {
    super(...arguments);
    _RecipientContextImpl_mutex.set(this, void 0);
  }
  async open(data, aad = EMPTY.buffer) {
    __classPrivateFieldSet2(this, _RecipientContextImpl_mutex, __classPrivateFieldGet2(this, _RecipientContextImpl_mutex, "f") ?? new Mutex(), "f");
    const release = await __classPrivateFieldGet2(this, _RecipientContextImpl_mutex, "f").lock();
    let pt;
    try {
      pt = await this._ctx.key.open(this.computeNonce(this._ctx), toArrayBuffer(data), toArrayBuffer(aad));
    } catch (e) {
      throw new OpenError(e);
    } finally {
      release();
    }
    this.incrementSeq(this._ctx);
    return pt;
  }
};
_RecipientContextImpl_mutex = /* @__PURE__ */ new WeakMap();

// node_modules/@hpke/core/esm/src/senderContext.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var __classPrivateFieldGet3 = function(receiver, state, kind, f) {
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet3 = function(receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
};
var _SenderContextImpl_mutex;
var SenderContextImpl = class extends EncryptionContextImpl {
  constructor(api, kdf, params, enc) {
    super(api, kdf, params);
    Object.defineProperty(this, "enc", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    _SenderContextImpl_mutex.set(this, void 0);
    this.enc = enc;
  }
  async seal(data, aad = EMPTY.buffer) {
    __classPrivateFieldSet3(this, _SenderContextImpl_mutex, __classPrivateFieldGet3(this, _SenderContextImpl_mutex, "f") ?? new Mutex(), "f");
    const release = await __classPrivateFieldGet3(this, _SenderContextImpl_mutex, "f").lock();
    let ct;
    try {
      ct = await this._ctx.key.seal(this.computeNonce(this._ctx), toArrayBuffer(data), toArrayBuffer(aad));
    } catch (e) {
      throw new SealError(e);
    } finally {
      release();
    }
    this.incrementSeq(this._ctx);
    return ct;
  }
};
_SenderContextImpl_mutex = /* @__PURE__ */ new WeakMap();

// node_modules/@hpke/core/esm/src/cipherSuiteNative.js
var LABEL_BASE_NONCE = new Uint8Array([
  98,
  97,
  115,
  101,
  95,
  110,
  111,
  110,
  99,
  101
]);
var LABEL_EXP = new Uint8Array([101, 120, 112]);
var LABEL_INFO_HASH = new Uint8Array([
  105,
  110,
  102,
  111,
  95,
  104,
  97,
  115,
  104
]);
var LABEL_KEY = new Uint8Array([107, 101, 121]);
var LABEL_PSK_ID_HASH = new Uint8Array([
  112,
  115,
  107,
  95,
  105,
  100,
  95,
  104,
  97,
  115,
  104
]);
var LABEL_SECRET = new Uint8Array([115, 101, 99, 114, 101, 116]);
var SUITE_ID_HEADER_HPKE = new Uint8Array([
  72,
  80,
  75,
  69,
  0,
  0,
  0,
  0,
  0,
  0
]);
var CipherSuiteNative = class extends NativeAlgorithm {
  /**
   * @param params A set of parameters for building a cipher suite.
   *
   * If the error occurred, throws {@link InvalidParamError}.
   *
   * @throws {@link InvalidParamError}
   */
  constructor(params) {
    super();
    Object.defineProperty(this, "_kem", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_kdf", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_aead", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_suiteId", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    if (typeof params.kem === "number") {
      throw new InvalidParamError("KemId cannot be used");
    }
    this._kem = params.kem;
    if (typeof params.kdf === "number") {
      throw new InvalidParamError("KdfId cannot be used");
    }
    this._kdf = params.kdf;
    if (typeof params.aead === "number") {
      throw new InvalidParamError("AeadId cannot be used");
    }
    this._aead = params.aead;
    this._suiteId = new Uint8Array(SUITE_ID_HEADER_HPKE);
    this._suiteId.set(i2Osp(this._kem.id, 2), 4);
    this._suiteId.set(i2Osp(this._kdf.id, 2), 6);
    this._suiteId.set(i2Osp(this._aead.id, 2), 8);
    this._kdf.init(this._suiteId);
  }
  /**
   * Gets the KEM context of the ciphersuite.
   */
  get kem() {
    return this._kem;
  }
  /**
   * Gets the KDF context of the ciphersuite.
   */
  get kdf() {
    return this._kdf;
  }
  /**
   * Gets the AEAD context of the ciphersuite.
   */
  get aead() {
    return this._aead;
  }
  /**
   * Creates an encryption context for a sender.
   *
   * If the error occurred, throws {@link DecapError} | {@link ValidationError}.
   *
   * @param params A set of parameters for the sender encryption context.
   * @returns A sender encryption context.
   * @throws {@link EncapError}, {@link ValidationError}
   */
  async createSenderContext(params) {
    this._validateInputLength(params);
    await this._setup();
    const dh = await this._kem.encap(params);
    let mode;
    if (params.psk !== void 0) {
      mode = params.senderKey !== void 0 ? Mode.AuthPsk : Mode.Psk;
    } else {
      mode = params.senderKey !== void 0 ? Mode.Auth : Mode.Base;
    }
    return await this._keyScheduleS(mode, dh.sharedSecret, dh.enc, params);
  }
  /**
   * Creates an encryption context for a recipient.
   *
   * If the error occurred, throws {@link DecapError}
   * | {@link DeserializeError} | {@link ValidationError}.
   *
   * @param params A set of parameters for the recipient encryption context.
   * @returns A recipient encryption context.
   * @throws {@link DecapError}, {@link DeserializeError}, {@link ValidationError}
   */
  async createRecipientContext(params) {
    this._validateInputLength(params);
    await this._setup();
    const sharedSecret = await this._kem.decap(params);
    let mode;
    if (params.psk !== void 0) {
      mode = params.senderPublicKey !== void 0 ? Mode.AuthPsk : Mode.Psk;
    } else {
      mode = params.senderPublicKey !== void 0 ? Mode.Auth : Mode.Base;
    }
    return await this._keyScheduleR(mode, sharedSecret, params);
  }
  /**
   * Encrypts a message to a recipient.
   *
   * If the error occurred, throws `EncapError` | `MessageLimitReachedError` | `SealError` | `ValidationError`.
   *
   * @param params A set of parameters for building a sender encryption context.
   * @param pt A plain text as bytes to be encrypted.
   * @param aad Additional authenticated data as bytes fed by an application.
   * @returns A cipher text and an encapsulated key as bytes.
   * @throws {@link EncapError}, {@link MessageLimitReachedError}, {@link SealError}, {@link ValidationError}
   */
  async seal(params, pt, aad = EMPTY.buffer) {
    const ctx = await this.createSenderContext(params);
    return {
      ct: await ctx.seal(pt, aad),
      enc: ctx.enc
    };
  }
  /**
   * Decrypts a message from a sender.
   *
   * If the error occurred, throws `DecapError` | `DeserializeError` | `OpenError` | `ValidationError`.
   *
   * @param params A set of parameters for building a recipient encryption context.
   * @param ct An encrypted text as bytes to be decrypted.
   * @param aad Additional authenticated data as bytes fed by an application.
   * @returns A decrypted plain text as bytes.
   * @throws {@link DecapError}, {@link DeserializeError}, {@link OpenError}, {@link ValidationError}
   */
  async open(params, ct, aad = EMPTY.buffer) {
    const ctx = await this.createRecipientContext(params);
    return await ctx.open(ct, aad);
  }
  // private verifyPskInputs(mode: Mode, params: KeyScheduleParams) {
  //   const gotPsk = (params.psk !== undefined);
  //   const gotPskId = (params.psk !== undefined && params.psk.id.byteLength > 0);
  //   if (gotPsk !== gotPskId) {
  //     throw new Error('Inconsistent PSK inputs');
  //   }
  //   if (gotPsk && (mode === Mode.Base || mode === Mode.Auth)) {
  //     throw new Error('PSK input provided when not needed');
  //   }
  //   if (!gotPsk && (mode === Mode.Psk || mode === Mode.AuthPsk)) {
  //     throw new Error('Missing required PSK input');
  //   }
  //   return;
  // }
  async _keySchedule(mode, sharedSecret, params) {
    const pskId = params.psk === void 0 ? EMPTY : toUint8Array(params.psk.id);
    const pskIdHash = await this._kdf.labeledExtract(EMPTY, LABEL_PSK_ID_HASH, pskId);
    const info = params.info === void 0 ? EMPTY : toUint8Array(params.info);
    const infoHash = await this._kdf.labeledExtract(EMPTY, LABEL_INFO_HASH, info);
    const keyScheduleContext = new Uint8Array(1 + pskIdHash.byteLength + infoHash.byteLength);
    keyScheduleContext.set(new Uint8Array([mode]), 0);
    keyScheduleContext.set(new Uint8Array(pskIdHash), 1);
    keyScheduleContext.set(new Uint8Array(infoHash), 1 + pskIdHash.byteLength);
    const psk = params.psk === void 0 ? EMPTY : toUint8Array(params.psk.key);
    const ikm = this._kdf.buildLabeledIkm(LABEL_SECRET, psk);
    const exporterSecretInfo = this._kdf.buildLabeledInfo(LABEL_EXP, keyScheduleContext, this._kdf.hashSize);
    const exporterSecret = await this._kdf.extractAndExpand(sharedSecret, ikm, exporterSecretInfo, this._kdf.hashSize);
    if (this._aead.id === AeadId.ExportOnly) {
      return { aead: this._aead, exporterSecret };
    }
    const keyInfo = this._kdf.buildLabeledInfo(LABEL_KEY, keyScheduleContext, this._aead.keySize);
    const key = await this._kdf.extractAndExpand(sharedSecret, ikm, keyInfo, this._aead.keySize);
    const baseNonceInfo = this._kdf.buildLabeledInfo(LABEL_BASE_NONCE, keyScheduleContext, this._aead.nonceSize);
    const baseNonce = await this._kdf.extractAndExpand(sharedSecret, ikm, baseNonceInfo, this._aead.nonceSize);
    return {
      aead: this._aead,
      exporterSecret,
      key,
      baseNonce: new Uint8Array(baseNonce),
      seq: 0
    };
  }
  async _keyScheduleS(mode, sharedSecret, enc, params) {
    const res = await this._keySchedule(mode, sharedSecret, params);
    if (res.key === void 0) {
      return new SenderExporterContextImpl(this._api, this._kdf, res.exporterSecret, enc);
    }
    return new SenderContextImpl(this._api, this._kdf, res, enc);
  }
  async _keyScheduleR(mode, sharedSecret, params) {
    const res = await this._keySchedule(mode, sharedSecret, params);
    if (res.key === void 0) {
      return new RecipientExporterContextImpl(this._api, this._kdf, res.exporterSecret);
    }
    return new RecipientContextImpl(this._api, this._kdf, res);
  }
  _validateInputLength(params) {
    if (params.info !== void 0 && params.info.byteLength > INFO_LENGTH_LIMIT) {
      throw new InvalidParamError("Too long info");
    }
    if (params.psk !== void 0) {
      if (params.psk.key.byteLength < MINIMUM_PSK_LENGTH) {
        throw new InvalidParamError(`PSK must have at least ${MINIMUM_PSK_LENGTH} bytes`);
      }
      if (params.psk.key.byteLength > INPUT_LENGTH_LIMIT) {
        throw new InvalidParamError("Too long psk.key");
      }
      if (params.psk.id.byteLength > INPUT_LENGTH_LIMIT) {
        throw new InvalidParamError("Too long psk.id");
      }
    }
    return;
  }
};

// node_modules/@hpke/core/esm/src/kems/dhkemNative.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/core/esm/src/native.js
var CipherSuite = class extends CipherSuiteNative {
};
var HkdfSha256 = class extends HkdfSha256Native {
};

// node_modules/@hpke/core/esm/src/kems/dhkemX25519.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/core/esm/src/kems/dhkemPrimitives/x25519.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var ALG_NAME = "X25519";
var PKCS8_ALG_ID_X25519 = new Uint8Array([
  48,
  46,
  2,
  1,
  0,
  48,
  5,
  6,
  3,
  43,
  101,
  110,
  4,
  34,
  4,
  32
]);
var BASE_POINT_X25519 = /* @__PURE__ */ (() => {
  const p = new Uint8Array(32);
  p[0] = 9;
  return p;
})();
var X25519 = class extends NativeAlgorithm {
  constructor(hkdf) {
    super();
    Object.defineProperty(this, "_hkdf", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_alg", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_nPk", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_nSk", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_nDh", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    Object.defineProperty(this, "_pkcs8AlgId", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: void 0
    });
    this._alg = { name: ALG_NAME };
    this._hkdf = hkdf;
    this._nPk = 32;
    this._nSk = 32;
    this._nDh = 32;
    this._pkcs8AlgId = PKCS8_ALG_ID_X25519;
  }
  async serializePublicKey(key) {
    await this._setup();
    try {
      return await this._api.exportKey("raw", key);
    } catch (e) {
      throw new SerializeError(e);
    }
  }
  async deserializePublicKey(key) {
    await this._setup();
    try {
      return await this._importRawKey(toArrayBuffer(key), true);
    } catch (e) {
      throw new DeserializeError(e);
    }
  }
  async serializePrivateKey(key) {
    await this._setup();
    try {
      const jwk = await this._api.exportKey("jwk", key);
      if (!("d" in jwk)) {
        throw new Error("Not private key");
      }
      return base64UrlToBytes(jwk["d"]).buffer;
    } catch (e) {
      throw new SerializeError(e);
    }
  }
  async deserializePrivateKey(key) {
    await this._setup();
    try {
      return await this._importRawKey(toArrayBuffer(key), false);
    } catch (e) {
      throw new DeserializeError(e);
    }
  }
  async importKey(format, key, isPublic) {
    await this._setup();
    try {
      if (format === "raw") {
        return await this._importRawKey(key, isPublic);
      }
      if (key instanceof ArrayBuffer) {
        throw new Error("Invalid jwk key format");
      }
      return await this._importJWK(key, isPublic);
    } catch (e) {
      throw new DeserializeError(e);
    }
  }
  async generateKeyPair() {
    await this._setup();
    try {
      return await this._api.generateKey(ALG_NAME, true, KEM_USAGES);
    } catch (e) {
      throw new NotSupportedError(e);
    }
  }
  async deriveKeyPair(ikm) {
    await this._setup();
    try {
      const rawIkm = toArrayBuffer(ikm);
      const dkpPrk = await this._hkdf.labeledExtract(EMPTY, LABEL_DKP_PRK, new Uint8Array(rawIkm));
      const rawSk = await this._hkdf.labeledExpand(dkpPrk, LABEL_SK, EMPTY, this._nSk);
      const rawSkBytes = new Uint8Array(rawSk);
      const sk = await this._deserializePkcs8Key(rawSkBytes);
      rawSkBytes.fill(0);
      return {
        privateKey: sk,
        publicKey: await this.derivePublicKey(sk)
      };
    } catch (e) {
      throw new DeriveKeyPairError(e);
    }
  }
  async derivePublicKey(key) {
    await this._setup();
    try {
      const jwk = await this._api.exportKey("jwk", key);
      delete jwk["d"];
      delete jwk["key_ops"];
      return await this._api.importKey("jwk", jwk, this._alg, true, []);
    } catch {
      try {
        const bp = await this._api.importKey("raw", BASE_POINT_X25519.buffer, this._alg, true, []);
        const bits = await this._api.deriveBits({
          name: ALG_NAME,
          public: bp
        }, key, this._nPk * 8);
        return await this._api.importKey("raw", bits, this._alg, true, []);
      } catch (e) {
        throw new DeserializeError(e);
      }
    }
  }
  async dh(sk, pk) {
    await this._setup();
    try {
      const bits = await this._api.deriveBits({
        name: ALG_NAME,
        public: pk
      }, sk, this._nDh * 8);
      return bits;
    } catch (e) {
      throw new SerializeError(e);
    }
  }
  async _importRawKey(key, isPublic) {
    if (isPublic && key.byteLength !== this._nPk) {
      throw new Error("Invalid public key for the ciphersuite");
    }
    if (!isPublic && key.byteLength !== this._nSk) {
      throw new Error("Invalid private key for the ciphersuite");
    }
    if (isPublic) {
      return await this._api.importKey("raw", key, this._alg, true, []);
    }
    return await this._deserializePkcs8Key(new Uint8Array(key));
  }
  async _importJWK(key, isPublic) {
    if (typeof key.kty === "undefined" || key.kty !== "OKP") {
      throw new Error(`Invalid kty: ${key.crv}`);
    }
    if (typeof key.crv === "undefined" || key.crv !== ALG_NAME) {
      throw new Error(`Invalid crv: ${key.crv}`);
    }
    if (isPublic) {
      if (typeof key.d !== "undefined") {
        throw new Error("Invalid key: `d` should not be set");
      }
      return await this._api.importKey("jwk", key, this._alg, true, []);
    }
    if (typeof key.d === "undefined") {
      throw new Error("Invalid key: `d` not found");
    }
    return await this._api.importKey("jwk", key, this._alg, true, KEM_USAGES);
  }
  async _deserializePkcs8Key(k) {
    const pkcs8Key = new Uint8Array(this._pkcs8AlgId.length + k.length);
    pkcs8Key.set(this._pkcs8AlgId, 0);
    pkcs8Key.set(k, this._pkcs8AlgId.length);
    return await this._api.importKey("pkcs8", pkcs8Key, this._alg, true, KEM_USAGES);
  }
};

// node_modules/@hpke/core/esm/src/kems/dhkemX25519.js
var DhkemX25519HkdfSha256 = class extends Dhkem {
  constructor() {
    const kdf = new HkdfSha256Native();
    super(KemId.DhkemX25519HkdfSha256, new X25519(kdf), kdf);
    Object.defineProperty(this, "id", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: KemId.DhkemX25519HkdfSha256
    });
    Object.defineProperty(this, "secretSize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 32
    });
    Object.defineProperty(this, "encSize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 32
    });
    Object.defineProperty(this, "publicKeySize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 32
    });
    Object.defineProperty(this, "privateKeySize", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: 32
    });
  }
};

// node_modules/@hpke/core/esm/src/kems/dhkemX448.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// node_modules/@hpke/core/esm/src/kems/dhkemPrimitives/x448.js
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var PKCS8_ALG_ID_X448 = new Uint8Array([
  48,
  70,
  2,
  1,
  0,
  48,
  5,
  6,
  3,
  43,
  101,
  111,
  4,
  58,
  4,
  56
]);

// src/background/gateway-crypto.ts
var MAX_BASE64URL_CIPHERTEXT_LENGTH = Math.ceil((MAX_GATEWAY_PLAINTEXT_BYTES + 16) / 3) * 4;
function toArrayBuffer2(bytes) {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}
function assertToken(value, path, min = 16, max = 128) {
  if (value.length < min || value.length > max || !/^[A-Za-z0-9._-]+$/.test(value)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path });
  }
}
function normalizeRecipientJwk(recipient) {
  const jwk = recipient.publicJwk;
  if (!recipient.keyId) {
    throw new GatewayPayloadError("GATEWAY_UNCONFIGURED", { reason: "missing-recipient-key-id" });
  }
  assertToken(recipient.keyId, "$.recipient.keyId", 1, 128);
  if (jwk.kty !== "OKP" || jwk.crv !== "X25519" || typeof jwk.x !== "string" || jwk.y !== void 0 || jwk.d !== void 0) {
    throw new GatewayPayloadError("INVALID_KEY", { reason: "invalid-hpke-recipient-key" });
  }
  if (!/^[A-Za-z0-9_-]{43}$/.test(jwk.x)) {
    throw new GatewayPayloadError("INVALID_KEY", { reason: "invalid-hpke-recipient-coordinate" });
  }
  return { kty: "OKP", crv: "X25519", x: jwk.x, ext: true };
}
function assertOperationHasDeviceId(operation, deviceId) {
  if (operation === "device.pair") {
    if (deviceId !== void 0) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.deviceId" });
    }
    return;
  }
  if (!deviceId) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.deviceId" });
  }
  assertToken(deviceId, "$.deviceId");
}
function getPayloadBinding(payload, operation) {
  if (typeof payload !== "object" || payload === null || !("kind" in payload)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.kind" });
  }
  const record = payload;
  const binding = GATEWAY_OPERATION_BINDINGS[operation];
  if (record["kind"] !== binding.payloadSchema) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.kind" });
  }
  if (operation === "portfolio.sync") {
    if (typeof record["syncRunId"] !== "string" || !/^[A-Za-z0-9_-]{22,86}$/.test(record["syncRunId"]) || !Number.isSafeInteger(record["chunkIndex"]) || !Number.isSafeInteger(record["chunkCount"]) || record["chunkIndex"] < 0 || record["chunkCount"] < 1 || record["chunkCount"] > MAX_GATEWAY_CHUNKS_PER_RUN || record["chunkIndex"] >= record["chunkCount"]) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-sync-binding" });
    }
    return {
      payloadSchema: binding.payloadSchema,
      syncRunId: record["syncRunId"],
      chunkIndex: record["chunkIndex"],
      chunkCount: record["chunkCount"]
    };
  }
  if (operation === "device.pair") {
    const device = typeof record["device"] === "object" && record["device"] !== null ? record["device"] : null;
    if (!device || typeof device["deviceKeyId"] !== "string") {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.device.deviceKeyId" });
    }
    return { payloadSchema: binding.payloadSchema, pairDeviceKeyId: device["deviceKeyId"] };
  }
  return { payloadSchema: binding.payloadSchema };
}
function assertExtensionIdentity(extensionId, extensionVersion) {
  if (!/^[a-p]{32}$/.test(extensionId)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.extensionId" });
  }
  if (!/^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*))?$/.test(extensionVersion)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.extensionVersion" });
  }
}
async function sealGatewayPayload(payload, options, dependencies) {
  if (!options.recipient) {
    throw new GatewayPayloadError("GATEWAY_UNCONFIGURED", { reason: "missing-recipient-key" });
  }
  assertSafeGatewayPayload(payload);
  const payloadBinding = getPayloadBinding(payload, options.operation);
  assertOperationHasDeviceId(options.operation, options.deviceId);
  assertExtensionIdentity(options.extensionId, options.extensionVersion);
  const plaintext = utf8Bytes(canonicalJson(payload));
  if (plaintext.byteLength > MAX_GATEWAY_PLAINTEXT_BYTES) {
    throw new GatewayPayloadError("PAYLOAD_TOO_LARGE", { bytes: plaintext.byteLength });
  }
  const identity = await dependencies.deviceKeys.getOrCreateIdentity();
  if (payloadBinding.pairDeviceKeyId !== void 0 && payloadBinding.pairDeviceKeyId !== identity.deviceKeyId) {
    throw new GatewayPayloadError("INVALID_KEY", { reason: "pair-device-key-mismatch" });
  }
  const now = options.issuedAt ?? Math.floor((dependencies.now?.() ?? Date.now()) / 1e3);
  const ttlSeconds = options.ttlSeconds ?? DEFAULT_GATEWAY_TTL_SECONDS;
  if (!Number.isSafeInteger(now) || now <= 0 || !Number.isSafeInteger(ttlSeconds) || ttlSeconds < 30 || ttlSeconds > MAX_GATEWAY_TTL_SECONDS) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-envelope-time" });
  }
  const randomId = dependencies.randomId ?? createRandomId;
  const requestId = options.requestId ?? randomId();
  const idempotencyKey = options.idempotencyKey ?? randomId();
  const nonce = randomId();
  assertToken(requestId, "$.requestId");
  assertToken(idempotencyKey, "$.idempotencyKey");
  assertToken(nonce, "$.nonce");
  if ((/* @__PURE__ */ new Set([requestId, idempotencyKey, nonce])).size !== 3) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "non-unique-replay-identifiers" });
  }
  const recipientJwk = normalizeRecipientJwk(options.recipient);
  const payloadSha256 = await sha256Base64Url(plaintext);
  const operationBinding = GATEWAY_OPERATION_BINDINGS[options.operation];
  const deviceIdHash = options.deviceId ? await sha256Base64Url(utf8Bytes(options.deviceId)) : void 0;
  const protectedMetadata = {
    version: GATEWAY_PROTOCOL_VERSION,
    suite: GATEWAY_HPKE_SUITE,
    operation: options.operation,
    httpMethod: operationBinding.httpMethod,
    httpPath: operationBinding.httpPath,
    extensionId: options.extensionId,
    extensionVersion: options.extensionVersion,
    payloadSchema: payloadBinding.payloadSchema,
    recipientKeyId: options.recipient.keyId,
    deviceKeyId: identity.deviceKeyId,
    ...deviceIdHash ? { deviceIdHash } : {},
    ...payloadBinding.syncRunId ? { syncRunId: payloadBinding.syncRunId } : {},
    ...payloadBinding.chunkIndex !== void 0 ? { chunkIndex: payloadBinding.chunkIndex } : {},
    ...payloadBinding.chunkCount !== void 0 ? { chunkCount: payloadBinding.chunkCount } : {},
    requestId,
    idempotencyKey,
    nonce,
    issuedAt: now,
    expiresAt: now + ttlSeconds,
    plaintextBytes: plaintext.byteLength,
    payloadSha256
  };
  const aad = utf8Bytes(canonicalJson(protectedMetadata));
  const suite = new CipherSuite({
    kem: new DhkemX25519HkdfSha256(),
    kdf: new HkdfSha256(),
    aead: new Aes256Gcm()
  });
  const recipientPublicKey = await suite.kem.importKey("jwk", recipientJwk, true);
  const sender = await suite.createSenderContext({
    recipientPublicKey,
    info: toArrayBuffer2(utf8Bytes(GATEWAY_HPKE_INFO))
  });
  const ciphertextBytes = await sender.seal(toArrayBuffer2(plaintext), toArrayBuffer2(aad));
  const encapsulatedKey = base64UrlEncode(sender.enc);
  const ciphertext = base64UrlEncode(ciphertextBytes);
  const proofInput = utf8Bytes(canonicalStringify({
    domain: "csboard.gateway.proof.v1",
    protected: protectedMetadata,
    encapsulatedKey,
    ciphertext
  }));
  const proof = await dependencies.deviceKeys.sign(proofInput);
  if (proof.deviceKeyId !== identity.deviceKeyId) {
    throw new GatewayPayloadError("INVALID_KEY", { reason: "device-key-changed-during-seal" });
  }
  const envelope = {
    version: GATEWAY_PROTOCOL_VERSION,
    protected: protectedMetadata,
    encapsulatedKey,
    ciphertext,
    proof: {
      algorithm: GATEWAY_SIGNATURE_ALGORITHM,
      deviceKeyId: proof.deviceKeyId,
      signature: proof.signature
    }
  };
  assertGatewayEncryptedEnvelope(envelope);
  if (utf8Bytes(JSON.stringify(envelope)).byteLength > MAX_GATEWAY_SERIALIZED_BODY_BYTES) {
    throw new GatewayPayloadError("PAYLOAD_TOO_LARGE", { reason: "encrypted-body-too-large" });
  }
  return envelope;
}
function assertGatewayEncryptedEnvelope(envelope) {
  const hasExactKeys2 = (value, expected) => {
    const actual = Object.keys(value).sort();
    const wanted = [...expected].sort();
    return actual.length === wanted.length && actual.every((key, index) => key === wanted[index]);
  };
  const protectedKeys = [
    "version",
    "suite",
    "operation",
    "httpMethod",
    "httpPath",
    "extensionId",
    "extensionVersion",
    "payloadSchema",
    "recipientKeyId",
    "deviceKeyId",
    ...envelope.protected.deviceIdHash === void 0 ? [] : ["deviceIdHash"],
    ...envelope.protected.syncRunId === void 0 ? [] : ["syncRunId"],
    ...envelope.protected.chunkIndex === void 0 ? [] : ["chunkIndex"],
    ...envelope.protected.chunkCount === void 0 ? [] : ["chunkCount"],
    "requestId",
    "idempotencyKey",
    "nonce",
    "issuedAt",
    "expiresAt",
    "plaintextBytes",
    "payloadSha256"
  ];
  if (!hasExactKeys2(envelope, ["version", "protected", "encapsulatedKey", "ciphertext", "proof"]) || !hasExactKeys2(envelope.protected, protectedKeys) || !hasExactKeys2(envelope.proof, ["algorithm", "deviceKeyId", "signature"])) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "unexpected-envelope-field" });
  }
  assertSafeGatewayPayload(envelope.protected);
  assertSafeGatewayPayload(envelope.proof);
  if (envelope.version !== GATEWAY_PROTOCOL_VERSION || envelope.protected.version !== GATEWAY_PROTOCOL_VERSION || envelope.protected.suite !== GATEWAY_HPKE_SUITE || envelope.proof.algorithm !== GATEWAY_SIGNATURE_ALGORITHM || envelope.proof.deviceKeyId !== envelope.protected.deviceKeyId) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-envelope-header" });
  }
  if (!["device.pair", "device.unpair", "portfolio.sync"].includes(envelope.protected.operation)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-operation" });
  }
  const operationBinding = GATEWAY_OPERATION_BINDINGS[envelope.protected.operation];
  if (envelope.protected.httpMethod !== operationBinding.httpMethod || envelope.protected.httpPath !== operationBinding.httpPath || envelope.protected.payloadSchema !== operationBinding.payloadSchema) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-http-binding" });
  }
  assertExtensionIdentity(
    envelope.protected.extensionId,
    envelope.protected.extensionVersion
  );
  if (!/^[A-Za-z0-9_-]{43}$/.test(envelope.encapsulatedKey)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-encapsulated-key" });
  }
  if (!/^[A-Za-z0-9_-]+$/.test(envelope.ciphertext) || envelope.ciphertext.length > MAX_BASE64URL_CIPHERTEXT_LENGTH) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-ciphertext" });
  }
  if (!/^[A-Za-z0-9_-]{80,100}$/.test(envelope.proof.signature)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-device-proof" });
  }
  if (!Number.isSafeInteger(envelope.protected.issuedAt) || !Number.isSafeInteger(envelope.protected.expiresAt) || !Number.isSafeInteger(envelope.protected.plaintextBytes) || envelope.protected.expiresAt <= envelope.protected.issuedAt || envelope.protected.expiresAt - envelope.protected.issuedAt > MAX_GATEWAY_TTL_SECONDS || envelope.protected.plaintextBytes < 0 || envelope.protected.plaintextBytes > MAX_GATEWAY_PLAINTEXT_BYTES || !/^[A-Za-z0-9_-]{43}$/.test(envelope.protected.payloadSha256)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-protected-metadata" });
  }
  assertToken(envelope.protected.requestId, "$.protected.requestId");
  assertToken(envelope.protected.idempotencyKey, "$.protected.idempotencyKey");
  assertToken(envelope.protected.nonce, "$.protected.nonce");
  assertToken(envelope.protected.deviceKeyId, "$.protected.deviceKeyId", 22, 86);
  assertToken(envelope.protected.recipientKeyId, "$.protected.recipientKeyId", 1, 128);
  if (envelope.protected.operation === "device.pair") {
    if (envelope.protected.deviceIdHash !== void 0 || envelope.protected.syncRunId !== void 0 || envelope.protected.chunkIndex !== void 0 || envelope.protected.chunkCount !== void 0) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-pair-binding" });
    }
  } else if (!envelope.protected.deviceIdHash || !/^[A-Za-z0-9_-]{43}$/.test(envelope.protected.deviceIdHash)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "missing-device-id-hash" });
  }
  if (envelope.protected.operation === "portfolio.sync") {
    if (!envelope.protected.syncRunId || !Number.isSafeInteger(envelope.protected.chunkIndex) || !Number.isSafeInteger(envelope.protected.chunkCount) || envelope.protected.chunkIndex < 0 || envelope.protected.chunkCount < 1 || envelope.protected.chunkCount > MAX_GATEWAY_CHUNKS_PER_RUN || envelope.protected.chunkIndex >= envelope.protected.chunkCount) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-sync-binding" });
    }
  } else if (envelope.protected.syncRunId !== void 0 || envelope.protected.chunkIndex !== void 0 || envelope.protected.chunkCount !== void 0) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "unexpected-sync-binding" });
  }
  if (utf8Bytes(JSON.stringify(envelope)).byteLength > MAX_GATEWAY_SERIALIZED_BODY_BYTES) {
    throw new GatewayPayloadError("PAYLOAD_TOO_LARGE", { reason: "encrypted-body-too-large" });
  }
}

// src/background/gateway-client.ts
var DISCOVERY_PATH = "/api/extension/v2/gateway/keys";
var MAX_DISCOVERY_BODY_BYTES = 64 * 1024;
var MAX_RESPONSE_BODY_BYTES = 32 * 1024;
var MAX_DISCOVERY_LIFETIME_SECONDS = 24 * 60 * 60;
var GatewayClientError = class extends Error {
  code;
  retryable;
  status;
  constructor(code, retryable, status) {
    super(code);
    this.name = "GatewayClientError";
    this.code = code;
    this.retryable = retryable;
    this.status = status;
  }
};
function toArrayBuffer3(bytes) {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return copy.buffer;
}
function base64UrlDecode(value) {
  if (!/^[A-Za-z0-9_-]+$/.test(value)) {
    throw new GatewayClientError("DISCOVERY_REJECTED", false);
  }
  const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - value.length % 4) % 4);
  let binary;
  try {
    binary = atob(padded);
  } catch {
    throw new GatewayClientError("DISCOVERY_REJECTED", false);
  }
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}
function parseJsonObject(value) {
  let parsed;
  try {
    parsed = JSON.parse(value);
  } catch {
    throw new GatewayClientError("DISCOVERY_REJECTED", false);
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new GatewayClientError("DISCOVERY_REJECTED", false);
  }
  return parsed;
}
function hasExactKeys(value, keys) {
  const actual = Object.keys(value).sort();
  const expected = [...keys].sort();
  return actual.length === expected.length && actual.every((key, index) => key === expected[index]);
}
function validateGatewayOrigin(config) {
  const allowed = new Set(config.allowedGatewayOrigins.map((entry) => {
    const url = new URL(entry);
    if (url.protocol !== "https:" || url.origin !== entry) {
      throw new GatewayClientError("UNCONFIGURED", false);
    }
    return url.origin;
  }));
  let origin;
  try {
    origin = new URL(config.gatewayOrigin);
  } catch {
    throw new GatewayClientError("UNCONFIGURED", false);
  }
  if (origin.protocol !== "https:" || origin.origin !== config.gatewayOrigin || !allowed.has(origin.origin)) {
    throw new GatewayClientError("UNCONFIGURED", false);
  }
  return origin.origin;
}
function validateRoot(root) {
  if (!root || !/^[A-Za-z0-9._-]{1,128}$/.test(root.keyId)) {
    throw new GatewayClientError("UNCONFIGURED", false);
  }
  const jwk = root.publicJwk;
  if (jwk.kty !== "EC" || jwk.crv !== "P-256" || typeof jwk.x !== "string" || !/^[A-Za-z0-9_-]{43}$/.test(jwk.x) || typeof jwk.y !== "string" || !/^[A-Za-z0-9_-]{43}$/.test(jwk.y) || jwk.d !== void 0) {
    throw new GatewayClientError("UNCONFIGURED", false);
  }
  return root;
}
function validateRecipientJwk(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new GatewayClientError("DISCOVERY_REJECTED", false);
  }
  const jwk = value;
  if (!hasExactKeys(jwk, ["kty", "crv", "x"]) || jwk.kty !== "OKP" || jwk.crv !== "X25519" || typeof jwk.x !== "string" || !/^[A-Za-z0-9_-]{43}$/.test(jwk.x)) {
    throw new GatewayClientError("DISCOVERY_REJECTED", false);
  }
  return { kty: "OKP", crv: "X25519", x: jwk.x };
}
function validateDiscoveryDocument(value, now) {
  if (!hasExactKeys(value, ["version", "suite", "issuedAt", "expiresAt", "keys"]) || value["version"] !== GATEWAY_PROTOCOL_VERSION || value["suite"] !== GATEWAY_HPKE_SUITE || !Number.isSafeInteger(value["issuedAt"]) || !Number.isSafeInteger(value["expiresAt"]) || value["issuedAt"] > now + MAX_GATEWAY_CLOCK_SKEW_SECONDS || value["expiresAt"] <= now || value["expiresAt"] - value["issuedAt"] > MAX_DISCOVERY_LIFETIME_SECONDS || !Array.isArray(value["keys"]) || value["keys"].length < 1 || value["keys"].length > 3) {
    throw new GatewayClientError("DISCOVERY_REJECTED", false);
  }
  const keys = value["keys"].map((entry) => {
    if (typeof entry !== "object" || entry === null || Array.isArray(entry)) {
      throw new GatewayClientError("DISCOVERY_REJECTED", false);
    }
    const key = entry;
    if (!hasExactKeys(key, ["keyId", "status", "publicJwk"]) || typeof key["keyId"] !== "string" || !/^[A-Za-z0-9._-]{1,128}$/.test(key["keyId"]) || key["status"] !== "active" && key["status"] !== "retiring") {
      throw new GatewayClientError("DISCOVERY_REJECTED", false);
    }
    return {
      keyId: key["keyId"],
      status: key["status"],
      publicJwk: validateRecipientJwk(key["publicJwk"])
    };
  });
  if (new Set(keys.map((key) => key.keyId)).size !== keys.length) {
    throw new GatewayClientError("DISCOVERY_REJECTED", false);
  }
  const activeKeys = keys.filter((key) => key.status === "active");
  if (activeKeys.length !== 1) {
    throw new GatewayClientError("DISCOVERY_REJECTED", false);
  }
  const active = activeKeys[0];
  if (!active) throw new GatewayClientError("DISCOVERY_REJECTED", false);
  return {
    document: {
      version: 1,
      suite: GATEWAY_HPKE_SUITE,
      issuedAt: value["issuedAt"],
      expiresAt: value["expiresAt"],
      keys
    },
    active: { keyId: active.keyId, publicJwk: active.publicJwk }
  };
}
async function verifyDiscoveryJws(compactJws, pinnedRoot, now) {
  if (compactJws.length > MAX_DISCOVERY_BODY_BYTES || compactJws.split(".").length !== 3) {
    throw new GatewayClientError("DISCOVERY_REJECTED", false);
  }
  const [protectedPart, payloadPart, signaturePart] = compactJws.split(".");
  if (!protectedPart || !payloadPart || !signaturePart) {
    throw new GatewayClientError("DISCOVERY_REJECTED", false);
  }
  const header = parseJsonObject(new TextDecoder().decode(base64UrlDecode(protectedPart)));
  if (!hasExactKeys(header, ["alg", "kid", "typ"]) || header["alg"] !== "ES256" || header["kid"] !== pinnedRoot.keyId || header["typ"] !== "CSBOARD-GATEWAY-JWKS+JWS") {
    throw new GatewayClientError("DISCOVERY_REJECTED", false);
  }
  const rootJwk = {
    kty: "EC",
    crv: "P-256",
    x: pinnedRoot.publicJwk.x,
    y: pinnedRoot.publicJwk.y,
    ext: true,
    key_ops: ["verify"]
  };
  const publicKey = await crypto.subtle.importKey(
    "jwk",
    rootJwk,
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["verify"]
  );
  const signature = base64UrlDecode(signaturePart);
  if (signature.byteLength !== 64) throw new GatewayClientError("DISCOVERY_REJECTED", false);
  const verified = await crypto.subtle.verify(
    { name: "ECDSA", hash: "SHA-256" },
    publicKey,
    toArrayBuffer3(signature),
    toArrayBuffer3(utf8Bytes(`${protectedPart}.${payloadPart}`))
  );
  if (!verified) throw new GatewayClientError("DISCOVERY_REJECTED", false);
  const document2 = parseJsonObject(new TextDecoder().decode(base64UrlDecode(payloadPart)));
  return validateDiscoveryDocument(document2, now);
}
async function readBoundedText(response, maxBytes) {
  const declaredLength = Number(response.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    throw new GatewayClientError("GATEWAY_REJECTED", false, response.status);
  }
  const text = await response.text();
  if (utf8Bytes(text).byteLength > maxBytes) {
    throw new GatewayClientError("GATEWAY_REJECTED", false, response.status);
  }
  return text;
}
function failureCodeForStatus(status) {
  if (status === 401 || status === 403) return "device-revoked";
  if (status === 429) return "gateway-rate-limited";
  if (status >= 500) return "gateway-temporary-error";
  return "gateway-rejected";
}
function isSuccessfulEnvelopeAck(envelope, body) {
  if (envelope.protected.operation === "portfolio.sync") {
    if (!hasExactKeys(body, [
      "accepted",
      "cached",
      "requestId",
      "syncRunId",
      "chunkIndex",
      "chunkCount",
      "assembled",
      "eventCount",
      "queuedAt"
    ])) return false;
    return body["accepted"] === true && typeof body["cached"] === "boolean" && body["requestId"] === envelope.protected.requestId && body["syncRunId"] === envelope.protected.syncRunId && body["chunkIndex"] === envelope.protected.chunkIndex && body["chunkCount"] === envelope.protected.chunkCount && typeof body["assembled"] === "boolean" && Number.isSafeInteger(body["eventCount"]) && body["eventCount"] >= 0 && typeof body["queuedAt"] === "string" && body["queuedAt"].length <= 64 && Number.isFinite(Date.parse(body["queuedAt"]));
  }
  if (envelope.protected.operation === "device.unpair") {
    return hasExactKeys(body, ["revoked", "cached", "deviceId"]) && body["revoked"] === true && typeof body["cached"] === "boolean" && typeof body["deviceId"] === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body["deviceId"]);
  }
  return false;
}
var ProtectedGatewayClient = class {
  config;
  deviceKeys;
  gatewayOrigin;
  pinnedRoot;
  fetchImpl;
  now;
  cachedRecipient = null;
  constructor(config, deviceKeys, options = {}) {
    this.config = config;
    this.deviceKeys = deviceKeys;
    this.gatewayOrigin = validateGatewayOrigin(config);
    this.pinnedRoot = validateRoot(config.pinnedDiscoveryRoot);
    this.fetchImpl = options.fetchImpl ?? fetch.bind(globalThis);
    this.now = options.now ?? Date.now;
  }
  get origin() {
    return this.gatewayOrigin;
  }
  async discoverRecipientKey() {
    const now = Math.floor(this.now() / 1e3);
    if (this.cachedRecipient && this.cachedRecipient.expiresAt > now + 30) {
      return this.cachedRecipient.key;
    }
    let response;
    try {
      response = await this.fetchImpl(`${this.gatewayOrigin}${DISCOVERY_PATH}`, {
        method: "GET",
        credentials: "omit",
        cache: "no-store",
        redirect: "error",
        referrerPolicy: "no-referrer",
        headers: { Accept: "application/json" }
      });
    } catch {
      throw new GatewayClientError("NETWORK_ERROR", true);
    }
    if (!response.ok) {
      throw new GatewayClientError("NETWORK_ERROR", response.status >= 500, response.status);
    }
    const body = parseJsonObject(await readBoundedText(response, MAX_DISCOVERY_BODY_BYTES));
    if (!hasExactKeys(body, ["jws"]) || typeof body["jws"] !== "string") {
      throw new GatewayClientError("DISCOVERY_REJECTED", false);
    }
    const verified = await verifyDiscoveryJws(body["jws"], this.pinnedRoot, now);
    this.cachedRecipient = { key: verified.active, expiresAt: verified.document.expiresAt };
    return verified.active;
  }
  async seal(payload, operation, options = {}) {
    const recipient = await this.discoverRecipientKey();
    return sealGatewayPayload(payload, {
      operation,
      recipient,
      extensionId: this.config.extensionId,
      extensionVersion: this.config.extensionVersion,
      deviceId: options.deviceId,
      idempotencyKey: options.idempotencyKey,
      requestId: options.requestId
    }, { deviceKeys: this.deviceKeys, now: this.now });
  }
  async sendEnvelope(envelope) {
    assertGatewayEncryptedEnvelope(envelope);
    const body = JSON.stringify(envelope);
    if (utf8Bytes(body).byteLength > MAX_GATEWAY_SERIALIZED_BODY_BYTES) {
      throw new GatewayPayloadError("PAYLOAD_TOO_LARGE", { reason: "encrypted-body-too-large" });
    }
    let response;
    try {
      response = await this.fetchImpl(`${this.gatewayOrigin}${envelope.protected.httpPath}`, {
        method: "POST",
        credentials: "omit",
        cache: "no-store",
        redirect: "error",
        referrerPolicy: "no-referrer",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body
      });
    } catch {
      return { accepted: false, retryable: true, failureCode: "network-unavailable" };
    }
    if (response.ok) {
      try {
        const responseBody = parseJsonObject(
          await readBoundedText(response, MAX_RESPONSE_BODY_BYTES)
        );
        if (isSuccessfulEnvelopeAck(envelope, responseBody)) {
          return { accepted: true, retryable: false };
        }
      } catch {
      }
      return { accepted: false, retryable: false, failureCode: "gateway-rejected" };
    }
    const retryAfterHeader = Number(response.headers.get("retry-after"));
    return {
      accepted: false,
      retryable: response.status === 429 || response.status >= 500,
      failureCode: failureCodeForStatus(response.status),
      ...Number.isFinite(retryAfterHeader) && retryAfterHeader > 0 ? { retryAfterMs: Math.min(retryAfterHeader * 1e3, 30 * 60 * 1e3) } : {}
    };
  }
  async confirmPair(payload) {
    const envelope = await this.seal(payload, "device.pair");
    let response;
    try {
      response = await this.fetchImpl(`${this.gatewayOrigin}${envelope.protected.httpPath}`, {
        method: "POST",
        credentials: "omit",
        cache: "no-store",
        redirect: "error",
        referrerPolicy: "no-referrer",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(envelope)
      });
    } catch {
      throw new GatewayClientError("NETWORK_ERROR", true);
    }
    if (!response.ok) {
      throw new GatewayClientError(
        response.status === 401 || response.status === 403 ? "DEVICE_REVOKED" : "GATEWAY_REJECTED",
        response.status === 429 || response.status >= 500,
        response.status
      );
    }
    const body = parseJsonObject(await readBoundedText(response, MAX_RESPONSE_BODY_BYTES));
    if (body["ok"] !== true || body["paired"] !== true || typeof body["deviceId"] !== "string" || !/^[A-Za-z0-9_-]{16,128}$/.test(body["deviceId"]) || !isSteamId64(body["steamId"])) {
      throw new GatewayClientError("GATEWAY_REJECTED", false, response.status);
    }
    return {
      id: "registration",
      deviceId: body["deviceId"],
      steamId: body["steamId"],
      gatewayOrigin: this.gatewayOrigin,
      recipientKeyId: envelope.protected.recipientKeyId,
      pairedAt: this.now()
    };
  }
};

// src/background/gateway-controller.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/background/portfolio-collector.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();

// src/shared/portfolio-dto.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function assertIdentifier(value, path) {
  if (!/^[0-9]{1,32}$/.test(value)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path });
  }
}
function assertQuantity(value, path) {
  assertIdentifier(value, path);
  const quantity = BigInt(value);
  if (quantity < 1n || quantity > 1000n) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path });
  }
}
function assertTimestamp(value, path) {
  if (!Number.isSafeInteger(value) || value < 1 || value > 9999999999) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path });
  }
}
function assertSteamAccountId(value, path) {
  assertIdentifier(value, path);
  if (BigInt(value) > 4294967295n) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path });
  }
}
function assertSteamIconUrl(value, path) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path });
  }
  const trustedIconOrigins = /* @__PURE__ */ new Set([
    "https://community.cloudflare.steamstatic.com",
    "https://steamcommunity-a.akamaihd.net"
  ]);
  if (!trustedIconOrigins.has(url.origin) || !url.pathname.startsWith("/economy/image/")) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path });
  }
}
function assertTradeItem(item, path) {
  if (item.appId !== "730") {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}.appId` });
  }
  assertIdentifier(item.assetId, `${path}.assetId`);
  assertIdentifier(item.classId, `${path}.classId`);
  assertIdentifier(item.instanceId, `${path}.instanceId`);
  assertQuantity(item.amount, `${path}.amount`);
  if (!/^[0-9]{1,4}$/.test(item.contextId)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}.contextId` });
  }
  if (item.marketHashName !== void 0 && (!item.marketHashName.trim() || item.marketHashName.length > 240)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}.marketHashName` });
  }
  if (item.iconUrl !== void 0) {
    assertSteamIconUrl(item.iconUrl, `${path}.iconUrl`);
  }
}
function assertInventoryItem(item, path) {
  if (item.appId !== "730" || item.contextId !== "2" && item.contextId !== "16") {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path });
  }
  assertIdentifier(item.assetId, `${path}.assetId`);
  assertIdentifier(item.classId, `${path}.classId`);
  assertIdentifier(item.instanceId, `${path}.instanceId`);
  assertQuantity(item.amount, `${path}.amount`);
  if (!item.marketHashName.trim() || item.marketHashName.length > 240) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}.marketHashName` });
  }
  if (item.name !== void 0 && (!item.name.trim() || item.name.length > 240)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}.name` });
  }
  if (item.iconUrl) {
    assertSteamIconUrl(item.iconUrl, `${path}.iconUrl`);
  }
  if (item.tradableAfter !== void 0) {
    assertTimestamp(item.tradableAfter, `${path}.tradableAfter`);
  }
  if (item.floatValue !== void 0 && (!Number.isFinite(item.floatValue) || item.floatValue < 0 || item.floatValue > 1)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}.floatValue` });
  }
  if (item.paintSeed !== void 0 && (!Number.isSafeInteger(item.paintSeed) || item.paintSeed < 0 || item.paintSeed > 1e3)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}.paintSeed` });
  }
  if (item.paintIndex !== void 0 && (!Number.isSafeInteger(item.paintIndex) || item.paintIndex < 0 || item.paintIndex > 1e6)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}.paintIndex` });
  }
  if (item.defIndex !== void 0 && (!Number.isSafeInteger(item.defIndex) || item.defIndex < 0 || item.defIndex > 1e6)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}.defIndex` });
  }
  if (item.stickers && item.stickers.length > 5) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}.stickers` });
  }
  item.stickers?.forEach((sticker, index) => {
    const stickerPath = `${path}.stickers[${index}]`;
    if (!Number.isSafeInteger(sticker.slot) || sticker.slot < 0 || sticker.slot > 5 || !sticker.name.trim() || sticker.name.length > 160 || sticker.wear !== void 0 && (!Number.isFinite(sticker.wear) || sticker.wear < 0 || sticker.wear > 1)) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path: stickerPath });
    }
  });
}
function assertTrade(trade, path) {
  assertIdentifier(trade.tradeId, `${path}.tradeId`);
  assertSteamId64(trade.partnerSteamId);
  assertTimestamp(trade.occurredAt, `${path}.occurredAt`);
  if (trade.occurredAt === 0 || trade.itemsGiven.length > 200 || trade.itemsReceived.length > 200) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path });
  }
  trade.itemsGiven.forEach((item, index) => assertTradeItem(item, `${path}.itemsGiven[${index}]`));
  trade.itemsReceived.forEach((item, index) => assertTradeItem(item, `${path}.itemsReceived[${index}]`));
}
function assertOffer(offer, path) {
  assertIdentifier(offer.offerId, `${path}.offerId`);
  assertSteamAccountId(offer.partnerAccountId, `${path}.partnerAccountId`);
  if (offer.direction !== "sent" && offer.direction !== "received") {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}.direction` });
  }
  if (offer.state !== 3) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}.state` });
  }
  assertTimestamp(offer.createdAt, `${path}.createdAt`);
  if (offer.completedTradeId !== void 0) {
    assertIdentifier(offer.completedTradeId, `${path}.completedTradeId`);
  }
  if (offer.marketplaceHint !== void 0 && offer.marketplaceHint !== "buff163" && offer.marketplaceHint !== "csfloat") {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: `${path}.marketplaceHint` });
  }
  if (offer.createdAt === 0 || offer.itemsToGive.length > 200 || offer.itemsToReceive.length > 200) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path });
  }
  if (offer.expiresAt !== void 0) assertTimestamp(offer.expiresAt, `${path}.expiresAt`);
  if (offer.escrowEndAt !== void 0) assertTimestamp(offer.escrowEndAt, `${path}.escrowEndAt`);
  offer.itemsToGive.forEach((item, index) => assertTradeItem(item, `${path}.itemsToGive[${index}]`));
  offer.itemsToReceive.forEach((item, index) => assertTradeItem(item, `${path}.itemsToReceive[${index}]`));
}
function portfolioAssetIdentity(item) {
  return `${item.appId}:${item.contextId}:${item.assetId}`;
}
function assertPortfolioSnapshot(snapshot) {
  assertSafeGatewayPayload(snapshot);
  if (snapshot.kind !== "portfolio.snapshot.v1") {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.kind" });
  }
  assertSteamId64(snapshot.steamId);
  assertTimestamp(snapshot.capturedAt, "$.capturedAt");
  if (!/^[A-Za-z0-9_-]{22,86}$/.test(snapshot.syncRunId)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.syncRunId" });
  }
  if (snapshot.sources) {
    const sourceValues = [
      snapshot.sources.inventory,
      snapshot.sources.tradeHistory,
      snapshot.sources.tradeOffers
    ];
    if (sourceValues.some((value) => typeof value !== "boolean") || sourceValues.every((value) => !value)) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.sources" });
    }
  }
  if (snapshot.inventoryItems.length > MAX_PORTFOLIO_INVENTORY_ITEMS_PER_RUN || snapshot.trades.length > MAX_PORTFOLIO_TRADES_PER_RUN || snapshot.offers.length > MAX_PORTFOLIO_OFFERS_PER_RUN) {
    throw new GatewayPayloadError("PAYLOAD_TOO_LARGE", {
      reason: "sync-run-record-limit",
      inventoryItems: snapshot.inventoryItems.length,
      trades: snapshot.trades.length,
      offers: snapshot.offers.length
    });
  }
  const inventoryKeys = /* @__PURE__ */ new Set();
  snapshot.inventoryItems.forEach((item, index) => {
    assertInventoryItem(item, `$.inventoryItems[${index}]`);
    const key = portfolioAssetIdentity(item);
    if (inventoryKeys.has(key)) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", {
        path: `$.inventoryItems[${index}]`,
        reason: "duplicate-asset-identity"
      });
    }
    inventoryKeys.add(key);
  });
  const tradeIds = /* @__PURE__ */ new Set();
  snapshot.trades.forEach((trade, index) => {
    assertTrade(trade, `$.trades[${index}]`);
    if (tradeIds.has(trade.tradeId)) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", {
        path: `$.trades[${index}]`,
        reason: "duplicate-trade"
      });
    }
    tradeIds.add(trade.tradeId);
  });
  const offerIds = /* @__PURE__ */ new Set();
  snapshot.offers.forEach((offer, index) => {
    assertOffer(offer, `$.offers[${index}]`);
    const key = `${offer.direction}:${offer.offerId}`;
    if (offerIds.has(key)) {
      throw new GatewayPayloadError("INVALID_PAYLOAD", {
        path: `$.offers[${index}]`,
        reason: "duplicate-offer"
      });
    }
    offerIds.add(key);
  });
}
function sortPortfolioSnapshot(snapshot) {
  assertPortfolioSnapshot(snapshot);
  return {
    ...snapshot,
    inventoryItems: [...snapshot.inventoryItems].sort((left, right) => left.contextId.localeCompare(right.contextId) || left.assetId.localeCompare(right.assetId)),
    trades: [...snapshot.trades].sort((left, right) => left.occurredAt - right.occurredAt || left.tradeId.localeCompare(right.tradeId)),
    offers: [...snapshot.offers].sort((left, right) => left.createdAt - right.createdAt || left.direction.localeCompare(right.direction) || left.offerId.localeCompare(right.offerId))
  };
}
function toChunk(snapshot, chunkIndex, chunkCount, records) {
  return {
    kind: "portfolio.sync.chunk.v1",
    syncRunId: snapshot.syncRunId,
    steamId: snapshot.steamId,
    capturedAt: snapshot.capturedAt,
    chunkIndex,
    chunkCount,
    ...snapshot.sources ? { sources: snapshot.sources } : {},
    completeness: snapshot.completeness,
    inventoryItems: records.filter((record) => record.type === "inventory").map((record) => record.value),
    trades: records.filter((record) => record.type === "trade").map((record) => record.value),
    offers: records.filter((record) => record.type === "offer").map((record) => record.value)
  };
}
function chunkPortfolioSnapshot(input, targetBytes = TARGET_GATEWAY_CHUNK_BYTES) {
  if (!Number.isSafeInteger(targetBytes) || targetBytes < 16 * 1024 || targetBytes > MAX_GATEWAY_PLAINTEXT_BYTES) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-chunk-size" });
  }
  const snapshot = sortPortfolioSnapshot(input);
  const records = [
    ...snapshot.inventoryItems.map((value) => ({ type: "inventory", value })),
    ...snapshot.trades.map((value) => ({ type: "trade", value })),
    ...snapshot.offers.map((value) => ({ type: "offer", value }))
  ];
  const groups = [[]];
  for (const record of records) {
    const current = groups[groups.length - 1];
    if (!current) throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "chunk-state" });
    const candidate = [...current, record];
    const provisional = toChunk(snapshot, groups.length - 1, 999999, candidate);
    if (byteLengthOfCanonicalJson(provisional) <= targetBytes) {
      current.push(record);
      continue;
    }
    if (current.length === 0) {
      throw new GatewayPayloadError("PAYLOAD_TOO_LARGE", { reason: "single-record-too-large" });
    }
    groups.push([record]);
    if (groups.length > MAX_GATEWAY_CHUNKS_PER_RUN) {
      throw new GatewayPayloadError("PAYLOAD_TOO_LARGE", { reason: "too-many-chunks" });
    }
    const single = toChunk(snapshot, groups.length - 1, 999999, [record]);
    if (byteLengthOfCanonicalJson(single) > targetBytes) {
      throw new GatewayPayloadError("PAYLOAD_TOO_LARGE", { reason: "single-record-too-large" });
    }
  }
  const chunks = groups.map((group, index) => toChunk(snapshot, index, groups.length, group));
  for (const chunk of chunks) {
    const bytes = byteLengthOfCanonicalJson(chunk);
    if (bytes > MAX_GATEWAY_PLAINTEXT_BYTES) {
      throw new GatewayPayloadError("PAYLOAD_TOO_LARGE", { bytes });
    }
  }
  return chunks;
}

// src/background/portfolio-collector.ts
var PORTFOLIO_OVERSIZED_RECORDS_WARNING = "OVERSIZED_RECORDS_DROPPED";
var TRADE_HISTORY_TRUNCATED_WARNING = "TRADE_HISTORY_TRUNCATED";
var MAX_RECORD_ITEMS_PER_SIDE = 200;
var MAX_TRADE_HISTORY_PAGES = 10;
var PORTFOLIO_OFFER_STATES = /* @__PURE__ */ new Set([3]);
function withinRecordLimit(record) {
  const sides = [
    record.itemsGiven,
    record.itemsReceived,
    record.itemsToGive,
    record.itemsToReceive
  ];
  return sides.every((side) => !side || side.length <= MAX_RECORD_ITEMS_PER_SIDE);
}
function steamFailureStatus(error) {
  if (!(error instanceof GatewayPayloadError)) return void 0;
  const status = error.safeContext["status"];
  return typeof status === "number" && Number.isSafeInteger(status) ? status : void 0;
}
function isSteamSessionFailure(error) {
  const message = error instanceof Error ? error.message : "";
  if (message === "STEAM_SESSION_REQUIRED") return true;
  if (!(error instanceof GatewayPayloadError)) return false;
  const reason = error.safeContext["reason"];
  const status = steamFailureStatus(error);
  return reason === "steam-session-unavailable" || (status === 401 || status === 403) && reason === "steam-read-failed";
}
function portfolioSourceFailureCode(error) {
  const message = error instanceof Error ? error.message : "";
  if (message === "STEAM_SESSION_REQUIRED" || isSteamSessionFailure(error)) {
    return "STEAM_SESSION_REQUIRED";
  }
  if (message === "STEAM_ACCOUNT_MISMATCH" || error instanceof GatewayPayloadError && error.safeContext["reason"] === "steam-account-mismatch") {
    return "STEAM_ACCOUNT_MISMATCH";
  }
  const status = steamFailureStatus(error);
  if (status === 429) return "STEAM_RATE_LIMITED";
  if (status !== void 0 && status >= 500) return "STEAM_UNAVAILABLE";
  if (error instanceof GatewayPayloadError && error.code === "INVALID_PAYLOAD" && error.safeContext["reason"] !== "steam-read-failed") {
    return "STEAM_RESPONSE_INVALID";
  }
  return "STEAM_READ_FAILED";
}
async function readTradeHistoryPage(provider, maxTrades, options) {
  try {
    return await provider.readRecentTrades(maxTrades, options);
  } catch (error) {
    if (!isSteamSessionFailure(error) || !provider.refreshAccessToken) throw error;
    await provider.refreshAccessToken();
    return provider.readRecentTrades(maxTrades, options);
  }
}
async function collectRecentTrades(provider, maxTrades) {
  const tradesById = /* @__PURE__ */ new Map();
  const seenCursors = /* @__PURE__ */ new Set();
  let cursor;
  let totalTrades;
  for (let page = 0; page < MAX_TRADE_HISTORY_PAGES; page += 1) {
    const remaining = maxTrades - tradesById.size;
    if (remaining <= 0) {
      return {
        complete: totalTrades !== void 0 && tradesById.size >= totalTrades,
        trades: [...tradesById.values()],
        ...totalTrades === void 0 || tradesById.size < totalTrades ? { warningCode: TRADE_HISTORY_TRUNCATED_WARNING } : {}
      };
    }
    const result = await readTradeHistoryPage(provider, remaining, {
      ...cursor ? { cursor } : {},
      includeTotal: page === 0
    });
    if (totalTrades === void 0 && result.totalTrades !== void 0) {
      totalTrades = result.totalTrades;
    }
    for (const trade of result.trades) {
      if (!tradesById.has(trade.tradeId) && tradesById.size < maxTrades) {
        tradesById.set(trade.tradeId, trade);
      }
    }
    if (totalTrades !== void 0 && tradesById.size >= totalTrades) {
      return { complete: true, trades: [...tradesById.values()] };
    }
    if (result.hasMore !== true) {
      const complete = totalTrades === void 0 || tradesById.size >= totalTrades;
      return {
        complete,
        trades: [...tradesById.values()],
        ...!complete ? { warningCode: TRADE_HISTORY_TRUNCATED_WARNING } : {}
      };
    }
    if (tradesById.size >= maxTrades) {
      return {
        complete: false,
        trades: [...tradesById.values()],
        warningCode: TRADE_HISTORY_TRUNCATED_WARNING
      };
    }
    const lastTrade = result.trades[result.trades.length - 1];
    if (!lastTrade) {
      return {
        complete: false,
        trades: [...tradesById.values()],
        warningCode: TRADE_HISTORY_TRUNCATED_WARNING
      };
    }
    const nextCursorKey = `${lastTrade.occurredAt}:${lastTrade.tradeId}`;
    if (seenCursors.has(nextCursorKey)) {
      return {
        complete: false,
        trades: [...tradesById.values()],
        warningCode: TRADE_HISTORY_TRUNCATED_WARNING
      };
    }
    seenCursors.add(nextCursorKey);
    cursor = {
      startAfterTime: lastTrade.occurredAt,
      startAfterTradeId: lastTrade.tradeId
    };
  }
  return {
    complete: false,
    trades: [...tradesById.values()],
    warningCode: TRADE_HISTORY_TRUNCATED_WARNING
  };
}
function minimizeInventoryItemForGateway(item) {
  const {
    name: redundantDisplayName,
    ...portfolioAndP2pFacts
  } = item;
  void redundantDisplayName;
  return portfolioAndP2pFacts;
}
async function collectPortfolioSync(options) {
  assertSteamId64(options.steamId);
  const recentTradeLimit = options.recentTradeLimit ?? MAX_PORTFOLIO_TRADES_PER_RUN;
  if (!Number.isSafeInteger(recentTradeLimit) || recentTradeLimit < 1 || recentTradeLimit > MAX_PORTFOLIO_TRADES_PER_RUN) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { path: "$.recentTradeLimit" });
  }
  const sources = options.sources ?? {
    inventory: true,
    tradeHistory: true,
    tradeOffers: true
  };
  if (!sources.inventory && !sources.tradeHistory && !sources.tradeOffers) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "no-sync-source-enabled" });
  }
  const failedSources = [];
  const sourceFailureCodes = {};
  let usableSources = 0;
  const [context2, context16] = sources.inventory ? await Promise.all([
    options.provider.readInventoryContext("2"),
    options.provider.readInventoryContext("16")
  ]).catch(() => {
    throw new GatewayPayloadError("INVALID_PAYLOAD", {
      reason: "steam-inventory-read-failed"
    });
  }) : [
    { contextId: "2", complete: false, items: [] },
    { contextId: "16", complete: false, items: [] }
  ];
  if (sources.inventory && (!context2.complete || !context16.complete)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", {
      reason: "steam-inventory-read-incomplete"
    });
  }
  const inventoryExceedsRunContract = sources.inventory && context2.items.length + context16.items.length > MAX_PORTFOLIO_INVENTORY_ITEMS_PER_RUN;
  if (inventoryExceedsRunContract) {
    failedSources.push("inventory");
  } else if (sources.inventory) {
    usableSources += 1;
  }
  let trades = { complete: false, trades: [] };
  if (sources.tradeHistory) {
    try {
      trades = await collectRecentTrades(options.provider, recentTradeLimit);
      usableSources += 1;
    } catch (error) {
      failedSources.push("tradeHistory");
      sourceFailureCodes.tradeHistory = portfolioSourceFailureCode(error);
    }
  }
  const emptyOffers = { complete: false, offers: [] };
  let offers = emptyOffers;
  if (sources.tradeOffers) {
    try {
      offers = await options.provider.readTradeOffers();
      usableSources += 1;
    } catch (error) {
      failedSources.push("tradeOffers");
      sourceFailureCodes.tradeOffers = portfolioSourceFailureCode(error);
    }
  }
  const warningCodes = [];
  if (trades.warningCode === TRADE_HISTORY_TRUNCATED_WARNING) {
    warningCodes.push(TRADE_HISTORY_TRUNCATED_WARNING);
  }
  if (offers.warningCode === STEAM_OFFERS_TRUNCATED_WARNING) {
    warningCodes.push(STEAM_OFFERS_TRUNCATED_WARNING);
  }
  if (usableSources === 0) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "steam-read-failed" });
  }
  const keptTrades = trades.trades.filter(withinRecordLimit);
  const keptOffers = offers.offers.filter((offer) => PORTFOLIO_OFFER_STATES.has(offer.state)).filter(withinRecordLimit);
  const droppedRecords = trades.trades.length - keptTrades.length + (offers.offers.length - keptOffers.length);
  if (droppedRecords > 0) warningCodes.push(PORTFOLIO_OVERSIZED_RECORDS_WARNING);
  const snapshot = {
    kind: "portfolio.snapshot.v1",
    syncRunId: options.createSyncRunId?.() ?? createRandomId(24),
    steamId: options.steamId,
    capturedAt: Math.floor((options.now?.() ?? Date.now()) / 1e3),
    sources,
    completeness: {
      inventoryContext2: context2.complete && !inventoryExceedsRunContract,
      inventoryContext16: context16.complete && !inventoryExceedsRunContract,
      // A dropped record means this source is no longer a complete account of
      // itself, and saying otherwise would license downstream removals.
      trades: trades.complete && keptTrades.length === trades.trades.length,
      // Deliberately narrowed to accepted offers, so this source is never a
      // complete account of every offer Steam holds.
      offers: false
    },
    inventoryItems: inventoryExceedsRunContract ? [] : [...context2.items, ...context16.items].map(minimizeInventoryItemForGateway),
    trades: keptTrades,
    offers: keptOffers
  };
  assertSafeGatewayPayload(snapshot);
  assertPortfolioSnapshot(snapshot);
  const chunks = chunkPortfolioSnapshot(snapshot);
  return {
    snapshot,
    chunks,
    summary: {
      syncRunId: snapshot.syncRunId,
      chunks: chunks.length,
      context2Items: context2.items.length,
      context16Items: context16.items.length,
      trades: trades.trades.length,
      offers: offers.offers.length,
      failedSources,
      sourceFailureCodes,
      warningCodes
    }
  };
}
function redactPortfolioFailure(error) {
  if (error instanceof GatewayPayloadError) {
    const detail = typeof error.safeContext["reason"] === "string" ? `:${error.safeContext["reason"]}` : "";
    if (error.code === "FORBIDDEN_SECRET") return "unsafe-payload-rejected";
    if (error.code === "PAYLOAD_TOO_LARGE") {
      return `payload-too-large${detail}`;
    }
    if (error.code === "GATEWAY_UNCONFIGURED") return "gateway-unconfigured";
    const reason = error.safeContext["reason"];
    if (reason === "steam-session-unavailable") return "steam-session-required";
    if (typeof reason === "string" && reason.startsWith("steam-")) return "steam-read-failed";
    if (error.code === "INVALID_PAYLOAD") {
      const path = error.safeContext["path"];
      const detail2 = typeof reason === "string" ? reason : typeof path === "string" ? path : "";
      return detail2 ? `invalid-payload:${detail2}` : "invalid-payload";
    }
  }
  if (typeof error === "object" && error !== null && "name" in error && error.name === "GatewayClientError" && "code" in error) {
    const code = error.code;
    if (code === "NETWORK_ERROR") return "gateway-unavailable";
    if (code === "DEVICE_REVOKED") return "device-revoked";
    if (code === "UNCONFIGURED" || code === "DISCOVERY_REJECTED") {
      return "gateway-unconfigured";
    }
  }
  const name = typeof error === "object" && error !== null && "name" in error ? String(error.name).slice(0, 40) : "";
  const message = error instanceof Error && error.message ? error.message.slice(0, 60) : "";
  return message ? `internal-error:${message}` : name ? `internal-error:${name}` : "internal-error";
}

// src/background/sync-outbox.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
var OUTBOX_STORAGE_KEY = "csboard_gateway_encrypted_outbox_v1";
var MAX_OUTBOX_ENTRIES = 100;
var MAX_ATTEMPTS = 8;
var BASE_RETRY_DELAY_MS = 5e3;
var MAX_RETRY_DELAY_MS = 30 * 60 * 1e3;
function defaultStorage() {
  return {
    async read() {
      const result = await chrome.storage.local.get(OUTBOX_STORAGE_KEY);
      return result[OUTBOX_STORAGE_KEY];
    },
    async write(records) {
      await chrome.storage.local.set({ [OUTBOX_STORAGE_KEY]: records });
    }
  };
}
function parseRecord(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-outbox-record" });
  }
  const record = value;
  if (typeof record.requestId !== "string" || typeof record.idempotencyKey !== "string" || typeof record.createdAt !== "number" || typeof record.attempts !== "number" || typeof record.nextAttemptAt !== "number" || !record.envelope) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-outbox-record" });
  }
  assertGatewayEncryptedEnvelope(record.envelope);
  if (record.requestId !== record.envelope.protected.requestId || record.idempotencyKey !== record.envelope.protected.idempotencyKey || !Number.isSafeInteger(record.createdAt) || !Number.isSafeInteger(record.attempts) || record.attempts < 0 || record.attempts > MAX_ATTEMPTS || !Number.isSafeInteger(record.nextAttemptAt)) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-outbox-record" });
  }
  return record;
}
async function readRecords(storage) {
  const raw = await storage.read();
  if (raw === void 0) return [];
  if (!Array.isArray(raw) || raw.length > MAX_OUTBOX_ENTRIES) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "invalid-outbox" });
  }
  return raw.map(parseRecord);
}
async function enqueueGatewayEnvelope(envelope, options = {}) {
  assertGatewayEncryptedEnvelope(envelope);
  const storage = options.storage ?? defaultStorage();
  const records = await readRecords(storage);
  const duplicate = records.find((record) => record.requestId === envelope.protected.requestId || record.idempotencyKey === envelope.protected.idempotencyKey);
  if (duplicate) return { queued: false, size: records.length };
  if (records.length >= MAX_OUTBOX_ENTRIES) {
    throw new GatewayPayloadError("INVALID_PAYLOAD", { reason: "outbox-full" });
  }
  const now = options.now?.() ?? Date.now();
  records.push({
    requestId: envelope.protected.requestId,
    idempotencyKey: envelope.protected.idempotencyKey,
    envelope,
    createdAt: now,
    attempts: 0,
    nextAttemptAt: now
  });
  await storage.write(records);
  return { queued: true, size: records.length };
}
async function getGatewayOutboxStatus(storage = defaultStorage()) {
  const records = await readRecords(storage);
  return {
    pending: records.length,
    retrying: records.filter((record) => record.attempts > 0).length
  };
}
function retryDelay(attempts) {
  return Math.min(MAX_RETRY_DELAY_MS, BASE_RETRY_DELAY_MS * 2 ** Math.max(0, attempts - 1));
}
async function drainGatewayOutbox(send, options = {}) {
  const storage = options.storage ?? defaultStorage();
  const now = options.now?.() ?? Date.now();
  const records = await readRecords(storage);
  const remaining = [];
  let delivered = 0;
  let deferred = 0;
  let failed = 0;
  const terminalFailureCodes = [];
  for (const record of records) {
    const expiresAtMs = record.envelope.protected.expiresAt * 1e3;
    if (expiresAtMs <= now) {
      failed += 1;
      terminalFailureCodes.push(record.lastFailureCode ?? "retry-limit");
      continue;
    }
    if (record.nextAttemptAt > now) {
      remaining.push(record);
      deferred += 1;
      continue;
    }
    let result;
    try {
      result = await send(record.envelope);
    } catch {
      result = {
        accepted: false,
        retryable: true,
        failureCode: "network-unavailable"
      };
    }
    if (result.accepted) {
      delivered += 1;
      continue;
    }
    const attempts = record.attempts + 1;
    if (!result.retryable || attempts >= MAX_ATTEMPTS) {
      failed += 1;
      terminalFailureCodes.push(result.failureCode ?? "retry-limit");
      continue;
    }
    const requestedDelay = result.retryAfterMs ?? retryDelay(attempts);
    const safeDelay = Math.max(BASE_RETRY_DELAY_MS, Math.min(MAX_RETRY_DELAY_MS, requestedDelay));
    if (now + safeDelay >= expiresAtMs) {
      failed += 1;
      terminalFailureCodes.push(result.failureCode ?? "retry-limit");
      continue;
    }
    remaining.push({
      ...record,
      attempts,
      nextAttemptAt: now + safeDelay,
      lastFailureCode: result.failureCode ?? "gateway-temporary-error"
    });
    deferred += 1;
  }
  await storage.write(remaining);
  return {
    delivered,
    deferred,
    failed,
    remaining: remaining.length,
    terminalFailureCodes
  };
}
async function clearGatewayOutbox(storage = defaultStorage()) {
  await storage.write([]);
}

// src/background/gateway-controller.ts
var PortfolioSyncCancelledError = class extends Error {
  constructor() {
    super("portfolio-sync-cancelled-by-unpair");
    this.name = "PortfolioSyncCancelledError";
  }
};
var GatewayController = class {
  constructor(options) {
    this.options = options;
  }
  syncState = "idle";
  lastFailureCode;
  syncEpoch = 0;
  syncInFlight = null;
  pairInFlight = null;
  unpairInFlight = null;
  pair(pairingCode) {
    if (this.unpairInFlight) return Promise.reject(new Error("unpair-in-progress"));
    if (this.pairInFlight) return Promise.reject(new Error("pair-in-progress"));
    const pending = this.runPair(pairingCode);
    const tracked = pending.finally(() => {
      if (this.pairInFlight === tracked) this.pairInFlight = null;
    });
    this.pairInFlight = tracked;
    return tracked;
  }
  async runPair(pairingCode) {
    assertPairingCode(pairingCode);
    const existing = await this.options.deviceKeys.getRegistration();
    if (existing) throw new Error("already-paired");
    const identity = await this.options.deviceKeys.getOrCreateIdentity();
    const payload = {
      kind: "device.pair.v1",
      pairingCode,
      device: {
        deviceKeyId: identity.deviceKeyId,
        publicJwk: identity.publicJwk
      },
      client: {
        extensionVersion: this.options.extensionVersion,
        platform: "chromium-mv3",
        capabilities: [
          "inventory-context-2",
          "inventory-context-16",
          "recent-trades"
        ]
      }
    };
    try {
      const registration = await this.options.client.confirmPair(payload);
      await this.options.deviceKeys.saveRegistration({
        deviceId: registration.deviceId,
        steamId: registration.steamId,
        gatewayOrigin: registration.gatewayOrigin,
        recipientKeyId: registration.recipientKeyId,
        pairedAt: registration.pairedAt
      });
      this.lastFailureCode = void 0;
      return { paired: true };
    } catch (error) {
      this.lastFailureCode = redactPortfolioFailure(error);
      throw error;
    }
  }
  unpair() {
    if (this.unpairInFlight) return this.unpairInFlight;
    const pending = this.runUnpair();
    this.unpairInFlight = pending.finally(() => {
      this.unpairInFlight = null;
    });
    return this.unpairInFlight;
  }
  async runUnpair() {
    this.syncEpoch += 1;
    await this.pairInFlight?.catch(() => void 0);
    await this.syncInFlight?.catch(() => void 0);
    const registration = await this.options.deviceKeys.getRegistration();
    if (!registration) {
      await this.destroyLocalPairingState();
      return { unpaired: true };
    }
    let remoteConfirmed = false;
    try {
      const payload = { kind: "device.unpair.v1", reason: "user-request" };
      const envelope = await this.options.client.seal(payload, "device.unpair", {
        deviceId: registration.deviceId
      });
      const delivery = await this.options.client.sendEnvelope(envelope);
      if (!delivery.accepted && delivery.failureCode !== "device-revoked") {
        this.lastFailureCode = delivery.retryable ? "gateway-unavailable" : "internal-error";
        throw new Error("unpair-not-confirmed");
      }
      remoteConfirmed = true;
    } finally {
      await this.destroyLocalPairingState();
    }
    if (remoteConfirmed) this.lastFailureCode = void 0;
    return { unpaired: true };
  }
  async destroyLocalPairingState() {
    const outcomes = await Promise.allSettled([
      clearGatewayOutbox(),
      this.options.deviceKeys.deleteIdentity()
    ]);
    if (outcomes.some((outcome) => outcome.status === "rejected")) {
      this.lastFailureCode = "internal-error";
      throw new Error("local-unpair-cleanup-failed");
    }
  }
  async syncNow() {
    if (this.unpairInFlight) throw new PortfolioSyncCancelledError();
    if (this.syncInFlight) return this.syncInFlight;
    const epoch = this.syncEpoch;
    const pending = this.runSync(epoch);
    const tracked = pending.finally(() => {
      if (this.syncInFlight === tracked) this.syncInFlight = null;
    });
    this.syncInFlight = tracked;
    return tracked;
  }
  assertSyncEpoch(epoch) {
    if (epoch !== this.syncEpoch) throw new PortfolioSyncCancelledError();
  }
  async runSync(epoch) {
    let provider = null;
    try {
      const registration = await this.options.deviceKeys.getRegistration();
      this.assertSyncEpoch(epoch);
      if (!registration || registration.gatewayOrigin !== this.options.client.origin) {
        throw new Error("device-not-paired");
      }
      assertSteamId64(registration.steamId);
      this.syncState = "syncing";
      provider = await this.options.createSteamProvider(registration.steamId);
      this.assertSyncEpoch(epoch);
      const sources = await this.options.getEnabledSources();
      this.assertSyncEpoch(epoch);
      const collected = await collectPortfolioSync({
        steamId: registration.steamId,
        provider,
        sources
      });
      this.assertSyncEpoch(epoch);
      for (const chunk of collected.chunks) {
        const idempotencyKey = await sha256Base64Url(utf8Bytes(
          `portfolio.sync.v1:${registration.deviceId}:${chunk.syncRunId}:${chunk.chunkIndex}`
        ));
        this.assertSyncEpoch(epoch);
        const envelope = await this.options.client.seal(chunk, "portfolio.sync", {
          deviceId: registration.deviceId,
          idempotencyKey
        });
        this.assertSyncEpoch(epoch);
        await enqueueGatewayEnvelope(envelope);
        this.assertSyncEpoch(epoch);
      }
      this.assertSyncEpoch(epoch);
      const delivery = await drainGatewayOutbox(
        async (envelope) => {
          this.assertSyncEpoch(epoch);
          return this.options.client.sendEnvelope(envelope);
        }
      );
      this.assertSyncEpoch(epoch);
      if (delivery.failed > 0) {
        throw new GatewayClientError(
          delivery.terminalFailureCodes.includes("device-revoked") ? "DEVICE_REVOKED" : "GATEWAY_REJECTED",
          false
        );
      }
      if (delivery.delivered === 0 && delivery.deferred > 0) {
        throw new GatewayClientError("NETWORK_ERROR", true);
      }
      const outbox = await getGatewayOutboxStatus();
      this.assertSyncEpoch(epoch);
      this.syncState = "idle";
      this.lastFailureCode = void 0;
      return {
        queued: outbox.pending,
        inventoryItems: collected.summary.context2Items + collected.summary.context16Items,
        trades: collected.summary.trades,
        offers: collected.summary.offers,
        failedSources: collected.summary.failedSources,
        sourceFailureCodes: collected.summary.sourceFailureCodes,
        warningCodes: collected.summary.warningCodes
      };
    } catch (error) {
      if (error instanceof PortfolioSyncCancelledError) {
        provider?.forgetSession();
        this.syncState = "idle";
        throw error;
      }
      this.syncState = "error";
      this.lastFailureCode = redactPortfolioFailure(error);
      throw error;
    }
  }
  async status() {
    const [registration, outbox] = await Promise.all([
      this.options.deviceKeys.getRegistration(),
      getGatewayOutboxStatus()
    ]);
    return {
      paired: registration !== null,
      syncState: this.syncState,
      pendingEncryptedRequests: outbox.pending,
      ...this.lastFailureCode ? { lastFailureCode: this.lastFailureCode } : {}
    };
  }
};

// src/background/gateway-config.ts
init_define_CSBOARD_GATEWAY_HOSTS();
init_define_CSBOARD_GATEWAY_ROOT_JWK();
function validateBuildOrigin(value) {
  const url = new URL(value);
  if (url.protocol !== "https:" || url.origin !== value || value !== "https://csboard.com" && value !== "https://csboard.trade") {
    throw new Error("GATEWAY_BUILD_CONFIG_INVALID");
  }
  return value;
}
function readGatewayBuildConfig() {
  const allowedOrigins = define_CSBOARD_GATEWAY_HOSTS_default.map(validateBuildOrigin);
  if (allowedOrigins.length !== 2 || new Set(allowedOrigins).size !== 2) {
    throw new Error("GATEWAY_BUILD_CONFIG_INVALID");
  }
  const root = define_CSBOARD_GATEWAY_ROOT_JWK_default;
  if (!root || root.kty !== "EC" || root.crv !== "P-256" || typeof root.x !== "string" || typeof root.y !== "string" || typeof root.kid !== "string" || !/^[A-Za-z0-9._-]{3,128}$/.test(root.kid) || root.d !== void 0) {
    throw new Error("GATEWAY_BUILD_CONFIG_UNAVAILABLE");
  }
  return {
    allowedOrigins,
    pinnedRoot: { keyId: root.kid, publicJwk: root }
  };
}

// src/background/service-worker.ts
var logger19 = createLogger("background");
function requirePopupSender(sender) {
  const popupUrl = chrome.runtime.getURL("popup/popup.html");
  if (sender.id !== chrome.runtime.id || sender.url !== popupUrl) {
    throw new Error("POPUP_ONLY_OPERATION");
  }
}
var router = createMessageRouter();
router.on("GET_AUTH_STATUS", async () => {
  return getAuthStatus();
});
router.on("LOGOUT", async () => {
  await logout();
  return { success: true };
});
router.on("GET_PRICES", async (msg) => {
  await priceEngine.init();
  const items = msg.data.items;
  const out = {};
  for (const name of items) {
    const compact = priceEngine.prices[name];
    if (!compact) continue;
    out[name] = {
      marketHashName: name,
      ...compact.s != null ? { steam: compact.s } : {},
      ...compact.b != null ? { buff163: compact.b } : {},
      ...compact.bo != null ? { buff163_buy: compact.bo } : {},
      ...compact.cf != null ? { csfloat: compact.cf } : {},
      ...compact.sp != null ? { skinport: compact.sp } : {},
      ...compact.dm != null ? { dmarket: compact.dm } : {},
      ...compact.yp != null ? { youpin: compact.yp } : {},
      ...compact.ls != null ? { lisskins: compact.ls } : {}
    };
  }
  return out;
});
router.on("REFRESH_PRICES", async () => {
  return refreshAllPrices();
});
var steamReadProvider = null;
var steamReadProviderAccount = null;
var MAX_STEAM_CREDENTIAL_TABS = 5;
var STEAM_CREDENTIAL_TAB_TIMEOUT_MS = 3e3;
var steamCredentialRequestInFlight = null;
function isTrustedSteamTab(tab) {
  if (!Number.isSafeInteger(tab.id) || typeof tab.url !== "string") return false;
  try {
    const url = new URL(tab.url);
    return url.origin === STEAM_COMMUNITY_ORIGIN && !url.username && !url.password;
  } catch {
    return false;
  }
}
function withSteamCredentialTimeout(promise) {
  return new Promise((resolve) => {
    let settled = false;
    const timer = setTimeout(() => {
      settled = true;
      resolve(null);
    }, STEAM_CREDENTIAL_TAB_TIMEOUT_MS);
    promise.then(
      (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(value);
      },
      () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(null);
      }
    );
  });
}
function requestSteamPageCredential(expectedSteamId) {
  if (steamCredentialRequestInFlight?.steamId === expectedSteamId) {
    return steamCredentialRequestInFlight.promise;
  }
  const pending = performSteamPageCredentialRequest(expectedSteamId);
  const tracked = pending.finally(() => {
    if (steamCredentialRequestInFlight?.promise === tracked) {
      steamCredentialRequestInFlight = null;
    }
  });
  steamCredentialRequestInFlight = { steamId: expectedSteamId, promise: tracked };
  return tracked;
}
async function performSteamPageCredentialRequest(expectedSteamId) {
  let tabs;
  try {
    tabs = await chrome.tabs.query({ url: `${STEAM_COMMUNITY_ORIGIN}/*` });
  } catch {
    return null;
  }
  const request = {
    type: "REQUEST_STEAM_PAGE_CREDENTIAL",
    version: 1
  };
  const candidates = tabs.filter(isTrustedSteamTab).slice(0, MAX_STEAM_CREDENTIAL_TABS);
  const responses = await Promise.all(candidates.map(async (tab) => {
    try {
      const response = await withSteamCredentialTimeout(
        chrome.tabs.sendMessage(tab.id, request)
      );
      return normalizeSteamPageCredentialResponse(response);
    } catch {
      return null;
    }
  }));
  const now = Date.now();
  const matching = responses.filter((credential) => credential?.pageSteamId === expectedSteamId && !isSteamTokenExpired(credential.pageAccessToken, now)).sort((a, b) => (steamTokenExpiresAt(b.pageAccessToken) ?? 0) - (steamTokenExpiresAt(a.pageAccessToken) ?? 0))[0];
  if (matching) return matching;
  if (responses.some((credential) => credential?.pageSteamId === expectedSteamId)) return null;
  if (responses.some((credential) => credential !== null)) {
    throw new Error("STEAM_ACCOUNT_MISMATCH");
  }
  return null;
}
async function getSteamReadProvider(expectedSteamId, pageCredential) {
  let pageSteamId = pageCredential?.steamId;
  let pageToken = pageCredential?.token;
  if (!pageSteamId && !pageToken && expectedSteamId && steamReadProvider && steamReadProviderAccount === expectedSteamId && steamReadProvider.hasUsableAccessToken?.()) {
    return steamReadProvider;
  }
  if (!pageSteamId && !pageToken && expectedSteamId) {
    const firstParty = await requestSteamPageCredential(expectedSteamId);
    if (firstParty) {
      pageSteamId = firstParty.pageSteamId;
      pageToken = firstParty.pageAccessToken;
    }
  }
  const session = pageSteamId && pageToken ? { ok: true, value: { isLoggedIn: true, steamId: pageSteamId } } : await fetchSteamSession();
  if (!session.ok || !session.value.isLoggedIn || !session.value.steamId) {
    clearSteamReadProvider();
    throw session.ok ? new SteamSignedOutError() : new Error("STEAM_SESSION_REQUIRED");
  }
  const actualSteamId = session.value.steamId;
  if (expectedSteamId && actualSteamId !== expectedSteamId) {
    clearSteamReadProvider();
    throw new Error("STEAM_ACCOUNT_MISMATCH");
  }
  if (!steamReadProvider || steamReadProviderAccount !== actualSteamId) {
    clearSteamReadProvider();
    steamReadProvider = createSteamReadSessionProvider({
      steamId: actualSteamId,
      requestFirstPartyCredential: async () => {
        const credential = await requestSteamPageCredential(actualSteamId);
        return credential ? { token: credential.pageAccessToken, steamId: credential.pageSteamId } : null;
      }
    });
    steamReadProviderAccount = actualSteamId;
  }
  if (pageToken && pageSteamId) {
    steamReadProvider.offerAccessToken(pageToken, pageSteamId);
  }
  return steamReadProvider;
}
function clearSteamReadProvider() {
  steamReadProvider?.forgetSession();
  steamReadProvider = null;
  steamReadProviderAccount = null;
}
var SteamSignedOutError = class extends Error {
  constructor() {
    super("STEAM_SESSION_REQUIRED");
  }
};
function openSteamForPass() {
  return resolvePassSteamAccess({
    readCsboardAccount: readAccountForSync,
    openReader: (expectedSteamId) => getSteamReadProvider(expectedSteamId),
    isSignedOut: (error) => error instanceof SteamSignedOutError
  });
}
async function noteSteamSession(verdict) {
  try {
    const previous = await writeSteamSessionState(verdict);
    await repaintActionBadge();
    return previous;
  } catch (error) {
    logger19.warn("Could not record the Steam login state", { error: String(error) });
    return null;
  }
}
var steamSessionRecheck = null;
function recheckSteamSession() {
  if (!steamSessionRecheck) {
    steamSessionRecheck = performSteamSessionRecheck().finally(() => {
      steamSessionRecheck = null;
    });
  }
  return steamSessionRecheck;
}
async function performSteamSessionRecheck() {
  const access = await openSteamForPass();
  if (access.state === "unreachable") return readSteamSessionState();
  const verdict = access.state;
  const previous = await noteSteamSession(verdict);
  if (verdict === "ok" && previous?.state === "missing") {
    void runP2PTrackingPass().catch((error) => {
      logger19.warn("P2P pass after Steam login failed", { error: String(error) });
    });
  }
  return readSteamSessionState();
}
var STEAM_PAGE_RECHECK_MIN_INTERVAL_MS = 3e4;
var STEAM_KEEPALIVE_ALARM = "steam-session-keepalive";
var STEAM_KEEPALIVE_MINUTES = 30;
async function keepSteamSessionAlive() {
  const granted = await chrome.permissions.contains({ origins: STEAM_LOGIN_REFRESH_ORIGINS }).catch(() => false);
  if (!granted) return;
  const session = await fetchSteamSession();
  if (!session.ok || !session.value.isLoggedIn) return;
  if ((await readSteamSessionState()).state === "missing") await recheckSteamSession();
}
var PORTFOLIO_UI_STATUS_KEY = "csboard_portfolio_ui_status_v1";
var EMPTY_PORTFOLIO_UI_STATUS = {
  lastAttemptedAt: null,
  lastSuccessfulAt: null,
  sourceRecords: {},
  sourceErrors: {},
  sourceWarnings: {}
};
var gatewayDeviceKeys = null;
var getGatewayController = createRetryingLazyPromise(async () => {
  const buildConfig = readGatewayBuildConfig();
  const apiBase = await getApiBase();
  const origin = new URL(apiBase).origin;
  if (!buildConfig.allowedOrigins.includes(origin)) {
    throw new Error("GATEWAY_ORIGIN_NOT_PINNED");
  }
  const deviceKeys = getGatewayDeviceKeys();
  const client = new ProtectedGatewayClient({
    gatewayOrigin: origin,
    allowedGatewayOrigins: buildConfig.allowedOrigins,
    pinnedDiscoveryRoot: buildConfig.pinnedRoot,
    extensionId: chrome.runtime.id,
    extensionVersion: chrome.runtime.getManifest().version
  }, deviceKeys);
  return new GatewayController({
    client,
    deviceKeys,
    extensionVersion: chrome.runtime.getManifest().version,
    createSteamProvider: (steamId) => getSteamReadProvider(steamId),
    getEnabledSources: async () => {
      const settings = await getSettings();
      if (!settings.portfolioSyncEnabled || !hasEnabledPortfolioSource(settings)) {
        throw new Error("PORTFOLIO_SYNC_NOT_ENABLED");
      }
      return portfolioCollectorSources(settings);
    }
  });
});
function getGatewayDeviceKeys() {
  gatewayDeviceKeys ??= new IndexedDbDeviceKeyStore();
  return gatewayDeviceKeys;
}
function hasEnabledPortfolioSource(settings) {
  return settings.portfolioSources.inventory || settings.portfolioSources.tradeHistory;
}
function portfolioCollectorSources(settings) {
  return {
    inventory: settings.portfolioSyncEnabled && settings.portfolioSources.inventory,
    tradeHistory: settings.portfolioSyncEnabled && settings.portfolioSources.tradeHistory,
    tradeOffers: settings.portfolioSyncEnabled && settings.portfolioSources.tradeHistory
  };
}
async function readStoredPortfolioUiStatus() {
  const result = await chrome.storage.local.get(PORTFOLIO_UI_STATUS_KEY);
  const raw = result[PORTFOLIO_UI_STATUS_KEY];
  if (!raw || typeof raw !== "object") return EMPTY_PORTFOLIO_UI_STATUS;
  const safeTimestamp = (value) => typeof value === "number" && Number.isSafeInteger(value) && value > 0 ? value : null;
  const sourceRecords = {};
  if (raw.sourceRecords && typeof raw.sourceRecords === "object") {
    for (const source of ["inventory", "tradeHistory"]) {
      const count = raw.sourceRecords[source];
      if (typeof count === "number" && Number.isSafeInteger(count) && count >= 0) {
        sourceRecords[source] = count;
      }
    }
  }
  const sourceErrors = {};
  if (raw.sourceErrors && typeof raw.sourceErrors === "object") {
    for (const source of ["inventory", "tradeHistory"]) {
      const code = raw.sourceErrors[source];
      if (typeof code === "string" && /^[A-Z0-9_-]{1,96}$/.test(code)) {
        sourceErrors[source] = code;
      }
    }
  }
  const sourceWarnings = {};
  if (raw.sourceWarnings && typeof raw.sourceWarnings === "object") {
    for (const source of ["inventory", "tradeHistory"]) {
      const code = raw.sourceWarnings[source];
      if (typeof code === "string" && /^[A-Z0-9_-]{1,96}$/.test(code)) {
        sourceWarnings[source] = code;
      }
    }
  }
  const allowedOverrides = /* @__PURE__ */ new Set(["revoked", "mismatch", "error"]);
  return {
    lastAttemptedAt: safeTimestamp(raw.lastAttemptedAt),
    lastSuccessfulAt: safeTimestamp(raw.lastSuccessfulAt),
    sourceRecords,
    sourceErrors,
    sourceWarnings,
    ...typeof raw.errorCode === "string" && /^[A-Z0-9_-]{1,96}$/.test(raw.errorCode) ? { errorCode: raw.errorCode } : {},
    ...raw.connectionOverride && allowedOverrides.has(raw.connectionOverride) ? { connectionOverride: raw.connectionOverride } : {}
  };
}
async function writeStoredPortfolioUiStatus(status) {
  await chrome.storage.local.set({ [PORTFOLIO_UI_STATUS_KEY]: status });
}
function safePortfolioErrorCode(error) {
  const message = error instanceof Error ? error.message : "";
  if (message === "STEAM_SESSION_REQUIRED") return "STEAM_SESSION_REQUIRED";
  if (message === "STEAM_ACCOUNT_MISMATCH") return "STEAM_ACCOUNT_MISMATCH";
  if (message === "PORTFOLIO_SYNC_NOT_ENABLED") return "SYNC_NOT_ENABLED";
  if (message === "DEVICE_REVOKED") return "DEVICE_REVOKED";
  if (message === "GATEWAY_BUILD_CONFIG_UNAVAILABLE" || message === "GATEWAY_BUILD_CONFIG_INVALID" || message === "GATEWAY_ORIGIN_NOT_PINNED") {
    return "GATEWAY_UNCONFIGURED";
  }
  if (error instanceof GatewayPayloadError && error.safeContext["reason"] === "steam-session-unavailable") {
    return "STEAM_SESSION_REQUIRED";
  }
  return "SYNC_FAILED";
}
function sourceStatus(source, enabled, runtimeState, stored) {
  if (source === "tradeOffers") {
    return { enabled: false, state: "disabled" };
  }
  if (source === "marketHistory") {
    return { enabled: false, state: "disabled", errorCode: "NOT_AVAILABLE_IN_1_1" };
  }
  if (!enabled) return { enabled: false, state: "disabled" };
  const sourceError = stored.sourceErrors[source];
  const sourceWarning = stored.sourceWarnings[source];
  const state = runtimeState === "syncing" ? "running" : runtimeState === "error" ? "error" : sourceError ? "error" : stored.lastSuccessfulAt ? "success" : "idle";
  return {
    enabled: true,
    state,
    ...stored.sourceRecords[source] !== void 0 ? { records: stored.sourceRecords[source] } : {},
    ...state === "error" && (sourceError ?? stored.errorCode) ? { errorCode: sourceError ?? stored.errorCode } : {},
    ...state !== "error" && sourceWarning ? { warningCode: sourceWarning } : {}
  };
}
async function buildPortfolioPopupStatus() {
  const [settings, stored, autoSync] = await Promise.all([
    getSettings(),
    readStoredPortfolioUiStatus(),
    readPortfolioAutoSyncState().catch(() => EMPTY_PORTFOLIO_AUTO_SYNC_STATE)
  ]);
  let registration = null;
  try {
    registration = await getGatewayDeviceKeys().getRegistration();
  } catch {
  }
  let runtimeState = "idle";
  let pending = 0;
  let controllerFailure;
  try {
    const status = await (await getGatewayController()).status();
    runtimeState = status.syncState;
    pending = status.pendingEncryptedRequests;
    controllerFailure = status.lastFailureCode;
  } catch (error) {
    if (registration) {
      runtimeState = "error";
      controllerFailure = safePortfolioErrorCode(error);
    }
  }
  const errorCode = controllerFailure ?? stored.errorCode;
  const connectionState = !registration ? "unpaired" : controllerFailure === "device-revoked" || stored.connectionOverride === "revoked" ? "revoked" : stored.connectionOverride === "mismatch" ? "mismatch" : runtimeState === "error" || stored.connectionOverride === "error" ? "error" : "paired";
  const effectiveState = connectionState === "paired" ? runtimeState : "error";
  return {
    ...DEFAULT_PORTFOLIO_STATUS,
    connectionState,
    steamId: registration?.steamId ?? null,
    paused: !settings.portfolioSyncEnabled,
    sources: {
      inventory: sourceStatus("inventory", settings.portfolioSources.inventory, effectiveState, stored),
      tradeOffers: sourceStatus("tradeOffers", false, effectiveState, stored),
      tradeHistory: sourceStatus("tradeHistory", settings.portfolioSources.tradeHistory, effectiveState, stored),
      marketHistory: sourceStatus("marketHistory", false, effectiveState, stored)
    },
    lastAttemptedAt: stored.lastAttemptedAt,
    lastSuccessfulAt: stored.lastSuccessfulAt,
    queuedRecords: pending,
    retryAt: registration && settings.portfolioSyncEnabled && hasEnabledPortfolioSource(settings) && !autoSync.suspended ? autoSync.nextAttemptAt : null,
    ...errorCode ? { errorCode } : {}
  };
}
router.on("FETCH_TRADE_HISTORY", async (msg) => {
  const provider = await getSteamReadProvider();
  const startAfterTime = msg.data.startAfterTime;
  const startAfterTradeId = msg.data.startAfterTradeId;
  const hasTimeCursor = startAfterTime !== void 0 && startAfterTime !== 0;
  const hasTradeCursor = startAfterTradeId !== void 0 && startAfterTradeId !== "0";
  if (hasTimeCursor !== hasTradeCursor) throw new Error("INVALID_TRADE_HISTORY_CURSOR");
  const result = await provider.readRecentTrades(msg.data.maxTrades, {
    includeTotal: true,
    ...hasTimeCursor && hasTradeCursor ? {
      cursor: {
        startAfterTime,
        startAfterTradeId
      }
    } : {}
  });
  const trades = result.trades;
  await priceEngine.init();
  const settings = priceEngine.getSettings();
  const priceOf = (marketHashName, dopplerPhase) => priceEngine.getPrice(marketHashName, dopplerPhase);
  const enriched = trades.map((trade) => ({
    ...priceHistoryTrade(trade, result, priceOf),
    priceSource: settings.priceSource
  }));
  const last = trades.length > 0 ? trades[trades.length - 1] : void 0;
  return {
    trades: enriched,
    totalTrades: result.totalTrades ?? enriched.length,
    hasMore: result.hasMore === true,
    ...last ? { lastTradeId: last.tradeId, lastTradeTime: last.occurredAt } : {}
  };
});
router.on("OPEN_TRADE_HISTORY", async () => {
  chrome.tabs.create({ url: chrome.runtime.getURL("pages/trade-history.html") });
  return { ok: true };
});
router.on("GET_TRADE_HISTORY_SYNC_STATE", async () => {
  const data = await chrome.storage.local.get([
    "csboard_trade_history_cursor",
    "csboard_trade_history_last_sync"
  ]);
  return {
    cursor: data["csboard_trade_history_cursor"] || null,
    lastSync: data["csboard_trade_history_last_sync"] || null
  };
});
router.on("GET_PRICE_ENGINE_STATUS", async () => {
  await priceEngine.init();
  const settings = priceEngine.getSettings();
  return {
    loaded: priceEngine.isLoaded,
    count: priceEngine.itemCount,
    lastFetched: await priceEngine.getLastFetched(),
    currency: settings.currency,
    priceSource: settings.priceSource
  };
});
var SETTINGS_SYNC_STATUS_KEY = "csboard_settings_sync_status_v2";
function toPopupSettings(settings) {
  return {
    schemaVersion: POPUP_SETTINGS_SCHEMA_VERSION,
    currency: isSupportedCurrency(settings.currency) ? settings.currency : DEFAULT_POPUP_SETTINGS.currency,
    priceSource: isSupportedPriceSource(settings.priceSource) ? settings.priceSource : DEFAULT_POPUP_SETTINGS.priceSource,
    // `!== false` rather than a plain read: a profile stored before this switch
    // existed has no key, and an absent master switch must mean ON.
    enhancementsEnabled: settings.enhancementsEnabled !== false,
    salesNotifications: settings.salesNotifications !== false,
    // `=== true`: an absent key is a profile from before the switch, and it is off.
    autoAcceptGifts: settings.autoAcceptGifts === true,
    followCsboardSettings: settings.followCsboardSettings,
    // Same reasoning as the master above: a profile stored before the per-site
    // split has no key, and Steam has drawn by default since 1.0.
    showOnSteam: settings.showOnSteam !== false,
    showCsboardPricesOnCsfloat: settings.showCsboardPricesOnCsfloat,
    showBetterBuffOnBuff: settings.showBetterBuffOnBuff,
    portfolioSyncEnabled: settings.portfolioSyncEnabled,
    portfolioSources: {
      ...settings.portfolioSources,
      tradeOffers: false,
      marketHistory: false
    }
  };
}
async function getPreferenceSyncStatus() {
  const result = await chrome.storage.local.get(SETTINGS_SYNC_STATUS_KEY);
  const candidate = result[SETTINGS_SYNC_STATUS_KEY];
  const allowed = /* @__PURE__ */ new Set(["idle", "syncing", "success", "warning", "error", "signed_out"]);
  return {
    state: candidate?.state && allowed.has(candidate.state) ? candidate.state : "idle",
    lastSyncedAt: typeof candidate?.lastSyncedAt === "number" && candidate.lastSyncedAt > 0 ? candidate.lastSyncedAt : null,
    ...typeof candidate?.warningCode === "string" && candidate.warningCode.length <= 96 ? { warningCode: candidate.warningCode } : {}
  };
}
async function setPreferenceSyncStatus(status) {
  await chrome.storage.local.set({ [SETTINGS_SYNC_STATUS_KEY]: status });
}
function validateSettingsPatch(value, currentSettings) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("INVALID_SETTINGS_PATCH");
  }
  const record = value;
  const allowed = /* @__PURE__ */ new Set([
    "currency",
    "priceSource",
    "enhancementsEnabled",
    "salesNotifications",
    "autoAcceptGifts",
    "followCsboardSettings",
    "showOnSteam",
    "showCsboardPricesOnCsfloat",
    "showBetterBuffOnBuff",
    "portfolioSyncEnabled",
    "portfolioSources"
  ]);
  if (Object.keys(record).some((key) => !allowed.has(key))) {
    throw new Error("INVALID_SETTINGS_PATCH");
  }
  const patch = {};
  if (record["currency"] !== void 0) {
    if (!isSupportedCurrency(record["currency"])) throw new Error("INVALID_CURRENCY");
    patch.currency = record["currency"];
  }
  if (record["priceSource"] !== void 0) {
    if (!isSupportedPriceSource(record["priceSource"])) throw new Error("INVALID_PRICE_SOURCE");
    patch.priceSource = record["priceSource"];
  }
  for (const key of [
    "enhancementsEnabled",
    "salesNotifications",
    "autoAcceptGifts",
    "followCsboardSettings",
    "showOnSteam",
    "showCsboardPricesOnCsfloat",
    "showBetterBuffOnBuff",
    "portfolioSyncEnabled"
  ]) {
    if (record[key] !== void 0) {
      if (typeof record[key] !== "boolean") throw new Error("INVALID_SETTINGS_PATCH");
      patch[key] = record[key];
    }
  }
  if (record["portfolioSources"] !== void 0) {
    const sources = record["portfolioSources"];
    if (!sources || typeof sources !== "object" || Array.isArray(sources)) {
      throw new Error("INVALID_PORTFOLIO_SOURCES");
    }
    const sourceRecord = sources;
    const sourceKeys = ["inventory", "tradeOffers", "tradeHistory", "marketHistory"];
    if (Object.keys(sourceRecord).some((key) => !sourceKeys.includes(key))) {
      throw new Error("INVALID_PORTFOLIO_SOURCES");
    }
    const next = { ...currentSettings.portfolioSources };
    for (const key of sourceKeys) {
      if (sourceRecord[key] !== void 0) {
        if (typeof sourceRecord[key] !== "boolean") throw new Error("INVALID_PORTFOLIO_SOURCES");
        if ((key === "tradeOffers" || key === "marketHistory") && sourceRecord[key]) {
          throw new Error(key === "tradeOffers" ? "TRADE_OFFERS_MANAGED_AUTOMATICALLY" : "MARKET_HISTORY_NOT_AVAILABLE");
        }
        next[key] = sourceRecord[key];
      }
    }
    patch.portfolioSources = next;
  }
  return patch;
}
router.on("GET_EXTENSION_SETTINGS", async (msg, sender) => {
  requirePopupSender(sender);
  if (msg.version !== 2) throw new Error("UNSUPPORTED_SETTINGS_VERSION");
  return {
    settings: toPopupSettings(await getSettings()),
    sync: await getPreferenceSyncStatus()
  };
});
router.on("UPDATE_EXTENSION_SETTINGS", async (msg, sender) => {
  requirePopupSender(sender);
  if (msg.version !== 2) throw new Error("UNSUPPORTED_SETTINGS_VERSION");
  const currentSettings = await getSettings();
  const patch = validateSettingsPatch(msg.data.patch, currentSettings);
  if (portfolioUnpairing && patch.portfolioSyncEnabled === true) {
    throw new Error("UNPAIR_IN_PROGRESS");
  }
  const settings = await updateSettings(patch);
  if (patch.autoAcceptGifts !== void 0 && patch.autoAcceptGifts !== currentSettings.autoAcceptGifts) {
    await shareLocalGiftFlip(patch.autoAcceptGifts);
  }
  if (patch.portfolioSyncEnabled === true) {
    allowPortfolioUploadsAfterExplicitConsent();
  }
  if (!settings.portfolioSyncEnabled || !hasEnabledPortfolioSource(settings)) {
    await clearPortfolioAutoSyncState().catch((error) => {
      logger19.warn("Could not clear automatic portfolio sync state", { error: String(error) });
    });
  }
  await priceEngine.init();
  await priceEngine.updateSettings({
    currency: settings.currency,
    priceSource: isSupportedPriceSource(settings.priceSource) ? settings.priceSource : DEFAULT_POPUP_SETTINGS.priceSource
  });
  const sync = msg.data.syncFromCsboardNow && settings.followCsboardSettings ? await syncSettingsFromSite(true) : await getPreferenceSyncStatus();
  return { success: true, settings: toPopupSettings(await getSettings()), sync };
});
router.on("GET_PORTFOLIO_SYNC_STATUS", async (msg, sender) => {
  requirePopupSender(sender);
  if (msg.version !== 1) throw new Error("UNSUPPORTED_PORTFOLIO_VERSION");
  return { status: await buildPortfolioPopupStatus() };
});
router.on("PAIR_DEVICE", (msg, sender) => {
  requirePopupSender(sender);
  if (msg.version !== 1) return Promise.reject(new Error("UNSUPPORTED_PORTFOLIO_VERSION"));
  return pairPortfolioDevice(msg.data.code);
});
function pairPortfolioDevice(code) {
  if (portfolioUnpairing) return Promise.reject(new Error("UNPAIR_IN_PROGRESS"));
  if (portfolioPairingInFlight) return Promise.reject(new Error("PAIR_IN_PROGRESS"));
  const epoch = portfolioSyncEpoch;
  const pending = performPortfolioPairing(code, epoch);
  const tracked = pending.finally(() => {
    if (portfolioPairingInFlight === tracked) portfolioPairingInFlight = null;
  });
  portfolioPairingInFlight = tracked;
  return tracked;
}
async function performPortfolioPairing(code, epoch) {
  assertPortfolioPairingEpoch(epoch);
  const controller = await getGatewayController();
  assertPortfolioPairingEpoch(epoch);
  if ((await controller.status()).paired) throw new Error("ALREADY_PAIRED");
  assertPortfolioPairingEpoch(epoch);
  await preparePortfolioPairing();
  assertPortfolioPairingEpoch(epoch);
  await controller.pair(code);
  assertPortfolioPairingEpoch(epoch);
  const pairedEpoch = portfolioSyncEpoch;
  assertPortfolioPairingEpoch(pairedEpoch);
  await writeStoredPortfolioUiStatus({
    ...EMPTY_PORTFOLIO_UI_STATUS,
    sourceRecords: {},
    sourceErrors: {},
    sourceWarnings: {}
  });
  assertPortfolioPairingEpoch(pairedEpoch);
  return { status: await buildPortfolioPopupStatus() };
}
async function preparePortfolioPairing() {
  await updateSettings({
    portfolioSyncEnabled: false,
    portfolioSources: { ...DEFAULT_POPUP_SETTINGS.portfolioSources }
  });
  await clearPortfolioAutoSyncState();
  await clearGatewayOutbox();
}
var portfolioSyncEpoch = 0;
var portfolioUnpairing = false;
var portfolioUploadsBlocked = false;
var portfolioSyncInFlight = null;
var portfolioAutomaticSyncInFlight = null;
var portfolioPairingInFlight = null;
function beginPortfolioUnpairFence() {
  portfolioSyncEpoch += 1;
  portfolioUnpairing = true;
  portfolioUploadsBlocked = true;
  return portfolioSyncEpoch;
}
function finishPortfolioUnpairAttempt() {
  portfolioUnpairing = false;
}
function allowPortfolioUploadsAfterExplicitConsent() {
  if (!portfolioUploadsBlocked) return;
  portfolioUploadsBlocked = false;
  portfolioSyncEpoch += 1;
}
function assertPortfolioSyncEpoch(epoch) {
  if (portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) {
    throw new PortfolioSyncCancelledError();
  }
}
function assertPortfolioPairingEpoch(epoch) {
  if (portfolioUnpairing || epoch !== portfolioSyncEpoch) {
    throw new PortfolioSyncCancelledError();
  }
}
router.on("UNPAIR_DEVICE", async (msg, sender) => {
  requirePopupSender(sender);
  if (msg.version !== 1) throw new Error("UNSUPPORTED_PORTFOLIO_VERSION");
  beginPortfolioUnpairFence();
  const syncToFence = portfolioSyncInFlight;
  const automaticSyncToFence = portfolioAutomaticSyncInFlight;
  const pairingUiToFence = portfolioPairingInFlight;
  const controllerPromise = getGatewayController();
  let localDisableError;
  let controllerUnpairError;
  let localCleanupError;
  const disableLocalUploads = updateSettings({
    portfolioSyncEnabled: false,
    portfolioSources: { ...DEFAULT_POPUP_SETTINGS.portfolioSources }
  }).catch((error) => {
    localDisableError = error;
  });
  try {
    try {
      const controller = await controllerPromise;
      await controller.unpair();
    } catch (error) {
      controllerUnpairError = error;
    }
  } finally {
    await disableLocalUploads;
    await Promise.allSettled([
      syncToFence,
      automaticSyncToFence,
      pairingUiToFence
    ].filter((pending) => pending !== null));
    clearSteamReadProvider();
    const cleanupOutcomes = await Promise.allSettled([
      clearLocalPortfolioPairingArtifacts(),
      chrome.storage.local.remove([
        PORTFOLIO_UI_STATUS_KEY,
        PORTFOLIO_AUTO_SYNC_STATE_KEY
      ])
    ]);
    if (cleanupOutcomes.some((outcome) => outcome.status === "rejected")) {
      localCleanupError = new Error("LOCAL_UNPAIR_CLEANUP_FAILED");
    }
    finishPortfolioUnpairAttempt();
  }
  if (localCleanupError) throw localCleanupError;
  if (localDisableError) throw localDisableError;
  if (controllerUnpairError) throw controllerUnpairError;
  return { status: await buildPortfolioPopupStatus() };
});
async function clearLocalPortfolioPairingArtifacts() {
  const outcomes = await Promise.allSettled([
    clearGatewayOutbox(),
    getGatewayDeviceKeys().deleteIdentity()
  ]);
  if (outcomes.some((outcome) => outcome.status === "rejected")) {
    throw new Error("LOCAL_PAIRING_ARTIFACT_CLEANUP_FAILED");
  }
}
function portfolioSyncSuccessStatus(previous, settings, result, attemptedAt, successfulAt) {
  const failedSources = new Set(result.failedSources);
  const sourceRecords = {
    ...previous.sourceRecords
  };
  delete sourceRecords.tradeOffers;
  delete sourceRecords.marketHistory;
  if (settings.portfolioSources.inventory && !failedSources.has("inventory")) {
    sourceRecords.inventory = result.inventoryItems;
  }
  if (settings.portfolioSources.tradeHistory && !failedSources.has("tradeHistory")) {
    sourceRecords.tradeHistory = result.trades;
  }
  const sourceWarnings = {};
  if (settings.portfolioSources.tradeHistory && !failedSources.has("tradeHistory")) {
    if (result.warningCodes.includes("TRADE_HISTORY_TRUNCATED")) {
      sourceWarnings.tradeHistory = "TRADE_HISTORY_TRUNCATED";
    } else if (result.warningCodes.includes("OVERSIZED_RECORDS_DROPPED")) {
      sourceWarnings.tradeHistory = "OVERSIZED_RECORDS_DROPPED";
    }
  }
  return {
    lastAttemptedAt: attemptedAt,
    lastSuccessfulAt: successfulAt,
    sourceRecords,
    sourceErrors: Object.fromEntries(
      result.failedSources.filter((source) => source !== "tradeOffers").map((source) => [
        source,
        result.sourceFailureCodes[source] ?? "STEAM_READ_FAILED"
      ])
    ),
    sourceWarnings
  };
}
async function runPortfolioSync(epoch = portfolioSyncEpoch) {
  if (portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) {
    throw new PortfolioSyncCancelledError();
  }
  if (portfolioSyncInFlight) return portfolioSyncInFlight;
  const pending = performPortfolioSync(epoch);
  const tracked = pending.finally(() => {
    if (portfolioSyncInFlight === tracked) portfolioSyncInFlight = null;
  });
  portfolioSyncInFlight = tracked;
  return tracked;
}
async function performPortfolioSync(epoch) {
  const settings = await getSettings();
  assertPortfolioSyncEpoch(epoch);
  const previous = await readStoredPortfolioUiStatus();
  assertPortfolioSyncEpoch(epoch);
  const attemptedAt = Date.now();
  const { errorCode: _cleared, ...carried } = previous;
  assertPortfolioSyncEpoch(epoch);
  await writeStoredPortfolioUiStatus({
    ...carried,
    lastAttemptedAt: attemptedAt,
    sourceRecords: previous.sourceRecords,
    sourceErrors: previous.sourceErrors,
    sourceWarnings: previous.sourceWarnings
  });
  assertPortfolioSyncEpoch(epoch);
  if (!settings.portfolioSyncEnabled || !hasEnabledPortfolioSource(settings)) {
    assertPortfolioSyncEpoch(epoch);
    await writeStoredPortfolioUiStatus({
      ...carried,
      lastAttemptedAt: attemptedAt,
      sourceRecords: previous.sourceRecords,
      sourceErrors: previous.sourceErrors,
      sourceWarnings: previous.sourceWarnings,
      errorCode: "SYNC_NOT_ENABLED"
    });
    assertPortfolioSyncEpoch(epoch);
    throw new Error("PORTFOLIO_SYNC_NOT_ENABLED");
  }
  try {
    const controller = await getGatewayController();
    assertPortfolioSyncEpoch(epoch);
    const result = await controller.syncNow();
    assertPortfolioSyncEpoch(epoch);
    await writeStoredPortfolioUiStatus(portfolioSyncSuccessStatus(
      previous,
      settings,
      result,
      attemptedAt,
      Date.now()
    ));
    assertPortfolioSyncEpoch(epoch);
  } catch (error) {
    if (error instanceof PortfolioSyncCancelledError || epoch !== portfolioSyncEpoch) {
      throw new PortfolioSyncCancelledError();
    }
    const safeCode = safePortfolioErrorCode(error);
    let connectionOverride;
    if (safeCode === "STEAM_ACCOUNT_MISMATCH") connectionOverride = "mismatch";
    try {
      const status = await (await getGatewayController()).status();
      assertPortfolioSyncEpoch(epoch);
      if (status.lastFailureCode === "device-revoked") connectionOverride = "revoked";
    } catch {
      if (!connectionOverride) connectionOverride = "error";
    }
    assertPortfolioSyncEpoch(epoch);
    await writeStoredPortfolioUiStatus({
      ...previous,
      lastAttemptedAt: attemptedAt,
      sourceRecords: previous.sourceRecords,
      sourceErrors: previous.sourceErrors,
      sourceWarnings: previous.sourceWarnings,
      errorCode: safeCode,
      ...connectionOverride ? { connectionOverride } : {}
    });
    assertPortfolioSyncEpoch(epoch);
    throw error;
  }
}
router.on("RUN_MANUAL_SYNC", async (msg, sender) => {
  requirePopupSender(sender);
  if (msg.version !== 1) throw new Error("UNSUPPORTED_PORTFOLIO_VERSION");
  await runPortfolioSync();
  await clearPortfolioAutoSyncState().catch((error) => {
    logger19.warn("Could not clear automatic portfolio sync state", { error: String(error) });
  });
  return { status: await buildPortfolioPopupStatus() };
});
router.on("FETCH_INVENTORY_WITH_PROPERTIES", async (msg) => {
  const contextId = msg.data.contextId ?? "2";
  if (contextId !== "2" && contextId !== "16") throw new Error("INVALID_CONTEXT");
  const provider = await getSteamReadProvider(msg.data.steamId, {
    token: msg.data.pageAccessToken,
    steamId: msg.data.pageSteamId
  });
  const result = await provider.readInventoryContext(contextId);
  const items = result.items.map((item) => ({
    assetid: item.assetId,
    classid: item.classId,
    instanceid: item.instanceId,
    appid: item.appId,
    contextid: item.contextId,
    amount: item.amount,
    name: item.name ?? item.marketHashName,
    market_hash_name: item.marketHashName,
    icon_url: item.iconUrl ?? "",
    tradable: item.tradable ? 1 : 0,
    marketable: item.marketable ? 1 : 0,
    tags: [],
    descriptions: [],
    owner_descriptions: [],
    actions: [],
    floatValue: item.floatValue ?? null,
    paintSeed: item.paintSeed ?? null,
    defIndex: item.defIndex ?? null,
    paintIndex: item.paintIndex ?? null
  }));
  return { items, totalCount: items.length };
});
router.on("UPDATE_PRICE_SETTINGS", async (msg) => {
  await priceEngine.init();
  const patch = {};
  if (msg.data.currency !== void 0) {
    if (!isSupportedCurrency(msg.data.currency)) throw new Error("INVALID_CURRENCY");
    patch.currency = msg.data.currency;
  }
  if (msg.data.priceSource !== void 0) {
    if (!isSupportedPriceSource(msg.data.priceSource)) throw new Error("INVALID_PRICE_SOURCE");
    patch.priceSource = msg.data.priceSource;
  }
  await priceEngine.updateSettings(patch);
  return { success: true };
});
router.on("GET_STEAM_READ_SESSION_STATUS", async () => {
  return { ready: steamReadProvider !== null };
});
router.on("CHECK_STEAM_SESSION", async (msg, sender) => {
  requirePopupSender(sender);
  if (msg.version !== 1) throw new Error("UNSUPPORTED_STEAM_SESSION_VERSION");
  const current = await readSteamSessionState();
  if (current.state !== "missing") return current;
  return recheckSteamSession();
});
chrome.permissions.onAdded.addListener((permissions) => {
  if (!permissions.origins?.some((origin) => origin.includes("steampowered.com"))) return;
  void readSteamSessionState().then((current) => current.state === "missing" ? recheckSteamSession() : current).catch((error) => {
    logger19.warn("Steam login re-check after the grant failed", { error: String(error) });
  });
});
router.on("OFFER_STEAM_PAGE_CREDENTIAL", async (msg, sender) => {
  if (msg.version !== 1 || !isTrustedSteamPageSender(sender, chrome.runtime.id)) {
    throw new Error("INVALID_STEAM_PAGE_SENDER");
  }
  const credential = normalizeSteamPageCredential(msg.data);
  if (!credential) throw new Error("INVALID_STEAM_PAGE_CREDENTIAL");
  void readSteamSessionState().then((current) => {
    if (current.state === "missing" && (current.checkedAt === null || Date.now() - current.checkedAt > STEAM_PAGE_RECHECK_MIN_INTERVAL_MS)) {
      return recheckSteamSession();
    }
    return void 0;
  }).catch((error) => {
    logger19.warn("Steam login recheck failed", { error: String(error) });
  });
  const [registration, settings] = await Promise.all([
    getGatewayDeviceKeys().getRegistration().catch(() => null),
    getSettings()
  ]);
  if (!registration || !settings.portfolioSyncEnabled || !hasEnabledPortfolioSource(settings)) {
    return { accepted: true, syncTriggered: false };
  }
  await getSteamReadProvider(registration.steamId, {
    token: credential.pageAccessToken,
    steamId: credential.pageSteamId
  });
  const syncTriggered = await runCredentialAssistedPortfolioSync(
    registration.pairedAt,
    registration.steamId,
    credential
  );
  return { accepted: true, syncTriggered };
});
router.on("GET_TRADE_HOLD_ITEMS", async (msg) => {
  const result = await getTradeHoldItems(msg.data.steamId);
  if (result.ok) {
    return result.value;
  }
  logger19.error("Failed to fetch trade hold items", {
    steamId: msg.data.steamId,
    error: result.error.message
  });
  return {
    items: [],
    totalOnHold: 0,
    fetchedAt: Date.now()
  };
});
router.on("CLEAR_STEAM_READ_SESSION", async () => {
  clearSteamReadProvider();
  logger19.info("Private Steam read session cleared");
  return { success: true };
});
router.on("FETCH_STEAM_TRADE_OFFERS", async (msg) => {
  const provider = await getSteamReadProvider(msg.data?.pageSteamId, {
    token: msg.data?.pageAccessToken,
    steamId: msg.data?.pageSteamId
  });
  const includeSent = msg.data?.sent !== 0;
  const includeReceived = msg.data?.received !== 0;
  const { offers } = await provider.readTradeOffersForDisplay({
    sent: includeSent,
    received: includeReceived
  });
  const selected = offers.filter((offer) => offer.direction === "sent" ? includeSent : includeReceived);
  const rawOffers = selected.map((offer) => ({
    tradeofferid: offer.tradeofferid,
    accountid_other: offer.accountid_other,
    trade_offer_state: offer.trade_offer_state,
    time_created: offer.time_created,
    ...offer.expiration_time !== void 0 ? { expiration_time: offer.expiration_time } : {},
    ...offer.escrow_end_date !== void 0 ? { escrow_end_date: offer.escrow_end_date } : {},
    items_to_give: offer.items_to_give,
    items_to_receive: offer.items_to_receive
  }));
  const items = [];
  for (const offer of selected) {
    const collect = (sideItems, side) => {
      for (const item of sideItems) {
        items.push({
          ...item,
          // `position` already comes from the provider as the item's index
          // inside its side of the offer — the key the page matches DOM tiles
          // on. Recomputing it here would break once a row is skipped.
          name: item.name ?? item.market_hash_name,
          side,
          inOffer: offer.tradeofferid,
          accountid_other: offer.accountid_other,
          offerOrigin: offer.direction
        });
      }
    };
    collect(offer.items_to_give, "your");
    collect(offer.items_to_receive, "their");
  }
  return {
    offers: {
      trade_offers_received: rawOffers.filter((_, index) => selected[index]?.direction === "received"),
      trade_offers_sent: rawOffers.filter((_, index) => selected[index]?.direction === "sent")
    },
    items
  };
});
router.listen();
var EXTERNAL_SYNC_OBSERVE_MS = 4e3;
function externalSyncRefusalFor(error) {
  const code = safePortfolioErrorCode(error);
  if (code === "STEAM_SESSION_REQUIRED") return "STEAM_SESSION_REQUIRED";
  if (code === "SYNC_NOT_ENABLED") return "SYNC_NOT_ENABLED";
  if (code === "DEVICE_REVOKED") return "NOT_PAIRED";
  return "SYNC_TRIGGER_FAILED";
}
var directSyncInFlight = null;
var directSyncState = "idle";
var directSyncEstablished = false;
async function uploadCsboardDirectSnapshot(body) {
  const base = await getApiBase();
  const response = await fetch(`${base}${CSBOARD_DIRECT_SYNC_PATH}`, {
    method: "POST",
    credentials: "include",
    cache: "no-store",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const parsed = await response.json().catch(() => null);
  return interpretCsboardDirectSyncResponse(response.status, parsed);
}
async function requestCsboardDirectSync() {
  if (directSyncInFlight) return { refused: "ACTION_IN_PROGRESS" };
  directSyncState = "syncing";
  const run = runCsboardDirectSync({
    readCsboardAccount: readAccountForSync,
    // The Steam id comes from csboard, never from the page and never from
    // whichever account the browser happens to be signed into: the provider
    // refuses outright when the two differ, so a snapshot can never be filed
    // under an account that did not produce it.
    openSteamReader: (steamId) => getSteamReadProvider(steamId),
    upload: uploadCsboardDirectSnapshot,
    newSyncRunId: () => crypto.randomUUID()
  }).catch(() => ({ ok: false, refused: "SYNC_TRIGGER_FAILED" }));
  const tracked = run.then((outcome) => {
    if (directSyncInFlight === tracked) directSyncInFlight = null;
    directSyncState = outcome.ok ? "idle" : "error";
    if (outcome.ok) directSyncEstablished = true;
    else logger19.warn("Direct csboard sync refused", { refused: outcome.refused });
    return outcome;
  });
  directSyncInFlight = tracked;
  const observed = await Promise.race([
    tracked,
    new Promise((resolve) => {
      setTimeout(() => resolve("pending"), EXTERNAL_SYNC_OBSERVE_MS);
    })
  ]);
  if (observed === "pending" || observed.ok) return { started: true };
  return { refused: observed.refused };
}
async function gatewaySyncAvailable(settings) {
  if (portfolioUnpairing || portfolioUploadsBlocked) return false;
  if (!settings.portfolioSyncEnabled || !hasEnabledPortfolioSource(settings)) return false;
  try {
    return (await (await getGatewayController()).status()).paired;
  } catch {
    return false;
  }
}
async function requestExternalManualSync() {
  if (portfolioSyncInFlight || directSyncInFlight) return { refused: "ACTION_IN_PROGRESS" };
  let settings;
  try {
    settings = await getSettings();
  } catch {
    return { refused: "SYNC_TRIGGER_FAILED" };
  }
  if (!await gatewaySyncAvailable(settings)) return requestCsboardDirectSync();
  if (portfolioSyncInFlight) return { refused: "ACTION_IN_PROGRESS" };
  const epoch = portfolioSyncEpoch;
  const observed = runPortfolioSync(epoch).then(
    () => null,
    (error) => error instanceof PortfolioSyncCancelledError ? "SYNC_TRIGGER_FAILED" : externalSyncRefusalFor(error)
  );
  const outcome = await Promise.race([
    observed,
    new Promise((resolve) => {
      setTimeout(() => resolve("pending"), EXTERNAL_SYNC_OBSERVE_MS);
    })
  ]);
  return outcome === "pending" || outcome === null ? { started: true } : { refused: outcome };
}
async function readExternalSyncStatus() {
  let gateway = null;
  try {
    gateway = await (await getGatewayController()).status();
  } catch {
    gateway = null;
  }
  if (gateway?.paired && directSyncState === "idle") {
    return { paired: true, syncState: gateway.syncState };
  }
  return {
    paired: gateway?.paired === true || directSyncEstablished,
    syncState: directSyncState
  };
}
registerExternalStatusRouter({
  statusAllowedOrigins: ["https://csboard.com", "https://csboard.trade"],
  pairingAllowedOrigins: ["https://csfolder.com"],
  // Both CSBOARD hosts: the two domains are one product split by geo (nginx
  // 302s an RU visitor to csboard.trade), so pinning only csboard.com would
  // leave every RU seller unable to list.
  syncAllowedOrigins: ["https://csboard.com", "https://csboard.trade"],
  extensionVersion: chrome.runtime.getManifest().version,
  // One word about the Steam login, so the site can say "log into Steam in
  // this browser" from the extension's own finding. See external-router.ts.
  readSteamSession: async () => (await readSteamSessionState()).state,
  syncHandlers: {
    requestManualSync: requestExternalManualSync,
    readSyncStatus: readExternalSyncStatus,
    // Delivery for one paid order. Takes an order id from the page and looks up
    // everything else against csboard's own record of that order — see
    // p2p-trade-send.ts for why the page is not trusted with the item.
    sendTradeForOrder: (orderId) => sendP2PTradeForOrder(orderId),
    // "I confirmed it in Guard" — look at Steam now rather than at the next
    // alarm. Same pass the schedule runs; see EXTERNAL_TRACK_NOW_MESSAGE_TYPE.
    trackTradesNow: () => runP2PTrackingPass(),
    // Обмен с доплатой. Takes a deal id from the page and reads the items, the
    // recipient and their token off csboard's record of that deal — see
    // topup-deal-send.ts for why the page is not trusted with any of it.
    sendTopUpDeal: (dealId) => sendTopUpDealTrade(dealId),
    // A trade task (super offer). Takes a task id from the page, answers at once,
    // and sends the offers csboard's record lists — see trade-task-run.ts.
    runTradeTask: async (taskId) => ({ alreadyRunning: startTradeTaskRun(taskId, { readSentOffers: readSentOffersForRun }).alreadyRunning })
  },
  handlers: {
    async isPaired() {
      if (portfolioUnpairing) return false;
      const controller = await getGatewayController();
      if (portfolioUnpairing) return false;
      return (await controller.status()).paired;
    },
    async pair(code) {
      await pairPortfolioDevice(code);
    },
    async enablePortfolioSync() {
      if (portfolioUnpairing) throw new Error("UNPAIR_IN_PROGRESS");
      await clearPortfolioAutoSyncState();
      await updateSettings({
        portfolioSyncEnabled: true,
        portfolioSources: {
          inventory: true,
          tradeOffers: false,
          tradeHistory: true,
          marketHistory: false
        }
      });
      allowPortfolioUploadsAfterExplicitConsent();
    },
    async syncNow() {
      const epoch = portfolioSyncEpoch;
      void runPortfolioSync(epoch).catch((error) => {
        if (!(error instanceof PortfolioSyncCancelledError)) {
          logger19.warn("Initial CSFolder portfolio sync did not complete", {
            error: safePortfolioErrorCode(error)
          });
        }
      });
    },
    async disablePortfolioSync() {
      portfolioUploadsBlocked = true;
      portfolioSyncEpoch += 1;
      try {
        await updateSettings({
          portfolioSyncEnabled: false,
          portfolioSources: { ...DEFAULT_POPUP_SETTINGS.portfolioSources }
        });
        await clearPortfolioAutoSyncState();
      } catch (error) {
        try {
          await (await getGatewayController()).unpair();
        } finally {
          await clearLocalPortfolioPairingArtifacts().catch(() => void 0);
        }
        throw error;
      }
    }
  }
});
async function refreshAllPrices() {
  try {
    const etag = await priceEngine.getStoredEtag();
    const headers = {
      "Accept-Encoding": "gzip"
    };
    if (etag) {
      headers["If-None-Match"] = etag;
    }
    const apiBase = await getApiBase();
    const response = await fetch(`${apiBase}/extension/prices`, {
      headers
    });
    if (response.status === 304) {
      logger19.debug("Prices unchanged (304)");
      return { success: true, count: priceEngine.itemCount };
    }
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    const newEtag = response.headers.get("ETag") || `${Date.now()}`;
    await priceEngine.storePrices(data, newEtag);
    logger19.info("Prices refreshed", { count: Object.keys(data).length });
    return { success: true, count: Object.keys(data).length };
  } catch (err) {
    logger19.error("Failed to refresh prices", { error: String(err) });
    return { success: false, count: priceEngine.itemCount };
  }
}
var CSBOARD_PRICES_KEY = "csboard_prices";
async function refreshCsboardPrices() {
  try {
    const apiBase = await getApiBase();
    const response = await fetch(`${apiBase}/csgoskinsgg`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const rows = await response.json();
    const map = {};
    for (const r of rows) {
      if (!r.market_hash_name || typeof r.cheapest_price !== "number" || r.cheapest_price <= 0) continue;
      const key = `${r.market_hash_name}|${r.phase ?? ""}`;
      const cents2 = Math.round(r.cheapest_price * 100);
      if (map[key] === void 0 || cents2 < map[key]) map[key] = cents2;
    }
    await chrome.storage.local.set({ [CSBOARD_PRICES_KEY]: map });
    logger19.info("CSBOARD prices refreshed", { count: Object.keys(map).length });
    return { success: true, count: Object.keys(map).length };
  } catch (err) {
    logger19.error("Failed to refresh CSBOARD prices", { error: String(err) });
    return { success: false, count: 0 };
  }
}
async function refreshExchangeRates() {
  try {
    const apiBase = await getApiBase();
    const response = await fetch(`${apiBase}/extension/exchange-rates`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const rates = await response.json();
    await priceEngine.storeExchangeRates(rates);
    logger19.info("Exchange rates refreshed");
  } catch (err) {
    logger19.error("Failed to refresh exchange rates", { error: String(err) });
  }
}
chrome.runtime.onInstalled.addListener(async (details) => {
  logger19.info("Extension installed/updated", { reason: details.reason });
  await runMigrations();
  await registerAlarms();
  void catchUpP2PTracking(runP2PTrackingPass);
  void runSalesBadgePass();
  refreshAllPrices().catch((err) => logger19.error("Initial price load failed", { error: String(err) }));
  refreshCsboardPrices().catch((err) => logger19.error("Initial CSBOARD price load failed", { error: String(err) }));
  refreshExchangeRates().catch((err) => logger19.error("Initial rates load failed", { error: String(err) }));
  syncSettingsFromSite().catch(() => {
  });
  if (details.reason === "install") {
    chrome.tabs.create({ url: `${SITE_BASE}/extension/welcome` });
  }
});
chrome.runtime.onStartup.addListener(async () => {
  logger19.info("Extension startup (service worker wake)");
  await runMigrations();
  await registerAlarms();
  void runSalesBadgePass();
  refreshAllPrices().catch((err) => logger19.error("Startup price load failed", { error: String(err) }));
  refreshCsboardPrices().catch((err) => logger19.error("Startup CSBOARD price load failed", { error: String(err) }));
  refreshExchangeRates().catch((err) => logger19.error("Startup rates load failed", { error: String(err) }));
  syncSettingsFromSite().catch(() => {
  });
});
async function syncSettingsFromSite(force = false) {
  const local = await getSettings();
  const previous = await getPreferenceSyncStatus();
  if (!local.followCsboardSettings && !force) {
    const idle = {
      state: "idle",
      lastSyncedAt: previous.lastSyncedAt
    };
    await setPreferenceSyncStatus(idle);
    return idle;
  }
  await setPreferenceSyncStatus({
    state: "syncing",
    lastSyncedAt: previous.lastSyncedAt
  });
  try {
    const apiBase = await getApiBase();
    const response = await fetch(`${apiBase}/auth/me`, {
      credentials: "include",
      headers: { "Accept": "application/json" }
    });
    if (response.status === 401 || response.status === 403) {
      const signedOut = {
        state: "signed_out",
        lastSyncedAt: previous.lastSyncedAt
      };
      await setPreferenceSyncStatus(signedOut);
      return signedOut;
    }
    if (!response.ok) throw new Error(`HTTP_${response.status}`);
    const parsed = await response.json();
    const user = unwrapAuthMeUserPayload(parsed);
    if (!user) {
      throw new Error("INVALID_REMOTE_SETTINGS");
    }
    const updates = {};
    const rejected = [];
    if (user["priceSource"] !== void 0) {
      if (isSupportedPriceSource(user["priceSource"])) updates.priceSource = user["priceSource"];
      else rejected.push("priceSource");
    }
    if (user["currency"] !== void 0) {
      if (isSupportedCurrency(user["currency"])) updates.currency = user["currency"];
      else rejected.push("currency");
    }
    if (Object.keys(updates).length > 0) {
      const next = await updateSettings(updates);
      await priceEngine.init();
      await priceEngine.updateSettings({
        currency: next.currency,
        priceSource: isSupportedPriceSource(next.priceSource) ? next.priceSource : DEFAULT_POPUP_SETTINGS.priceSource
      });
      logger19.info("Settings synced from site", {
        fields: Object.keys(updates),
        rejectedFields: rejected
      });
    }
    const status = {
      state: rejected.length > 0 ? "warning" : "success",
      lastSyncedAt: Date.now(),
      ...rejected.length > 0 ? { warningCode: "UNSUPPORTED_REMOTE_PREFERENCE" } : {}
    };
    await setPreferenceSyncStatus(status);
    return status;
  } catch (error) {
    const status = {
      state: "error",
      lastSyncedAt: previous.lastSyncedAt,
      warningCode: "CSBOARD_SETTINGS_UNAVAILABLE"
    };
    await setPreferenceSyncStatus(status);
    logger19.warn("Could not sync CSBOARD settings; retained last valid values", {
      error: error instanceof Error ? error.message : "unknown"
    });
    return status;
  }
}
var PORTFOLIO_AUTO_SYNC_MINUTES = 60;
var PORTFOLIO_AUTO_SYNC_ALARM = "portfolio-auto-sync";
var PORTFOLIO_AUTO_SYNC_STATE_KEY = "csboard_portfolio_auto_sync_v1";
var PORTFOLIO_AUTO_SYNC_BASE_BACKOFF_MS = 60 * 60 * 1e3;
var PORTFOLIO_AUTO_SYNC_MAX_BACKOFF_MS = 6 * 60 * 60 * 1e3;
var PORTFOLIO_AUTO_SYNC_MAX_FAILURES = 8;
var PORTFOLIO_CREDENTIAL_SYNC_STATE_KEY = "csboard_portfolio_page_sync_throttle_v1";
var PORTFOLIO_CREDENTIAL_SYNC_THROTTLE_MS = 60 * 60 * 1e3;
var EMPTY_PORTFOLIO_AUTO_SYNC_STATE = {
  consecutiveFailures: 0,
  nextAttemptAt: null,
  suspended: false
};
async function readPortfolioAutoSyncState() {
  const stored = await chrome.storage.local.get(PORTFOLIO_AUTO_SYNC_STATE_KEY);
  const value = stored[PORTFOLIO_AUTO_SYNC_STATE_KEY];
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return EMPTY_PORTFOLIO_AUTO_SYNC_STATE;
  }
  const record = value;
  const rawNextAttemptAt = record["nextAttemptAt"];
  const nextAttemptAt = typeof rawNextAttemptAt === "number" && Number.isSafeInteger(rawNextAttemptAt) && rawNextAttemptAt > 0 && rawNextAttemptAt <= Date.now() + PORTFOLIO_AUTO_SYNC_MAX_BACKOFF_MS ? rawNextAttemptAt : null;
  const rawFailures = record["consecutiveFailures"];
  const consecutiveFailures = typeof rawFailures === "number" && Number.isSafeInteger(rawFailures) && rawFailures >= 0 && rawFailures <= PORTFOLIO_AUTO_SYNC_MAX_FAILURES ? rawFailures : nextAttemptAt === null ? 0 : 1;
  return {
    consecutiveFailures,
    nextAttemptAt,
    suspended: record["suspended"] === true
  };
}
async function clearPortfolioAutoSyncState() {
  await chrome.storage.local.remove(PORTFOLIO_AUTO_SYNC_STATE_KEY);
}
function portfolioAutoSyncBackoffMs(consecutiveFailures) {
  const exponent = Math.max(0, consecutiveFailures - 1);
  return Math.min(
    PORTFOLIO_AUTO_SYNC_MAX_BACKOFF_MS,
    PORTFOLIO_AUTO_SYNC_BASE_BACKOFF_MS * 2 ** exponent
  );
}
async function persistPortfolioAutoSyncFailure(previous, error) {
  const state = portfolioAutoSyncFailureState(previous, error);
  await chrome.storage.local.set({ [PORTFOLIO_AUTO_SYNC_STATE_KEY]: state });
}
function portfolioAutoSyncFailureState(previous, error, now = Date.now()) {
  const consecutiveFailures = Math.min(
    PORTFOLIO_AUTO_SYNC_MAX_FAILURES,
    previous.consecutiveFailures + 1
  );
  const suspended = safePortfolioErrorCode(error) === "DEVICE_REVOKED";
  return {
    consecutiveFailures,
    nextAttemptAt: suspended ? null : now + portfolioAutoSyncBackoffMs(consecutiveFailures),
    suspended
  };
}
function runAutomaticPortfolioSync() {
  if (portfolioAutomaticSyncInFlight) return portfolioAutomaticSyncInFlight;
  const epoch = portfolioSyncEpoch;
  const pending = performAutomaticPortfolioSync(epoch);
  const tracked = pending.finally(() => {
    if (portfolioAutomaticSyncInFlight === tracked) {
      portfolioAutomaticSyncInFlight = null;
    }
  });
  portfolioAutomaticSyncInFlight = tracked;
  return tracked;
}
var portfolioCredentialSyncInFlight = null;
async function readPortfolioCredentialSyncState() {
  const stored = await chrome.storage.local.get(PORTFOLIO_CREDENTIAL_SYNC_STATE_KEY);
  const value = stored[PORTFOLIO_CREDENTIAL_SYNC_STATE_KEY];
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const lastAttemptedAt = value["lastAttemptedAt"];
  if (typeof lastAttemptedAt !== "number" || !Number.isSafeInteger(lastAttemptedAt) || lastAttemptedAt <= 0 || lastAttemptedAt > Date.now() + 6e4) {
    return null;
  }
  return { lastAttemptedAt };
}
function runCredentialAssistedPortfolioSync(pairedAt, expectedSteamId, credential) {
  if (portfolioCredentialSyncInFlight) return portfolioCredentialSyncInFlight;
  const epoch = portfolioSyncEpoch;
  const pending = performCredentialAssistedPortfolioSync(
    epoch,
    pairedAt,
    expectedSteamId,
    credential
  );
  const tracked = pending.finally(() => {
    if (portfolioCredentialSyncInFlight === tracked) {
      portfolioCredentialSyncInFlight = null;
    }
  });
  portfolioCredentialSyncInFlight = tracked;
  return tracked;
}
async function performCredentialAssistedPortfolioSync(epoch, pairedAt, expectedSteamId, credential) {
  if (portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) return false;
  const now = Date.now();
  const credentialState = await readPortfolioCredentialSyncState().catch(() => null);
  if (portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) return false;
  if (credentialState && credentialState.lastAttemptedAt >= pairedAt && now - credentialState.lastAttemptedAt < PORTFOLIO_CREDENTIAL_SYNC_THROTTLE_MS) {
    return false;
  }
  const overlappingSync = portfolioSyncInFlight;
  const overlappingAutomaticSync = portfolioAutomaticSyncInFlight;
  if (overlappingSync) {
    try {
      await overlappingSync;
      if (overlappingAutomaticSync) await overlappingAutomaticSync;
      if (portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) {
        return false;
      }
      await chrome.storage.local.set({
        [PORTFOLIO_CREDENTIAL_SYNC_STATE_KEY]: { lastAttemptedAt: Date.now() }
      });
      await clearPortfolioAutoSyncState().catch((error) => {
        logger19.warn("Could not clear automatic portfolio sync state after overlapping success", {
          error: String(error)
        });
      });
      return false;
    } catch (error) {
      if (error instanceof PortfolioSyncCancelledError || portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) {
        return false;
      }
      if (safePortfolioErrorCode(error) !== "STEAM_SESSION_REQUIRED") {
        await chrome.storage.local.set({
          [PORTFOLIO_CREDENTIAL_SYNC_STATE_KEY]: { lastAttemptedAt: Date.now() }
        });
        return false;
      }
      if (overlappingAutomaticSync) await Promise.allSettled([overlappingAutomaticSync]);
      if (portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) {
        return false;
      }
      await getSteamReadProvider(expectedSteamId, {
        token: credential.pageAccessToken,
        steamId: credential.pageSteamId
      });
      if (portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) {
        return false;
      }
    }
  }
  await chrome.storage.local.set({
    [PORTFOLIO_CREDENTIAL_SYNC_STATE_KEY]: { lastAttemptedAt: Date.now() }
  });
  if (portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) return false;
  const previousAutoState = await readPortfolioAutoSyncState().catch(() => EMPTY_PORTFOLIO_AUTO_SYNC_STATE);
  try {
    await runPortfolioSync(epoch);
    await clearPortfolioAutoSyncState().catch((error) => {
      logger19.warn("Could not clear automatic portfolio sync state after credential recovery", {
        error: String(error)
      });
    });
  } catch (error) {
    if (error instanceof PortfolioSyncCancelledError || portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) {
      return false;
    }
    await persistPortfolioAutoSyncFailure(previousAutoState, error).catch((storageError) => {
      logger19.warn("Could not persist credential-assisted sync backoff", {
        error: String(storageError)
      });
    });
    logger19.warn("Credential-assisted portfolio sync failed", {
      error: safePortfolioErrorCode(error)
    });
  }
  return true;
}
async function performAutomaticPortfolioSync(epoch) {
  let state = EMPTY_PORTFOLIO_AUTO_SYNC_STATE;
  try {
    const settings = await getSettings();
    if (portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) return;
    if (!settings.portfolioSyncEnabled || !hasEnabledPortfolioSource(settings)) return;
    const paired = await getGatewayDeviceKeys().getRegistration().catch(() => null);
    if (portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) return;
    if (!paired) return;
    state = await readPortfolioAutoSyncState();
    if (portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) return;
    if (state.suspended || state.nextAttemptAt !== null && Date.now() < state.nextAttemptAt) {
      return;
    }
    await runPortfolioSync(epoch);
    if (portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) return;
    await clearPortfolioAutoSyncState().catch((error) => {
      logger19.warn("Could not clear automatic portfolio sync state after success", {
        error: String(error)
      });
    });
  } catch (error) {
    if (error instanceof PortfolioSyncCancelledError || portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) return;
    try {
      if (portfolioUnpairing || portfolioUploadsBlocked || epoch !== portfolioSyncEpoch) return;
      await persistPortfolioAutoSyncFailure(state, error);
    } catch (storageError) {
      logger19.warn("Could not persist automatic portfolio sync backoff", {
        error: String(storageError)
      });
    }
    logger19.warn("Automatic portfolio sync failed", { error: String(error) });
  }
}
async function runP2PTrackingPass() {
  const access = await openSteamForPass();
  if (access.state === "unreachable") {
    logger19.warn("P2P pass could not reach Steam", { error: String(access.error) });
    return;
  }
  if (access.state === "missing") {
    logger19.warn("P2P pass has no Steam session");
    await noteSteamSession("missing");
    if (access.csboard !== "signed-out") {
      await reportPassStatus({ steamSession: "missing", tokenOk: null, outcome: null });
    }
    return;
  }
  const provider = access.provider;
  await noteSteamSession("ok");
  let sentOffers = null;
  const sentOffersOnce = () => {
    if (!sentOffers) sentOffers = readSentOffers(provider);
    return sentOffers;
  };
  let trackOutcome = null;
  try {
    trackOutcome = await trackP2PTrades(
      sentOffersOnce,
      /*
              The completed-trade half, PAGED with Steam's own cursor.
      
              ── HOW IT USED TO FAIL ──────────────────────────────────────────────
      
              It asked for 200 against a cap of 100, so `readRecentTrades` rejected it
              with INVALID_PAYLOAD before making a single request: this half threw on
              EVERY pass and had never once run. That is why no trade history was ever
              reported and why the reversal detection riding on it has been blind —
              measured on prod 2026-09-03, ONE of the 46 P2P orders taken in ten days
              had a history row against it.
      
              ── WHY A FIXED PAGE SIZE IS THE WRONG SHAPE ─────────────────────────
      
              Whatever number goes here is wrong for somebody. What this has to cover
              is Steam's seven-day protection window — the whole time a buyer can
              reverse the trade out of the hold — and a hundred rows is not seven days
              on an account that trades all day. Raise it to be safe for them and every
              seller with three sales pulls two hundred and fifty rows to find three.
      
              `GetTradeHistory` takes a cursor (`start_after_time` +
              `start_after_tradeid`) and says whether there is `more`, so the read can
              be exactly as long as it needs to be: page until every watched asset has
              been seen, or until the rows are older than the oldest sale could
              possibly be, or until Steam says there is no more history. A seller with
              three sales makes ONE request; a seller with three hundred keeps paging
              until the answer is in hand.
      
              No descriptions. The tracker matches an order to a trade by asset id and
              never reads a name, and that table is most of the response — icon
              hashes, localized tags and sticker HTML per item, on every row. It is
              also the whole of "жирновато": one page of it is hundreds of kilobytes
              crossing the extension's message boundary to answer "did asset
              52186124273 move". `normalizeTradeItem` treats a missing description as
              "no name, no icon" rather than an error, so this costs nothing.
      
              Tolerant rows, deliberately: the parser is strict by default and throws
              a whole page away over one malformed trade. Portfolio sync wants that;
              this caller does not — a bad neighbour taking the read down means a
              Steam rollback goes unseen.
            */
      async ({ assetIds, notBefore }) => {
        const PAGE = 250;
        const MAX_PAGES = 4;
        const wanted = new Set(assetIds);
        const found = /* @__PURE__ */ new Set();
        const rows = [];
        let cursor;
        for (let page = 0; page < MAX_PAGES; page += 1) {
          const result = await provider.readRecentTrades(PAGE, {
            skipUnreadableRows: true,
            getDescriptions: false,
            ...cursor ? { cursor } : {}
          });
          if (result.trades.length === 0) break;
          for (const trade of result.trades) {
            const given = trade.itemsGiven.map((item) => item.assetId);
            const received = trade.itemsReceived.map((item) => item.originalAssetId ?? item.assetId);
            rows.push({
              tradeId: trade.tradeId,
              status: result.statuses[trade.tradeId] ?? 0,
              givenAssetIds: given,
              receivedAssetIds: received,
              partnerSteamId: trade.partnerSteamId,
              occurredAt: trade.occurredAt,
              rollbackTradeId: result.rollbacks[trade.tradeId] ?? null,
              given: given.map((assetId) => ({ assetId, newAssetId: null })),
              // A received item's own id is the NEW one; the id it left the
              // giver under is `originalAssetId`. Both go up: a reversal brings
              // our seller's skin back under the id we sold.
              received: trade.itemsReceived.map((item) => item.originalAssetId ? { assetId: item.originalAssetId, newAssetId: item.assetId } : { assetId: item.assetId, newAssetId: null })
            });
            for (const assetId of given) if (wanted.has(assetId)) found.add(assetId);
            for (const assetId of received) if (wanted.has(assetId)) found.add(assetId);
          }
          if (found.size >= wanted.size) break;
          if (!result.hasMore) break;
          const last = result.trades[result.trades.length - 1];
          if (!last) break;
          if (last.occurredAt * 1e3 < notBefore) break;
          cursor = { startAfterTime: last.occurredAt, startAfterTradeId: last.tradeId };
        }
        return rows;
      }
    );
  } catch (error) {
    logger19.warn("P2P trade reporting failed", { error: String(error) });
  }
  try {
    await runTradeTaskTracking({
      readSentOffers: sentOffersOnce,
      rereadSentOffers: () => readSentOffers(provider),
      readOfferState: (offerId) => provider.readTradeOfferState(offerId)
    });
  } catch (error) {
    logger19.warn("Trade task tracking failed", { error: String(error) });
  }
  await reportPassStatus({
    steamSession: "ok",
    tokenOk: provider.hasUsableAccessToken?.() ?? null,
    outcome: trackOutcome
  });
  let receivedOffers = null;
  const readReceivedOffers = async () => {
    const result = await provider.readTradeOffersForDisplay({
      sent: false,
      activeOnly: true,
      descriptions: false
    });
    return result.offers.map((offer) => ({
      offerId: offer.tradeofferid,
      direction: offer.direction,
      state: offer.trade_offer_state,
      partnerAccountId: offer.accountid_other,
      // Steam's `items_to_give` is relative to the account that reads it:
      // on a RECEIVED offer these are the seller's own items.
      givenAssetIds: offer.items_to_give.map((item) => item.assetid),
      receivedCount: offer.items_to_receive.length,
      escrowEndDate: offer.escrow_end_date ?? 0
    }));
  };
  const receivedOffersOnce = () => {
    if (!receivedOffers) receivedOffers = readReceivedOffers();
    return receivedOffers;
  };
  try {
    await runP2PScamGuard(receivedOffersOnce);
  } catch (error) {
    logger19.warn("P2P scam check failed", { error: String(error) });
  }
  try {
    await runBuyoutScamGuard(receivedOffersOnce);
  } catch (error) {
    logger19.warn("Buyout scam check failed", { error: String(error) });
  }
  const readGiftNames = async () => {
    const result = await provider.readTradeOffersForDisplay({
      sent: false,
      activeOnly: true,
      descriptions: true
    });
    const names = /* @__PURE__ */ new Map();
    for (const offer of result.offers) {
      const items = namedItems(offer.items_to_receive);
      if (items) names.set(offer.tradeofferid, items);
    }
    return names;
  };
  try {
    await runGiftAutoAccept(receivedOffersOnce, readGiftNames);
  } catch (error) {
    logger19.warn("Gift auto-accept pass failed", { error: String(error) });
  }
  try {
    await runP2PCancellations(
      async () => {
        const result = await provider.readTradeOffersForDisplay({ received: false, descriptions: false });
        return result.offers.map((offer) => ({
          offerId: offer.tradeofferid,
          state: offer.trade_offer_state
        }));
      },
      // An offer the list does not contain is read on its own before anything
      // is said about it: missing from a list is not the same as dead.
      (offerId) => provider.readTradeOfferState(offerId)
    );
  } catch (error) {
    logger19.warn("P2P cancellation pass failed", { error: String(error) });
  }
  try {
    await runSalesBadgePass();
  } catch (error) {
    logger19.warn("Sales badge refresh failed", { error: String(error) });
  }
  if (provider.readTradeOfferTradeId && provider.notarizeTradeStatus) {
    await runNotaryProofs({
      readTradeOfferTradeId: (offerId) => provider.readTradeOfferTradeId(offerId),
      notarizeTradeStatus: (tradeId, prove) => provider.notarizeTradeStatus(tradeId, prove)
    });
  }
}
async function readSentOffers(provider) {
  const result = await provider.readTradeOffersForDisplay({ received: false, descriptions: false });
  return result.offers.map((offer) => ({
    offerId: offer.tradeofferid,
    state: offer.trade_offer_state,
    ...offer.escrow_end_date !== void 0 ? { escrowEndAt: offer.escrow_end_date } : {},
    // Steam's clock, so a report made after the browser was reopened can
    // still say WHEN the buyer accepted, not merely that he did.
    ...offer.time_updated !== void 0 ? { updatedAt: offer.time_updated } : {},
    // What the offer hands over and to whom: how an offer the seller sent
    // from Steam itself, outside csboard, is matched to his sale.
    givenAssetIds: offer.items_to_give.map((item) => item.assetid),
    // And what it asks for: a trade task's duplicate guard matches both sides.
    receivedAssetIds: offer.items_to_receive.map((item) => item.assetid),
    partnerSteamId: steam64FromAccountId(offer.accountid_other)
  }));
}
async function readSentOffersForRun() {
  const access = await openSteamForPass();
  if (access.state !== "ok") throw new Error(`STEAM_READ_${access.state.toUpperCase()}`);
  return readSentOffers(access.provider);
}
async function reportPassStatus(pass) {
  try {
    const [community, steamApi, steamPowered, alarm] = await Promise.all([
      chrome.permissions.contains({ origins: ["*://steamcommunity.com/*"] }).catch(() => false),
      chrome.permissions.contains({ origins: ["*://api.steampowered.com/*"] }).catch(() => false),
      // The optional renewal grant — CSFloat reports it too; without it we
      // cannot tell a seller who never clicked "Allow" from a broken renewal.
      chrome.permissions.contains({ origins: STEAM_LOGIN_REFRESH_ORIGINS }).catch(() => false),
      chrome.alarms.get(P2P_TRACK_ALARM).catch(() => void 0)
    ]);
    const accountAcceptsGifts = await reportExtensionStatus({
      version: chrome.runtime.getManifest().version,
      // Without a login the provider was cleared, so there is no account to name.
      steamId: pass.steamSession === "ok" ? steamReadProviderAccount ?? null : null,
      tokenOk: pass.tokenOk,
      permissions: { steamCommunity: community, steamApi, steamPowered },
      outcome: pass.outcome,
      lastPassAt: Date.now(),
      nextPassAt: alarm?.scheduledTime ?? null,
      steamSession: pass.steamSession
    });
    await followAccountGiftSetting(accountAcceptsGifts);
  } catch (error) {
    logger19.warn("Extension status report failed", { error: String(error) });
  }
}
async function registerAlarms() {
  chrome.alarms.create(PORTFOLIO_AUTO_SYNC_ALARM, {
    periodInMinutes: PORTFOLIO_AUTO_SYNC_MINUTES,
    delayInMinutes: 5
  });
  chrome.alarms.create("refresh-prices", { periodInMinutes: 5 });
  chrome.alarms.create("refresh-csboard-prices", { periodInMinutes: 10 });
  chrome.alarms.create("refresh-exchange-rates", { periodInMinutes: 60 });
  chrome.alarms.create(STEAM_KEEPALIVE_ALARM, {
    periodInMinutes: STEAM_KEEPALIVE_MINUTES,
    delayInMinutes: 1
  });
  registerP2PTrackAlarm();
  registerSalesBadgeAlarm(5);
}
function steam64FromAccountId(accountId) {
  if (!/^[0-9]{1,10}$/.test(accountId)) return "";
  return (BigInt(accountId) + 76561197960265728n).toString();
}
chrome.alarms.onAlarm.addListener(async (alarm) => {
  switch (alarm.name) {
    case P2P_SALES_BADGE_ALARM:
      await runSalesBadgePass();
      return;
    case P2P_TRACK_ALARM:
      await runP2PTrackingPass();
      return;
    case "refresh-prices":
      await refreshAllPrices();
      return;
    case "refresh-csboard-prices":
      await refreshCsboardPrices();
      return;
    case "refresh-exchange-rates":
      await refreshExchangeRates();
      return;
    case PORTFOLIO_AUTO_SYNC_ALARM:
      await runAutomaticPortfolioSync();
      return;
    case STEAM_KEEPALIVE_ALARM:
      await keepSteamSessionAlive();
      return;
  }
});
/*! Bundled license information:

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

buffer/index.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)

crc-32/crc32.js:
  (*! crc32.js (C) 2014-present SheetJS -- http://sheetjs.com *)

@hpke/common/esm/src/curve/modular.js:
@hpke/common/esm/src/curve/montgomery.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
