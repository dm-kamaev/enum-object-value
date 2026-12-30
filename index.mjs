import mod from './index.js';

// Node ESM gives module.exports ({ default: Class }); bundlers may give the Class directly.
const EnumObject = mod.default ?? mod;

export default EnumObject;
