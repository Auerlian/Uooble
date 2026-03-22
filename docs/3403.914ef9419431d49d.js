(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [3403],
  {
    3403: (Y, M, d) => {
      'use strict';
      d.d(M, { G: () => m });
      var l = d(3838),
        b = d(1985),
        R = d(4438);
      let m = (() => {
        class x {
          byteSize(f) {
            return this.formatAsBytes(this.size(f));
          }
          openFile(f, o) {
            o = o ?? '';
            const I = l.hp.from(f, 'base64').toString('binary'),
              w = new Array(I.length);
            for (let a = 0; a < I.length; a++) w[a] = I.charCodeAt(a);
            const E = new Uint8Array(w),
              T = new Blob([E], { type: o }),
              c = window.URL.createObjectURL(T);
            window.open(c).onload = function () {
              URL.revokeObjectURL(c);
            };
          }
          loadFileToForm(f, o, I, w) {
            return new b.c(E => {
              const T = f.target;
              if (T?.files?.[0]) {
                const c = T.files[0];
                if (w && !c.type.startsWith('image/'))
                  E.error({
                    message: `File was expected to be an image but was found to be '${c.type}'`,
                    key: 'not.image',
                    params: { fileType: c.type },
                  });
                else {
                  const s = `${I}ContentType`;
                  this.toBase64(c, a => {
                    o.patchValue({ [I]: a, [s]: c.type }), E.next(), E.complete();
                  });
                }
              } else E.error({ message: 'Could not extract file', key: 'could.not.extract', params: { event: f } });
            });
          }
          toBase64(f, o) {
            const I = new FileReader();
            (I.onload = w => {
              if ('string' == typeof w.target?.result) {
                const E = w.target.result.substring(w.target.result.indexOf('base64,') + 7);
                o(E);
              }
            }),
              I.readAsDataURL(f);
          }
          endsWith(f, o) {
            return o.includes(f, o.length - f.length);
          }
          paddingSize(f) {
            return this.endsWith('==', f) ? 2 : this.endsWith('=', f) ? 1 : 0;
          }
          size(f) {
            return (f.length / 4) * 3 - this.paddingSize(f);
          }
          formatAsBytes(f) {
            return `${f.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} bytes`;
          }
          static {
            this.ɵfac = function (o) {
              return new (o || x)();
            };
          }
          static {
            this.ɵprov = R.jDH({ token: x, factory: x.ɵfac, providedIn: 'root' });
          }
        }
        return x;
      })();
    },
    3981: (Y, M) => {
      'use strict';
      (M.byteLength = function f(c) {
        var s = y(c),
          _ = s[1];
        return (3 * (s[0] + _)) / 4 - _;
      }),
        (M.toByteArray = function I(c) {
          var s,
            k,
            a = y(c),
            _ = a[0],
            S = a[1],
            U = new b(
              (function o(c, s, a) {
                return (3 * (s + a)) / 4 - a;
              })(0, _, S),
            ),
            L = 0,
            $ = S > 0 ? _ - 4 : _;
          for (k = 0; k < $; k += 4)
            (s = (l[c.charCodeAt(k)] << 18) | (l[c.charCodeAt(k + 1)] << 12) | (l[c.charCodeAt(k + 2)] << 6) | l[c.charCodeAt(k + 3)]),
              (U[L++] = (s >> 16) & 255),
              (U[L++] = (s >> 8) & 255),
              (U[L++] = 255 & s);
          return (
            2 === S && ((s = (l[c.charCodeAt(k)] << 2) | (l[c.charCodeAt(k + 1)] >> 4)), (U[L++] = 255 & s)),
            1 === S &&
              ((s = (l[c.charCodeAt(k)] << 10) | (l[c.charCodeAt(k + 1)] << 4) | (l[c.charCodeAt(k + 2)] >> 2)),
              (U[L++] = (s >> 8) & 255),
              (U[L++] = 255 & s)),
            U
          );
        }),
        (M.fromByteArray = function T(c) {
          for (var s, a = c.length, _ = a % 3, S = [], U = 16383, L = 0, $ = a - _; L < $; L += U) S.push(E(c, L, L + U > $ ? $ : L + U));
          return (
            1 === _
              ? S.push(d[(s = c[a - 1]) >> 2] + d[(s << 4) & 63] + '==')
              : 2 === _ && S.push(d[(s = (c[a - 2] << 8) + c[a - 1]) >> 10] + d[(s >> 4) & 63] + d[(s << 2) & 63] + '='),
            S.join('')
          );
        });
      for (
        var d = [],
          l = [],
          b = typeof Uint8Array < 'u' ? Uint8Array : Array,
          R = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',
          m = 0;
        m < 64;
        ++m
      )
        (d[m] = R[m]), (l[R.charCodeAt(m)] = m);
      function y(c) {
        var s = c.length;
        if (s % 4 > 0) throw new Error('Invalid string. Length must be a multiple of 4');
        var a = c.indexOf('=');
        return -1 === a && (a = s), [a, a === s ? 0 : 4 - (a % 4)];
      }
      function w(c) {
        return d[(c >> 18) & 63] + d[(c >> 12) & 63] + d[(c >> 6) & 63] + d[63 & c];
      }
      function E(c, s, a) {
        for (var S = [], U = s; U < a; U += 3) S.push(w(((c[U] << 16) & 16711680) + ((c[U + 1] << 8) & 65280) + (255 & c[U + 2])));
        return S.join('');
      }
      (l[45] = 62), (l[95] = 63);
    },
    3838: (Y, M, d) => {
      'use strict';
      const b = d(3981),
        R = d(2020),
        m = 'function' == typeof Symbol && 'function' == typeof Symbol.for ? Symbol.for('nodejs.util.inspect.custom') : null;
      (M.hp = o), (M.IS = 50);
      const x = 2147483647;
      function f(e) {
        if (e > x) throw new RangeError('The value "' + e + '" is invalid for option "size"');
        const r = new Uint8Array(e);
        return Object.setPrototypeOf(r, o.prototype), r;
      }
      function o(e, r, t) {
        if ('number' == typeof e) {
          if ('string' == typeof r) throw new TypeError('The "string" argument must be of type string. Received type number');
          return T(e);
        }
        return I(e, r, t);
      }
      function I(e, r, t) {
        if ('string' == typeof e)
          return (function c(e, r) {
            if ((('string' != typeof r || '' === r) && (r = 'utf8'), !o.isEncoding(r))) throw new TypeError('Unknown encoding: ' + r);
            const t = 0 | $(e, r);
            let i = f(t);
            const n = i.write(e, r);
            return n !== t && (i = i.slice(0, n)), i;
          })(e, r);
        if (ArrayBuffer.isView(e))
          return (function a(e) {
            if (N(e, Uint8Array)) {
              const r = new Uint8Array(e);
              return _(r.buffer, r.byteOffset, r.byteLength);
            }
            return s(e);
          })(e);
        if (null == e)
          throw new TypeError(
            'The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type ' + typeof e,
          );
        if (
          N(e, ArrayBuffer) ||
          (e && N(e.buffer, ArrayBuffer)) ||
          (typeof SharedArrayBuffer < 'u' && (N(e, SharedArrayBuffer) || (e && N(e.buffer, SharedArrayBuffer))))
        )
          return _(e, r, t);
        if ('number' == typeof e) throw new TypeError('The "value" argument must not be of type number. Received type number');
        const i = e.valueOf && e.valueOf();
        if (null != i && i !== e) return o.from(i, r, t);
        const n = (function S(e) {
          if (o.isBuffer(e)) {
            const r = 0 | U(e.length),
              t = f(r);
            return 0 === t.length || e.copy(t, 0, 0, r), t;
          }
          return void 0 !== e.length
            ? 'number' != typeof e.length || K(e.length)
              ? f(0)
              : s(e)
            : 'Buffer' === e.type && Array.isArray(e.data)
              ? s(e.data)
              : void 0;
        })(e);
        if (n) return n;
        if (typeof Symbol < 'u' && null != Symbol.toPrimitive && 'function' == typeof e[Symbol.toPrimitive])
          return o.from(e[Symbol.toPrimitive]('string'), r, t);
        throw new TypeError(
          'The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type ' + typeof e,
        );
      }
      function w(e) {
        if ('number' != typeof e) throw new TypeError('"size" argument must be of type number');
        if (e < 0) throw new RangeError('The value "' + e + '" is invalid for option "size"');
      }
      function T(e) {
        return w(e), f(e < 0 ? 0 : 0 | U(e));
      }
      function s(e) {
        const r = e.length < 0 ? 0 : 0 | U(e.length),
          t = f(r);
        for (let i = 0; i < r; i += 1) t[i] = 255 & e[i];
        return t;
      }
      function _(e, r, t) {
        if (r < 0 || e.byteLength < r) throw new RangeError('"offset" is outside of buffer bounds');
        if (e.byteLength < r + (t || 0)) throw new RangeError('"length" is outside of buffer bounds');
        let i;
        return (
          (i = void 0 === r && void 0 === t ? new Uint8Array(e) : void 0 === t ? new Uint8Array(e, r) : new Uint8Array(e, r, t)),
          Object.setPrototypeOf(i, o.prototype),
          i
        );
      }
      function U(e) {
        if (e >= x) throw new RangeError('Attempt to allocate Buffer larger than maximum size: 0x' + x.toString(16) + ' bytes');
        return 0 | e;
      }
      function $(e, r) {
        if (o.isBuffer(e)) return e.length;
        if (ArrayBuffer.isView(e) || N(e, ArrayBuffer)) return e.byteLength;
        if ('string' != typeof e)
          throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof e);
        const t = e.length,
          i = arguments.length > 2 && !0 === arguments[2];
        if (!i && 0 === t) return 0;
        let n = !1;
        for (;;)
          switch (r) {
            case 'ascii':
            case 'latin1':
            case 'binary':
              return t;
            case 'utf8':
            case 'utf-8':
              return V(e).length;
            case 'ucs2':
            case 'ucs-2':
            case 'utf16le':
            case 'utf-16le':
              return 2 * t;
            case 'hex':
              return t >>> 1;
            case 'base64':
              return or(e).length;
            default:
              if (n) return i ? -1 : V(e).length;
              (r = ('' + r).toLowerCase()), (n = !0);
          }
      }
      function k(e, r, t) {
        let i = !1;
        if (
          ((void 0 === r || r < 0) && (r = 0),
          r > this.length || ((void 0 === t || t > this.length) && (t = this.length), t <= 0) || (t >>>= 0) <= (r >>>= 0))
        )
          return '';
        for (e || (e = 'utf8'); ; )
          switch (e) {
            case 'hex':
              return wr(this, r, t);
            case 'utf8':
            case 'utf-8':
              return q(this, r, t);
            case 'ascii':
              return ar(this, r, t);
            case 'latin1':
            case 'binary':
              return yr(this, r, t);
            case 'base64':
              return pr(this, r, t);
            case 'ucs2':
            case 'ucs-2':
            case 'utf16le':
            case 'utf-16le':
              return xr(this, r, t);
            default:
              if (i) throw new TypeError('Unknown encoding: ' + e);
              (e = (e + '').toLowerCase()), (i = !0);
          }
      }
      function O(e, r, t) {
        const i = e[r];
        (e[r] = e[t]), (e[t] = i);
      }
      function J(e, r, t, i, n) {
        if (0 === e.length) return -1;
        if (
          ('string' == typeof t ? ((i = t), (t = 0)) : t > 2147483647 ? (t = 2147483647) : t < -2147483648 && (t = -2147483648),
          K((t = +t)) && (t = n ? 0 : e.length - 1),
          t < 0 && (t = e.length + t),
          t >= e.length)
        ) {
          if (n) return -1;
          t = e.length - 1;
        } else if (t < 0) {
          if (!n) return -1;
          t = 0;
        }
        if (('string' == typeof r && (r = o.from(r, i)), o.isBuffer(r))) return 0 === r.length ? -1 : X(e, r, t, i, n);
        if ('number' == typeof r)
          return (
            (r &= 255),
            'function' == typeof Uint8Array.prototype.indexOf
              ? n
                ? Uint8Array.prototype.indexOf.call(e, r, t)
                : Uint8Array.prototype.lastIndexOf.call(e, r, t)
              : X(e, [r], t, i, n)
          );
        throw new TypeError('val must be string, number or Buffer');
      }
      function X(e, r, t, i, n) {
        let g,
          u = 1,
          h = e.length,
          p = r.length;
        if (void 0 !== i && ('ucs2' === (i = String(i).toLowerCase()) || 'ucs-2' === i || 'utf16le' === i || 'utf-16le' === i)) {
          if (e.length < 2 || r.length < 2) return -1;
          (u = 2), (h /= 2), (p /= 2), (t /= 2);
        }
        function F(A, B) {
          return 1 === u ? A[B] : A.readUInt16BE(B * u);
        }
        if (n) {
          let A = -1;
          for (g = t; g < h; g++)
            if (F(e, g) === F(r, -1 === A ? 0 : g - A)) {
              if ((-1 === A && (A = g), g - A + 1 === p)) return A * u;
            } else -1 !== A && (g -= g - A), (A = -1);
        } else
          for (t + p > h && (t = h - p), g = t; g >= 0; g--) {
            let A = !0;
            for (let B = 0; B < p; B++)
              if (F(e, g + B) !== F(r, B)) {
                A = !1;
                break;
              }
            if (A) return g;
          }
        return -1;
      }
      function ur(e, r, t, i) {
        t = Number(t) || 0;
        const n = e.length - t;
        i ? (i = Number(i)) > n && (i = n) : (i = n);
        const u = r.length;
        let h;
        for (i > u / 2 && (i = u / 2), h = 0; h < i; ++h) {
          const p = parseInt(r.substr(2 * h, 2), 16);
          if (K(p)) return h;
          e[t + h] = p;
        }
        return h;
      }
      function hr(e, r, t, i) {
        return z(V(r, e.length - t), e, t, i);
      }
      function cr(e, r, t, i) {
        return z(
          (function gr(e) {
            const r = [];
            for (let t = 0; t < e.length; ++t) r.push(255 & e.charCodeAt(t));
            return r;
          })(r),
          e,
          t,
          i,
        );
      }
      function fr(e, r, t, i) {
        return z(or(r), e, t, i);
      }
      function sr(e, r, t, i) {
        return z(
          (function mr(e, r) {
            let t, i, n;
            const u = [];
            for (let h = 0; h < e.length && !((r -= 2) < 0); ++h) (t = e.charCodeAt(h)), (i = t >> 8), (n = t % 256), u.push(n), u.push(i);
            return u;
          })(r, e.length - t),
          e,
          t,
          i,
        );
      }
      function pr(e, r, t) {
        return b.fromByteArray(0 === r && t === e.length ? e : e.slice(r, t));
      }
      function q(e, r, t) {
        t = Math.min(e.length, t);
        const i = [];
        let n = r;
        for (; n < t; ) {
          const u = e[n];
          let h = null,
            p = u > 239 ? 4 : u > 223 ? 3 : u > 191 ? 2 : 1;
          if (n + p <= t) {
            let F, g, A, B;
            switch (p) {
              case 1:
                u < 128 && (h = u);
                break;
              case 2:
                (F = e[n + 1]), 128 == (192 & F) && ((B = ((31 & u) << 6) | (63 & F)), B > 127 && (h = B));
                break;
              case 3:
                (F = e[n + 1]),
                  (g = e[n + 2]),
                  128 == (192 & F) &&
                    128 == (192 & g) &&
                    ((B = ((15 & u) << 12) | ((63 & F) << 6) | (63 & g)), B > 2047 && (B < 55296 || B > 57343) && (h = B));
                break;
              case 4:
                (F = e[n + 1]),
                  (g = e[n + 2]),
                  (A = e[n + 3]),
                  128 == (192 & F) &&
                    128 == (192 & g) &&
                    128 == (192 & A) &&
                    ((B = ((15 & u) << 18) | ((63 & F) << 12) | ((63 & g) << 6) | (63 & A)), B > 65535 && B < 1114112 && (h = B));
            }
          }
          null === h ? ((h = 65533), (p = 1)) : h > 65535 && ((h -= 65536), i.push(((h >>> 10) & 1023) | 55296), (h = 56320 | (1023 & h))),
            i.push(h),
            (n += p);
        }
        return (function lr(e) {
          const r = e.length;
          if (r <= Z) return String.fromCharCode.apply(String, e);
          let t = '',
            i = 0;
          for (; i < r; ) t += String.fromCharCode.apply(String, e.slice(i, (i += Z)));
          return t;
        })(i);
      }
      !(o.TYPED_ARRAY_SUPPORT = (function y() {
        try {
          const e = new Uint8Array(1),
            r = {
              foo: function () {
                return 42;
              },
            };
          return Object.setPrototypeOf(r, Uint8Array.prototype), Object.setPrototypeOf(e, r), 42 === e.foo();
        } catch {
          return !1;
        }
      })()) &&
        typeof console < 'u' &&
        'function' == typeof console.error &&
        console.error(
          'This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.',
        ),
        Object.defineProperty(o.prototype, 'parent', {
          enumerable: !0,
          get: function () {
            if (o.isBuffer(this)) return this.buffer;
          },
        }),
        Object.defineProperty(o.prototype, 'offset', {
          enumerable: !0,
          get: function () {
            if (o.isBuffer(this)) return this.byteOffset;
          },
        }),
        (o.poolSize = 8192),
        (o.from = function (e, r, t) {
          return I(e, r, t);
        }),
        Object.setPrototypeOf(o.prototype, Uint8Array.prototype),
        Object.setPrototypeOf(o, Uint8Array),
        (o.alloc = function (e, r, t) {
          return (function E(e, r, t) {
            return w(e), e <= 0 ? f(e) : void 0 !== r ? ('string' == typeof t ? f(e).fill(r, t) : f(e).fill(r)) : f(e);
          })(e, r, t);
        }),
        (o.allocUnsafe = function (e) {
          return T(e);
        }),
        (o.allocUnsafeSlow = function (e) {
          return T(e);
        }),
        (o.isBuffer = function (r) {
          return null != r && !0 === r._isBuffer && r !== o.prototype;
        }),
        (o.compare = function (r, t) {
          if (
            (N(r, Uint8Array) && (r = o.from(r, r.offset, r.byteLength)),
            N(t, Uint8Array) && (t = o.from(t, t.offset, t.byteLength)),
            !o.isBuffer(r) || !o.isBuffer(t))
          )
            throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
          if (r === t) return 0;
          let i = r.length,
            n = t.length;
          for (let u = 0, h = Math.min(i, n); u < h; ++u)
            if (r[u] !== t[u]) {
              (i = r[u]), (n = t[u]);
              break;
            }
          return i < n ? -1 : n < i ? 1 : 0;
        }),
        (o.isEncoding = function (r) {
          switch (String(r).toLowerCase()) {
            case 'hex':
            case 'utf8':
            case 'utf-8':
            case 'ascii':
            case 'latin1':
            case 'binary':
            case 'base64':
            case 'ucs2':
            case 'ucs-2':
            case 'utf16le':
            case 'utf-16le':
              return !0;
            default:
              return !1;
          }
        }),
        (o.concat = function (r, t) {
          if (!Array.isArray(r)) throw new TypeError('"list" argument must be an Array of Buffers');
          if (0 === r.length) return o.alloc(0);
          let i;
          if (void 0 === t) for (t = 0, i = 0; i < r.length; ++i) t += r[i].length;
          const n = o.allocUnsafe(t);
          let u = 0;
          for (i = 0; i < r.length; ++i) {
            let h = r[i];
            if (N(h, Uint8Array))
              u + h.length > n.length ? (o.isBuffer(h) || (h = o.from(h)), h.copy(n, u)) : Uint8Array.prototype.set.call(n, h, u);
            else {
              if (!o.isBuffer(h)) throw new TypeError('"list" argument must be an Array of Buffers');
              h.copy(n, u);
            }
            u += h.length;
          }
          return n;
        }),
        (o.byteLength = $),
        (o.prototype._isBuffer = !0),
        (o.prototype.swap16 = function () {
          const r = this.length;
          if (r % 2 != 0) throw new RangeError('Buffer size must be a multiple of 16-bits');
          for (let t = 0; t < r; t += 2) O(this, t, t + 1);
          return this;
        }),
        (o.prototype.swap32 = function () {
          const r = this.length;
          if (r % 4 != 0) throw new RangeError('Buffer size must be a multiple of 32-bits');
          for (let t = 0; t < r; t += 4) O(this, t, t + 3), O(this, t + 1, t + 2);
          return this;
        }),
        (o.prototype.swap64 = function () {
          const r = this.length;
          if (r % 8 != 0) throw new RangeError('Buffer size must be a multiple of 64-bits');
          for (let t = 0; t < r; t += 8) O(this, t, t + 7), O(this, t + 1, t + 6), O(this, t + 2, t + 5), O(this, t + 3, t + 4);
          return this;
        }),
        (o.prototype.toLocaleString = o.prototype.toString =
          function () {
            const r = this.length;
            return 0 === r ? '' : 0 === arguments.length ? q(this, 0, r) : k.apply(this, arguments);
          }),
        (o.prototype.equals = function (r) {
          if (!o.isBuffer(r)) throw new TypeError('Argument must be a Buffer');
          return this === r || 0 === o.compare(this, r);
        }),
        (o.prototype.inspect = function () {
          let r = '';
          const t = M.IS;
          return (
            (r = this.toString('hex', 0, t)
              .replace(/(.{2})/g, '$1 ')
              .trim()),
            this.length > t && (r += ' ... '),
            '<Buffer ' + r + '>'
          );
        }),
        m && (o.prototype[m] = o.prototype.inspect),
        (o.prototype.compare = function (r, t, i, n, u) {
          if ((N(r, Uint8Array) && (r = o.from(r, r.offset, r.byteLength)), !o.isBuffer(r)))
            throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof r);
          if (
            (void 0 === t && (t = 0),
            void 0 === i && (i = r ? r.length : 0),
            void 0 === n && (n = 0),
            void 0 === u && (u = this.length),
            t < 0 || i > r.length || n < 0 || u > this.length)
          )
            throw new RangeError('out of range index');
          if (n >= u && t >= i) return 0;
          if (n >= u) return -1;
          if (t >= i) return 1;
          if (this === r) return 0;
          let h = (u >>>= 0) - (n >>>= 0),
            p = (i >>>= 0) - (t >>>= 0);
          const F = Math.min(h, p),
            g = this.slice(n, u),
            A = r.slice(t, i);
          for (let B = 0; B < F; ++B)
            if (g[B] !== A[B]) {
              (h = g[B]), (p = A[B]);
              break;
            }
          return h < p ? -1 : p < h ? 1 : 0;
        }),
        (o.prototype.includes = function (r, t, i) {
          return -1 !== this.indexOf(r, t, i);
        }),
        (o.prototype.indexOf = function (r, t, i) {
          return J(this, r, t, i, !0);
        }),
        (o.prototype.lastIndexOf = function (r, t, i) {
          return J(this, r, t, i, !1);
        }),
        (o.prototype.write = function (r, t, i, n) {
          if (void 0 === t) (n = 'utf8'), (i = this.length), (t = 0);
          else if (void 0 === i && 'string' == typeof t) (n = t), (i = this.length), (t = 0);
          else {
            if (!isFinite(t)) throw new Error('Buffer.write(string, encoding, offset[, length]) is no longer supported');
            (t >>>= 0), isFinite(i) ? ((i >>>= 0), void 0 === n && (n = 'utf8')) : ((n = i), (i = void 0));
          }
          const u = this.length - t;
          if (((void 0 === i || i > u) && (i = u), (r.length > 0 && (i < 0 || t < 0)) || t > this.length))
            throw new RangeError('Attempt to write outside buffer bounds');
          n || (n = 'utf8');
          let h = !1;
          for (;;)
            switch (n) {
              case 'hex':
                return ur(this, r, t, i);
              case 'utf8':
              case 'utf-8':
                return hr(this, r, t, i);
              case 'ascii':
              case 'latin1':
              case 'binary':
                return cr(this, r, t, i);
              case 'base64':
                return fr(this, r, t, i);
              case 'ucs2':
              case 'ucs-2':
              case 'utf16le':
              case 'utf-16le':
                return sr(this, r, t, i);
              default:
                if (h) throw new TypeError('Unknown encoding: ' + n);
                (n = ('' + n).toLowerCase()), (h = !0);
            }
        }),
        (o.prototype.toJSON = function () {
          return { type: 'Buffer', data: Array.prototype.slice.call(this._arr || this, 0) };
        });
      const Z = 4096;
      function ar(e, r, t) {
        let i = '';
        t = Math.min(e.length, t);
        for (let n = r; n < t; ++n) i += String.fromCharCode(127 & e[n]);
        return i;
      }
      function yr(e, r, t) {
        let i = '';
        t = Math.min(e.length, t);
        for (let n = r; n < t; ++n) i += String.fromCharCode(e[n]);
        return i;
      }
      function wr(e, r, t) {
        const i = e.length;
        (!r || r < 0) && (r = 0), (!t || t < 0 || t > i) && (t = i);
        let n = '';
        for (let u = r; u < t; ++u) n += Ir[e[u]];
        return n;
      }
      function xr(e, r, t) {
        const i = e.slice(r, t);
        let n = '';
        for (let u = 0; u < i.length - 1; u += 2) n += String.fromCharCode(i[u] + 256 * i[u + 1]);
        return n;
      }
      function C(e, r, t) {
        if (e % 1 != 0 || e < 0) throw new RangeError('offset is not uint');
        if (e + r > t) throw new RangeError('Trying to access beyond buffer length');
      }
      function D(e, r, t, i, n, u) {
        if (!o.isBuffer(e)) throw new TypeError('"buffer" argument must be a Buffer instance');
        if (r > n || r < u) throw new RangeError('"value" argument is out of bounds');
        if (t + i > e.length) throw new RangeError('Index out of range');
      }
      function Q(e, r, t, i, n) {
        nr(r, i, n, e, t, 7);
        let u = Number(r & BigInt(4294967295));
        (e[t++] = u), (u >>= 8), (e[t++] = u), (u >>= 8), (e[t++] = u), (u >>= 8), (e[t++] = u);
        let h = Number((r >> BigInt(32)) & BigInt(4294967295));
        return (e[t++] = h), (h >>= 8), (e[t++] = h), (h >>= 8), (e[t++] = h), (h >>= 8), (e[t++] = h), t;
      }
      function v(e, r, t, i, n) {
        nr(r, i, n, e, t, 7);
        let u = Number(r & BigInt(4294967295));
        (e[t + 7] = u), (u >>= 8), (e[t + 6] = u), (u >>= 8), (e[t + 5] = u), (u >>= 8), (e[t + 4] = u);
        let h = Number((r >> BigInt(32)) & BigInt(4294967295));
        return (e[t + 3] = h), (h >>= 8), (e[t + 2] = h), (h >>= 8), (e[t + 1] = h), (h >>= 8), (e[t] = h), t + 8;
      }
      function rr(e, r, t, i, n, u) {
        if (t + i > e.length) throw new RangeError('Index out of range');
        if (t < 0) throw new RangeError('Index out of range');
      }
      function tr(e, r, t, i, n) {
        return (r = +r), (t >>>= 0), n || rr(e, 0, t, 4), R.write(e, r, t, i, 23, 4), t + 4;
      }
      function er(e, r, t, i, n) {
        return (r = +r), (t >>>= 0), n || rr(e, 0, t, 8), R.write(e, r, t, i, 52, 8), t + 8;
      }
      (o.prototype.slice = function (r, t) {
        const i = this.length;
        (r = ~~r) < 0 ? (r += i) < 0 && (r = 0) : r > i && (r = i),
          (t = void 0 === t ? i : ~~t) < 0 ? (t += i) < 0 && (t = 0) : t > i && (t = i),
          t < r && (t = r);
        const n = this.subarray(r, t);
        return Object.setPrototypeOf(n, o.prototype), n;
      }),
        (o.prototype.readUintLE = o.prototype.readUIntLE =
          function (r, t, i) {
            (r >>>= 0), (t >>>= 0), i || C(r, t, this.length);
            let n = this[r],
              u = 1,
              h = 0;
            for (; ++h < t && (u *= 256); ) n += this[r + h] * u;
            return n;
          }),
        (o.prototype.readUintBE = o.prototype.readUIntBE =
          function (r, t, i) {
            (r >>>= 0), (t >>>= 0), i || C(r, t, this.length);
            let n = this[r + --t],
              u = 1;
            for (; t > 0 && (u *= 256); ) n += this[r + --t] * u;
            return n;
          }),
        (o.prototype.readUint8 = o.prototype.readUInt8 =
          function (r, t) {
            return (r >>>= 0), t || C(r, 1, this.length), this[r];
          }),
        (o.prototype.readUint16LE = o.prototype.readUInt16LE =
          function (r, t) {
            return (r >>>= 0), t || C(r, 2, this.length), this[r] | (this[r + 1] << 8);
          }),
        (o.prototype.readUint16BE = o.prototype.readUInt16BE =
          function (r, t) {
            return (r >>>= 0), t || C(r, 2, this.length), (this[r] << 8) | this[r + 1];
          }),
        (o.prototype.readUint32LE = o.prototype.readUInt32LE =
          function (r, t) {
            return (r >>>= 0), t || C(r, 4, this.length), (this[r] | (this[r + 1] << 8) | (this[r + 2] << 16)) + 16777216 * this[r + 3];
          }),
        (o.prototype.readUint32BE = o.prototype.readUInt32BE =
          function (r, t) {
            return (r >>>= 0), t || C(r, 4, this.length), 16777216 * this[r] + ((this[r + 1] << 16) | (this[r + 2] << 8) | this[r + 3]);
          }),
        (o.prototype.readBigUInt64LE = P(function (r) {
          j((r >>>= 0), 'offset');
          const t = this[r],
            i = this[r + 7];
          (void 0 === t || void 0 === i) && G(r, this.length - 8);
          const n = t + 256 * this[++r] + 65536 * this[++r] + this[++r] * 2 ** 24,
            u = this[++r] + 256 * this[++r] + 65536 * this[++r] + i * 2 ** 24;
          return BigInt(n) + (BigInt(u) << BigInt(32));
        })),
        (o.prototype.readBigUInt64BE = P(function (r) {
          j((r >>>= 0), 'offset');
          const t = this[r],
            i = this[r + 7];
          (void 0 === t || void 0 === i) && G(r, this.length - 8);
          const n = t * 2 ** 24 + 65536 * this[++r] + 256 * this[++r] + this[++r],
            u = this[++r] * 2 ** 24 + 65536 * this[++r] + 256 * this[++r] + i;
          return (BigInt(n) << BigInt(32)) + BigInt(u);
        })),
        (o.prototype.readIntLE = function (r, t, i) {
          (r >>>= 0), (t >>>= 0), i || C(r, t, this.length);
          let n = this[r],
            u = 1,
            h = 0;
          for (; ++h < t && (u *= 256); ) n += this[r + h] * u;
          return (u *= 128), n >= u && (n -= Math.pow(2, 8 * t)), n;
        }),
        (o.prototype.readIntBE = function (r, t, i) {
          (r >>>= 0), (t >>>= 0), i || C(r, t, this.length);
          let n = t,
            u = 1,
            h = this[r + --n];
          for (; n > 0 && (u *= 256); ) h += this[r + --n] * u;
          return (u *= 128), h >= u && (h -= Math.pow(2, 8 * t)), h;
        }),
        (o.prototype.readInt8 = function (r, t) {
          return (r >>>= 0), t || C(r, 1, this.length), 128 & this[r] ? -1 * (255 - this[r] + 1) : this[r];
        }),
        (o.prototype.readInt16LE = function (r, t) {
          (r >>>= 0), t || C(r, 2, this.length);
          const i = this[r] | (this[r + 1] << 8);
          return 32768 & i ? 4294901760 | i : i;
        }),
        (o.prototype.readInt16BE = function (r, t) {
          (r >>>= 0), t || C(r, 2, this.length);
          const i = this[r + 1] | (this[r] << 8);
          return 32768 & i ? 4294901760 | i : i;
        }),
        (o.prototype.readInt32LE = function (r, t) {
          return (r >>>= 0), t || C(r, 4, this.length), this[r] | (this[r + 1] << 8) | (this[r + 2] << 16) | (this[r + 3] << 24);
        }),
        (o.prototype.readInt32BE = function (r, t) {
          return (r >>>= 0), t || C(r, 4, this.length), (this[r] << 24) | (this[r + 1] << 16) | (this[r + 2] << 8) | this[r + 3];
        }),
        (o.prototype.readBigInt64LE = P(function (r) {
          j((r >>>= 0), 'offset');
          const t = this[r],
            i = this[r + 7];
          return (
            (void 0 === t || void 0 === i) && G(r, this.length - 8),
            (BigInt(this[r + 4] + 256 * this[r + 5] + 65536 * this[r + 6] + (i << 24)) << BigInt(32)) +
              BigInt(t + 256 * this[++r] + 65536 * this[++r] + this[++r] * 2 ** 24)
          );
        })),
        (o.prototype.readBigInt64BE = P(function (r) {
          j((r >>>= 0), 'offset');
          const t = this[r],
            i = this[r + 7];
          (void 0 === t || void 0 === i) && G(r, this.length - 8);
          const n = (t << 24) + 65536 * this[++r] + 256 * this[++r] + this[++r];
          return (BigInt(n) << BigInt(32)) + BigInt(this[++r] * 2 ** 24 + 65536 * this[++r] + 256 * this[++r] + i);
        })),
        (o.prototype.readFloatLE = function (r, t) {
          return (r >>>= 0), t || C(r, 4, this.length), R.read(this, r, !0, 23, 4);
        }),
        (o.prototype.readFloatBE = function (r, t) {
          return (r >>>= 0), t || C(r, 4, this.length), R.read(this, r, !1, 23, 4);
        }),
        (o.prototype.readDoubleLE = function (r, t) {
          return (r >>>= 0), t || C(r, 8, this.length), R.read(this, r, !0, 52, 8);
        }),
        (o.prototype.readDoubleBE = function (r, t) {
          return (r >>>= 0), t || C(r, 8, this.length), R.read(this, r, !1, 52, 8);
        }),
        (o.prototype.writeUintLE = o.prototype.writeUIntLE =
          function (r, t, i, n) {
            (r = +r), (t >>>= 0), (i >>>= 0), n || D(this, r, t, i, Math.pow(2, 8 * i) - 1, 0);
            let u = 1,
              h = 0;
            for (this[t] = 255 & r; ++h < i && (u *= 256); ) this[t + h] = (r / u) & 255;
            return t + i;
          }),
        (o.prototype.writeUintBE = o.prototype.writeUIntBE =
          function (r, t, i, n) {
            (r = +r), (t >>>= 0), (i >>>= 0), n || D(this, r, t, i, Math.pow(2, 8 * i) - 1, 0);
            let u = i - 1,
              h = 1;
            for (this[t + u] = 255 & r; --u >= 0 && (h *= 256); ) this[t + u] = (r / h) & 255;
            return t + i;
          }),
        (o.prototype.writeUint8 = o.prototype.writeUInt8 =
          function (r, t, i) {
            return (r = +r), (t >>>= 0), i || D(this, r, t, 1, 255, 0), (this[t] = 255 & r), t + 1;
          }),
        (o.prototype.writeUint16LE = o.prototype.writeUInt16LE =
          function (r, t, i) {
            return (r = +r), (t >>>= 0), i || D(this, r, t, 2, 65535, 0), (this[t] = 255 & r), (this[t + 1] = r >>> 8), t + 2;
          }),
        (o.prototype.writeUint16BE = o.prototype.writeUInt16BE =
          function (r, t, i) {
            return (r = +r), (t >>>= 0), i || D(this, r, t, 2, 65535, 0), (this[t] = r >>> 8), (this[t + 1] = 255 & r), t + 2;
          }),
        (o.prototype.writeUint32LE = o.prototype.writeUInt32LE =
          function (r, t, i) {
            return (
              (r = +r),
              (t >>>= 0),
              i || D(this, r, t, 4, 4294967295, 0),
              (this[t + 3] = r >>> 24),
              (this[t + 2] = r >>> 16),
              (this[t + 1] = r >>> 8),
              (this[t] = 255 & r),
              t + 4
            );
          }),
        (o.prototype.writeUint32BE = o.prototype.writeUInt32BE =
          function (r, t, i) {
            return (
              (r = +r),
              (t >>>= 0),
              i || D(this, r, t, 4, 4294967295, 0),
              (this[t] = r >>> 24),
              (this[t + 1] = r >>> 16),
              (this[t + 2] = r >>> 8),
              (this[t + 3] = 255 & r),
              t + 4
            );
          }),
        (o.prototype.writeBigUInt64LE = P(function (r, t = 0) {
          return Q(this, r, t, BigInt(0), BigInt('0xffffffffffffffff'));
        })),
        (o.prototype.writeBigUInt64BE = P(function (r, t = 0) {
          return v(this, r, t, BigInt(0), BigInt('0xffffffffffffffff'));
        })),
        (o.prototype.writeIntLE = function (r, t, i, n) {
          if (((r = +r), (t >>>= 0), !n)) {
            const F = Math.pow(2, 8 * i - 1);
            D(this, r, t, i, F - 1, -F);
          }
          let u = 0,
            h = 1,
            p = 0;
          for (this[t] = 255 & r; ++u < i && (h *= 256); )
            r < 0 && 0 === p && 0 !== this[t + u - 1] && (p = 1), (this[t + u] = (((r / h) | 0) - p) & 255);
          return t + i;
        }),
        (o.prototype.writeIntBE = function (r, t, i, n) {
          if (((r = +r), (t >>>= 0), !n)) {
            const F = Math.pow(2, 8 * i - 1);
            D(this, r, t, i, F - 1, -F);
          }
          let u = i - 1,
            h = 1,
            p = 0;
          for (this[t + u] = 255 & r; --u >= 0 && (h *= 256); )
            r < 0 && 0 === p && 0 !== this[t + u + 1] && (p = 1), (this[t + u] = (((r / h) | 0) - p) & 255);
          return t + i;
        }),
        (o.prototype.writeInt8 = function (r, t, i) {
          return (r = +r), (t >>>= 0), i || D(this, r, t, 1, 127, -128), r < 0 && (r = 255 + r + 1), (this[t] = 255 & r), t + 1;
        }),
        (o.prototype.writeInt16LE = function (r, t, i) {
          return (r = +r), (t >>>= 0), i || D(this, r, t, 2, 32767, -32768), (this[t] = 255 & r), (this[t + 1] = r >>> 8), t + 2;
        }),
        (o.prototype.writeInt16BE = function (r, t, i) {
          return (r = +r), (t >>>= 0), i || D(this, r, t, 2, 32767, -32768), (this[t] = r >>> 8), (this[t + 1] = 255 & r), t + 2;
        }),
        (o.prototype.writeInt32LE = function (r, t, i) {
          return (
            (r = +r),
            (t >>>= 0),
            i || D(this, r, t, 4, 2147483647, -2147483648),
            (this[t] = 255 & r),
            (this[t + 1] = r >>> 8),
            (this[t + 2] = r >>> 16),
            (this[t + 3] = r >>> 24),
            t + 4
          );
        }),
        (o.prototype.writeInt32BE = function (r, t, i) {
          return (
            (r = +r),
            (t >>>= 0),
            i || D(this, r, t, 4, 2147483647, -2147483648),
            r < 0 && (r = 4294967295 + r + 1),
            (this[t] = r >>> 24),
            (this[t + 1] = r >>> 16),
            (this[t + 2] = r >>> 8),
            (this[t + 3] = 255 & r),
            t + 4
          );
        }),
        (o.prototype.writeBigInt64LE = P(function (r, t = 0) {
          return Q(this, r, t, -BigInt('0x8000000000000000'), BigInt('0x7fffffffffffffff'));
        })),
        (o.prototype.writeBigInt64BE = P(function (r, t = 0) {
          return v(this, r, t, -BigInt('0x8000000000000000'), BigInt('0x7fffffffffffffff'));
        })),
        (o.prototype.writeFloatLE = function (r, t, i) {
          return tr(this, r, t, !0, i);
        }),
        (o.prototype.writeFloatBE = function (r, t, i) {
          return tr(this, r, t, !1, i);
        }),
        (o.prototype.writeDoubleLE = function (r, t, i) {
          return er(this, r, t, !0, i);
        }),
        (o.prototype.writeDoubleBE = function (r, t, i) {
          return er(this, r, t, !1, i);
        }),
        (o.prototype.copy = function (r, t, i, n) {
          if (!o.isBuffer(r)) throw new TypeError('argument should be a Buffer');
          if (
            (i || (i = 0),
            !n && 0 !== n && (n = this.length),
            t >= r.length && (t = r.length),
            t || (t = 0),
            n > 0 && n < i && (n = i),
            n === i || 0 === r.length || 0 === this.length)
          )
            return 0;
          if (t < 0) throw new RangeError('targetStart out of bounds');
          if (i < 0 || i >= this.length) throw new RangeError('Index out of range');
          if (n < 0) throw new RangeError('sourceEnd out of bounds');
          n > this.length && (n = this.length), r.length - t < n - i && (n = r.length - t + i);
          const u = n - i;
          return (
            this === r && 'function' == typeof Uint8Array.prototype.copyWithin
              ? this.copyWithin(t, i, n)
              : Uint8Array.prototype.set.call(r, this.subarray(i, n), t),
            u
          );
        }),
        (o.prototype.fill = function (r, t, i, n) {
          if ('string' == typeof r) {
            if (
              ('string' == typeof t ? ((n = t), (t = 0), (i = this.length)) : 'string' == typeof i && ((n = i), (i = this.length)),
              void 0 !== n && 'string' != typeof n)
            )
              throw new TypeError('encoding must be a string');
            if ('string' == typeof n && !o.isEncoding(n)) throw new TypeError('Unknown encoding: ' + n);
            if (1 === r.length) {
              const h = r.charCodeAt(0);
              (('utf8' === n && h < 128) || 'latin1' === n) && (r = h);
            }
          } else 'number' == typeof r ? (r &= 255) : 'boolean' == typeof r && (r = Number(r));
          if (t < 0 || this.length < t || this.length < i) throw new RangeError('Out of range index');
          if (i <= t) return this;
          let u;
          if (((t >>>= 0), (i = void 0 === i ? this.length : i >>> 0), r || (r = 0), 'number' == typeof r))
            for (u = t; u < i; ++u) this[u] = r;
          else {
            const h = o.isBuffer(r) ? r : o.from(r, n),
              p = h.length;
            if (0 === p) throw new TypeError('The value "' + r + '" is invalid for argument "value"');
            for (u = 0; u < i - t; ++u) this[u + t] = h[u % p];
          }
          return this;
        });
      const W = {};
      function H(e, r, t) {
        W[e] = class extends t {
          constructor() {
            super(),
              Object.defineProperty(this, 'message', { value: r.apply(this, arguments), writable: !0, configurable: !0 }),
              (this.name = `${this.name} [${e}]`),
              delete this.name;
          }
          get code() {
            return e;
          }
          set code(n) {
            Object.defineProperty(this, 'code', { configurable: !0, enumerable: !0, value: n, writable: !0 });
          }
          toString() {
            return `${this.name} [${e}]: ${this.message}`;
          }
        };
      }
      function ir(e) {
        let r = '',
          t = e.length;
        const i = '-' === e[0] ? 1 : 0;
        for (; t >= i + 4; t -= 3) r = `_${e.slice(t - 3, t)}${r}`;
        return `${e.slice(0, t)}${r}`;
      }
      function nr(e, r, t, i, n, u) {
        if (e > t || e < r) {
          const h = 'bigint' == typeof r ? 'n' : '';
          let p;
          throw (
            ((p =
              u > 3
                ? 0 === r || r === BigInt(0)
                  ? `>= 0${h} and < 2${h} ** ${8 * (u + 1)}${h}`
                  : `>= -(2${h} ** ${8 * (u + 1) - 1}${h}) and < 2 ** ${8 * (u + 1) - 1}${h}`
                : `>= ${r}${h} and <= ${t}${h}`),
            new W.ERR_OUT_OF_RANGE('value', p, e))
          );
        }
        !(function Br(e, r, t) {
          j(r, 'offset'), (void 0 === e[r] || void 0 === e[r + t]) && G(r, e.length - (t + 1));
        })(i, n, u);
      }
      function j(e, r) {
        if ('number' != typeof e) throw new W.ERR_INVALID_ARG_TYPE(r, 'number', e);
      }
      function G(e, r, t) {
        throw Math.floor(e) !== e
          ? (j(e, t), new W.ERR_OUT_OF_RANGE(t || 'offset', 'an integer', e))
          : r < 0
            ? new W.ERR_BUFFER_OUT_OF_BOUNDS()
            : new W.ERR_OUT_OF_RANGE(t || 'offset', `>= ${t ? 1 : 0} and <= ${r}`, e);
      }
      H(
        'ERR_BUFFER_OUT_OF_BOUNDS',
        function (e) {
          return e ? `${e} is outside of buffer bounds` : 'Attempt to access memory outside buffer bounds';
        },
        RangeError,
      ),
        H(
          'ERR_INVALID_ARG_TYPE',
          function (e, r) {
            return `The "${e}" argument must be of type number. Received type ${typeof r}`;
          },
          TypeError,
        ),
        H(
          'ERR_OUT_OF_RANGE',
          function (e, r, t) {
            let i = `The value of "${e}" is out of range.`,
              n = t;
            return (
              Number.isInteger(t) && Math.abs(t) > 2 ** 32
                ? (n = ir(String(t)))
                : 'bigint' == typeof t &&
                  ((n = String(t)), (t > BigInt(2) ** BigInt(32) || t < -(BigInt(2) ** BigInt(32))) && (n = ir(n)), (n += 'n')),
              (i += ` It must be ${r}. Received ${n}`),
              i
            );
          },
          RangeError,
        );
      const dr = /[^+/0-9A-Za-z-_]/g;
      function V(e, r) {
        let t;
        r = r || 1 / 0;
        const i = e.length;
        let n = null;
        const u = [];
        for (let h = 0; h < i; ++h) {
          if (((t = e.charCodeAt(h)), t > 55295 && t < 57344)) {
            if (!n) {
              if (t > 56319) {
                (r -= 3) > -1 && u.push(239, 191, 189);
                continue;
              }
              if (h + 1 === i) {
                (r -= 3) > -1 && u.push(239, 191, 189);
                continue;
              }
              n = t;
              continue;
            }
            if (t < 56320) {
              (r -= 3) > -1 && u.push(239, 191, 189), (n = t);
              continue;
            }
            t = 65536 + (((n - 55296) << 10) | (t - 56320));
          } else n && (r -= 3) > -1 && u.push(239, 191, 189);
          if (((n = null), t < 128)) {
            if ((r -= 1) < 0) break;
            u.push(t);
          } else if (t < 2048) {
            if ((r -= 2) < 0) break;
            u.push((t >> 6) | 192, (63 & t) | 128);
          } else if (t < 65536) {
            if ((r -= 3) < 0) break;
            u.push((t >> 12) | 224, ((t >> 6) & 63) | 128, (63 & t) | 128);
          } else {
            if (!(t < 1114112)) throw new Error('Invalid code point');
            if ((r -= 4) < 0) break;
            u.push((t >> 18) | 240, ((t >> 12) & 63) | 128, ((t >> 6) & 63) | 128, (63 & t) | 128);
          }
        }
        return u;
      }
      function or(e) {
        return b.toByteArray(
          (function Er(e) {
            if ((e = (e = e.split('=')[0]).trim().replace(dr, '')).length < 2) return '';
            for (; e.length % 4 != 0; ) e += '=';
            return e;
          })(e),
        );
      }
      function z(e, r, t, i) {
        let n;
        for (n = 0; n < i && !(n + t >= r.length || n >= e.length); ++n) r[n + t] = e[n];
        return n;
      }
      function N(e, r) {
        return e instanceof r || (null != e && null != e.constructor && null != e.constructor.name && e.constructor.name === r.name);
      }
      function K(e) {
        return e != e;
      }
      const Ir = (function () {
        const e = '0123456789abcdef',
          r = new Array(256);
        for (let t = 0; t < 16; ++t) {
          const i = 16 * t;
          for (let n = 0; n < 16; ++n) r[i + n] = e[t] + e[n];
        }
        return r;
      })();
      function P(e) {
        return typeof BigInt > 'u' ? Fr : e;
      }
      function Fr() {
        throw new Error('BigInt not supported');
      }
    },
    2020: (Y, M) => {
      (M.read = function (d, l, b, R, m) {
        var x,
          y,
          f = 8 * m - R - 1,
          o = (1 << f) - 1,
          I = o >> 1,
          w = -7,
          E = b ? m - 1 : 0,
          T = b ? -1 : 1,
          c = d[l + E];
        for (E += T, x = c & ((1 << -w) - 1), c >>= -w, w += f; w > 0; x = 256 * x + d[l + E], E += T, w -= 8);
        for (y = x & ((1 << -w) - 1), x >>= -w, w += R; w > 0; y = 256 * y + d[l + E], E += T, w -= 8);
        if (0 === x) x = 1 - I;
        else {
          if (x === o) return y ? NaN : (1 / 0) * (c ? -1 : 1);
          (y += Math.pow(2, R)), (x -= I);
        }
        return (c ? -1 : 1) * y * Math.pow(2, x - R);
      }),
        (M.write = function (d, l, b, R, m, x) {
          var y,
            f,
            o,
            I = 8 * x - m - 1,
            w = (1 << I) - 1,
            E = w >> 1,
            T = 23 === m ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
            c = R ? 0 : x - 1,
            s = R ? 1 : -1,
            a = l < 0 || (0 === l && 1 / l < 0) ? 1 : 0;
          for (
            l = Math.abs(l),
              isNaN(l) || l === 1 / 0
                ? ((f = isNaN(l) ? 1 : 0), (y = w))
                : ((y = Math.floor(Math.log(l) / Math.LN2)),
                  l * (o = Math.pow(2, -y)) < 1 && (y--, (o *= 2)),
                  (l += y + E >= 1 ? T / o : T * Math.pow(2, 1 - E)) * o >= 2 && (y++, (o /= 2)),
                  y + E >= w
                    ? ((f = 0), (y = w))
                    : y + E >= 1
                      ? ((f = (l * o - 1) * Math.pow(2, m)), (y += E))
                      : ((f = l * Math.pow(2, E - 1) * Math.pow(2, m)), (y = 0)));
            m >= 8;
            d[b + c] = 255 & f, c += s, f /= 256, m -= 8
          );
          for (y = (y << m) | f, I += m; I > 0; d[b + c] = 255 & y, c += s, y /= 256, I -= 8);
          d[b + c - s] |= 128 * a;
        });
    },
  },
]);
