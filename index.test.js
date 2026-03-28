"use strict";
// DHS Deva
// Copyright ©2000-20206 Quinn A Michaels; All rights reserved. 
// Distributed under VLA:73051635940589432399 LICENSE.md
// Saturday, March 28, 2026 - 3:25:35 AM

const {expect} = require('chai')
const CIADeva = require('./index.js');

describe(CIADeva.me.name, () => {
  beforeEach(() => {
    return CIADeva.init()
  });
  it('Check the DEVA Object', () => {
    expect(CIADeva).to.be.an('object');
    expect(CIADeva).to.have.property('agent');
    expect(CIADeva).to.have.property('vars');
    expect(CIADeva).to.have.property('listeners');
    expect(CIADeva).to.have.property('methods');
    expect(CIADeva).to.have.property('modules');
  });
})
