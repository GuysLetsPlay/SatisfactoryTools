const axios = require('axios');
const request = {
  name: 'test',
  icon: null,
  resourceMax: {Desc_IronOre_C: 1000},
  resourceWeight: {Desc_IronOre_C: 1},
  blockedResources: [],
  blockedRecipes: [],
  allowedAlternateRecipes: [],
  sinkableResources: [],
  production: [{item:'Desc_IronPlate_C',type:'perMinute',amount:10,ratio:0}],
  input: [],
  gameVersion: '1.0.0',
  productionCostMultiplier: 1.5,
};

axios.post('https://api.satisfactorytools.com/v2/solver', request)
  .then(res => {
    console.log('status', res.status);
    console.log(JSON.stringify(res.data).slice(0,1000));
  })
  .catch(err => {
    if (err.response) {
      console.error('status', err.response.status);
      console.error(JSON.stringify(err.response.data));
    } else {
      console.error(err.message);
    }
    process.exit(1);
  });
