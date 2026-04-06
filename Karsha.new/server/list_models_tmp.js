require('dotenv').config();
const fs = require('fs');
const apiKey = process.env.GEMINI_API_KEY;
fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`)
  .then(res => res.json())
  .then(data => {
    if (data.models) {
      const models = data.models.map(m => m.name);
      fs.writeFileSync('models_list.json', JSON.stringify(models, null, 2));
    }
  })
  .catch(err => console.error(err));
