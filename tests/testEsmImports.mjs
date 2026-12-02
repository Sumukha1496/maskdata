import { expect } from 'chai';
import { createRequire } from 'node:module';

// 1. Named ESM imports + default ESM import
import MaskDataDefault, {
  maskPassword,
  maskJSON2,
  maskPhone,
  maskEmail2,
  maskCard,
  maskString,
  maskStringV2,
  maskUuid,
  maskJwt,
  getInnerProperty,
  replaceValue,
} from '../index.js';

// 2. CommonJS require
const require = createRequire(import.meta.url);
const MaskDataCJS = require('../index.js');

describe('Native Node.js ESM and CommonJS interop', () => {
  const namedExports = {
    maskPassword,
    maskJSON2,
    maskPhone,
    maskEmail2,
    maskCard,
    maskString,
    maskStringV2,
    maskUuid,
    maskJwt,
    getInnerProperty,
    replaceValue,
  };

  it('should expose all public methods as named ESM exports matching default and CJS exports', () => {
    for (const [method, fn] of Object.entries(namedExports)) {
      expect(fn).to.be.a('function');
      expect(fn).to.equal(MaskDataDefault[method]);
      expect(fn).to.equal(MaskDataCJS[method]);
    }
  });

  it('should produce identical masking output across named ESM, default ESM, and CJS imports', () => {
    expect(maskEmail2('alice@example.com')).to.equal(MaskDataCJS.maskEmail2('alice@example.com'));
    expect(maskPhone('+85212345678')).to.equal(MaskDataCJS.maskPhone('+85212345678'));
    expect(maskCard('1234-5678-1234-5678')).to.equal(MaskDataCJS.maskCard('1234-5678-1234-5678'));
  });
});
