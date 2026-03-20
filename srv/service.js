const cds = require('@sap/cds')

module.exports = class MyService extends cds.ApplicationService { init() {

  const { students } = cds.entities('MyService')


  this.on ('READ', students, async (req) => {
      const data = cds.run('CALL "proooo"(OUT_TAB => ?)');
      return data;
  })


  return super.init()
}}
