const { v4: uuidv4 } = require("uuid");

const generateApiKey = () => {
  const raw = uuidv4().replace(/-/g, "");
  return `lf_${raw}`;
};

module.exports = { generateApiKey };
