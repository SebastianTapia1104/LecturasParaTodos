import '@testing-library/jest-dom';

const { TextDecoder, TextEncoder } = require('util');
const { ReadableStream, TransformStream, WritableStream } = require('stream/web');

if (typeof global.TextEncoder === 'undefined') global.TextEncoder = TextEncoder;
if (typeof global.TextDecoder === 'undefined') global.TextDecoder = TextDecoder;
if (typeof global.ReadableStream === 'undefined') global.ReadableStream = ReadableStream;
if (typeof global.TransformStream === 'undefined') global.TransformStream = TransformStream;
if (typeof global.WritableStream === 'undefined') global.WritableStream = WritableStream;

const { act, cleanup } = require('@testing-library/react');
const { server } = require('./mocks/server');
const { reiniciarEstado } = require('./store/store');

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

afterEach(() => {
  cleanup();
  server.resetHandlers();
  act(() => {
    reiniciarEstado();
  });
});

afterAll(() => server.close());
