This repo demonstrates runtime error when extracting zip files using zip.js on Node.js (verified on macOS)

```
npm install
```

```
$ node zipjsCannotHandleWebStream.mjs 
node:internal/deps/undici/undici:4645
          throw new TypeError("Received non-Uint8Array chunk");
                ^

TypeError: Received non-Uint8Array chunk
    at readAllBytes (node:internal/deps/undici/undici:4645:17)
    at async fullyReadBody (node:internal/deps/undici/undici:4609:22)
    at async consumeBody (node:internal/deps/undici/undici:5728:7)
    at async ZipReader.getEntriesGenerator (file:///Users/tai2/zip.js-unzip-test/node_modules/@zip.js/zip.js/lib/core/zip-reader.js:192:28)
    at async ZipReader.getEntries (file:///Users/tai2/zip.js-unzip-test/node_modules/@zip.js/zip.js/lib/core/zip-reader.js:411:20)
    at async main (file:///Users/tai2/zip.js-unzip-test/zipjsCannotHandleWebStream.mjs:10:19)
    at async file:///Users/tai2/zip.js-unzip-test/zipjsCannotHandleWebStream.mjs:14:1

Node.js v22.13.1
```

```
$ node undiciRaisesErrorWhenWebStrea.mjs 
node:internal/deps/undici/undici:4645
          throw new TypeError("Received non-Uint8Array chunk");
                ^

TypeError: Received non-Uint8Array chunk
    at readAllBytes (node:internal/deps/undici/undici:4645:17)
    at async fullyReadBody (node:internal/deps/undici/undici:4609:22)
    at async consumeBody (node:internal/deps/undici/undici:5728:7)
    at async main (file:///Users/tai2/zip.js-unzip-test/undiciRaisesErrorWhenWebStrea.mjs:9:3)
    at async file:///Users/tai2/zip.js-unzip-test/undiciRaisesErrorWhenWebStrea.mjs:12:1

Node.js v22.13.1
```

```
$ node nodeFileStreamReturnsArrayBuffer.mjs 
ArrayBuffer {
  [Uint8Contents]: <50 4b 03 04 14 00 08 00 08 00 54 63 2d 5c 00 00 00 00 00 00 00 00 00 00 00 00 05 00 20 00 61 2e 74 78 74 75 78 0b 00 01 04 f6 01 00 00 04 14 00 00 00 55 54 0d 00 07 70 bb 65 69 71 bb 65 69 70 bb 65 69 f3 48 cd c9 c9 d7 51 28 cf 2f ca 49 01 00 50 4b 07 08 c2 a9 9a e7 0e 00 00 00 0c 00 00 00 50 4b 01 ... 94 more bytes>,
  byteLength: 194
}
```
