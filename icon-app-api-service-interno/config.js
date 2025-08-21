// ./config.js (na raiz)
const path = require('path');
const fs = require('fs');
const process = require('process');

const CONFIG_PATH = path.resolve(__dirname, 'config/config.json');

function loadConfig() {
  try {
    // Verifica se o arquivo existe
    if (!fs.existsSync(CONFIG_PATH)) {
      throw new Error(`Arquivo não encontrado: ${CONFIG_PATH}`);
    }

    const rawData = fs.readFileSync(CONFIG_PATH, 'utf8');
    const config = JSON.parse(rawData);
    
    // Validação básica
    if (!config['qa-r']) {
      throw new Error('Configuração para qa-r não encontrada');
    }
    
    return config;
  } catch (error) {
    console.error('❌ Erro ao carregar configuração:', error);
    process.exit(1);
  }
}

module.exports = (stage = process.env.STAGE || 'qa-r') => {
  const allConfigs = loadConfig();
  const stageConfig = allConfigs[stage] || allConfigs['qa-r'];
  
  return {
    ...stageConfig,
    // Configurações padrão adicionais
    logging: stageConfig.logging !== undefined 
      ? stageConfig.logging
      : stage !== 'prod' // Log ativado para não-produção
  };
};