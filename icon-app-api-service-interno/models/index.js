'use strict';

const configJson = {
  "qa-r": {
    "ui_host": "",
    "cognito": "sa-east-1_NmbGipAEB",
    "cognito_arn": "arn:aws:cognito-idp:sa-east-1:932181321609:userpool/sa-east-1_NmbGipAEB",
    "cognito_region": "sa-east-1",
    "cognito_client_id": "62fb7omduod0elrrkodiav464v",
    "cognito_identity_pool_id": "sa-east-1:aa707e27-7614-4173-8272-5266f440d50f",
    "region": "sa-east-1",
    "vpc_security_gateway": [""],
    "vpc_subnet": [""],
    "database": {
      "username": "root",
      "password": "cgJgUjoSgKwlLevQEhfRCcrxxRLjFpNu",
      "name": "railway",
      "host": "ballast.proxy.rlwy.net",
      "dialect": "mysql",
      "port": 54457,
      "define": {
        "freezeTableName": true
      },
      "dialectOptions": {
        "connectTimeout": 60000,
        "decimalNumbers": true
      },
      "pool": {
        "max": 5,
        "min": 0,
        "acquire": 30000,
        "idle": 10000
      }
    }
  },
  "prod": {
    "ui_host": "",
    "cognito": "",
    "cognito_arn": "",
    "cognito_region": "",
    "cognito_client_id": "",
    "cognito_identity_pool_id": "",
    "region": "",
    "vpc_security_gateway": [""],
    "vpc_subnet": [""],
    "database": {
      "username": "",
      "password": "",
      "name": "",
      "host": "",
      "dialect": "",
      "define": {
        "freezeTableName": true
      },
      "dialectOptions": {
        "connectTimeout": 4000,
        "decimalNumbers": true
      }
    }
  },
  "retry": {
    "match": [
      "/ETIMEDOUT/",
      "/EHOSTUNREACH/",
      "/ECONNRESET/",
      "/ECONNREFUSED/",
      "/ETIMEDOUT/",
      "/ESOCKETTIMEDOUT/",
      "/EHOSTUNREACH/",
      "/EPIPE/",
      "/EAI_AGAIN/",
      "/SequelizeConnectionError/",
      "/SequelizeConnectionRefusedError/",
      "/SequelizeHostNotFoundError/",
      "/SequelizeHostNotReachableError/",
      "/SequelizeInvalidConnectionError/",
      "/SequelizeConnectionTimedOutError/"
    ],
    "max": 5
  }
};

const env = process.env.STAGE || 'qa-r';
const Sequelize = require('sequelize');
const db = {};

const config = configJson[env];

config['logging'] = (str) => {
  return (env !== 'prod' && env !== 'qa') ? console.info(str) : false;
};

const sequelize = new Sequelize(
  config.database.name,
  config.database.username,
  config.database.password,
  {
    host: config.database.host,
    port: config.database.port,
    dialect: config.database.dialect,
    dialectOptions: config.database.dialectOptions || {},
    define: config.database.define || {},
    pool: config.database.pool || {},
    logging: config.logging
  }
);

// Carrega os modelos explicitamente
const analise_dre_custo = require('./analise_dre_custo')(sequelize, Sequelize.DataTypes);
const analise_objetivo_endividamento = require('./analise_objetivo_endividamento')(sequelize, Sequelize.DataTypes);
const analise_objetivo_receitas = require('./analise_objetivo_receitas')(sequelize, Sequelize.DataTypes);
const analise_objetivo_rentabilidade = require('./analise_objetivo_rentabilidade')(sequelize, Sequelize.DataTypes);
const clientes = require('./clientes')(sequelize, Sequelize.DataTypes);
const clientes_swot = require('./clientes_swot')(sequelize, Sequelize.DataTypes);
const clientes_swot_opcoes_ameaca = require('./clientes_swot_opcoes_ameaca')(sequelize, Sequelize.DataTypes);
const clientes_swot_opcoes_oportunidade = require('./clientes_swot_opcoes_oportunidade')(sequelize, Sequelize.DataTypes);
const concorrentes = require('./concorrentes')(sequelize, Sequelize.DataTypes);
const concorrentes_swot = require('./concorrentes_swot')(sequelize, Sequelize.DataTypes);
const concorrentes_swot_opcoes = require('./concorrentes_swot_opcoes')(sequelize, Sequelize.DataTypes);
const concorrentes_swot_opcoes_ameaca = require('./concorrentes_swot_opcoes_ameaca')(sequelize, Sequelize.DataTypes);
const concorrentes_swot_opcoes_oportunidade = require('./concorrentes_swot_opcoes_oportunidade')(sequelize, Sequelize.DataTypes);
const diagnostico = require('./diagnostico')(sequelize, Sequelize.DataTypes);
const diagnosticoexternoavaliacao = require('./diagnosticoexternoavaliacao')(sequelize, Sequelize.DataTypes);
const diretrizes_eficacia_dre = require('./diretrizes_eficacia_dre')(sequelize, Sequelize.DataTypes);
const diretrizes_eficacia_levantamento = require('./diretrizes_eficacia_levantamento')(sequelize, Sequelize.DataTypes);
const diretrizes_eficacia_metas_personalizadas = require('./diretrizes_eficacia_metas_personalizadas')(sequelize, Sequelize.DataTypes);
const diretrizes_tarefas = require('./diretrizes_tarefas')(sequelize, Sequelize.DataTypes);
const diretrizes_tarefas_atividades = require('./diretrizes_tarefas_atividades')(sequelize, Sequelize.DataTypes);
const diretrizes_tarefas_responsaveis = require('./diretrizes_tarefas_responsaveis')(sequelize, Sequelize.DataTypes);
const dre = require('./dre')(sequelize, Sequelize.DataTypes);
const dre_despesas = require('./dre_despesas')(sequelize, Sequelize.DataTypes);
const empresas = require('./empresas')(sequelize, Sequelize.DataTypes);
const empresas_integracao_omie = require('./empresas_integracao_omie')(sequelize, Sequelize.DataTypes);
const empresas_premium = require('./empresas_premium')(sequelize, Sequelize.DataTypes);
const empresas_premium_faturamento = require('./empresas_premium_faturamento')(sequelize, Sequelize.DataTypes);
const empresas_roles_company = require('./empresas_roles_company')(sequelize, Sequelize.DataTypes);
const empresa_exercicios = require('./empresa_exercicios')(sequelize, Sequelize.DataTypes);
const empresa_responsaveis = require('./empresa_responsaveis')(sequelize, Sequelize.DataTypes);
const empresa_usuarios = require('./empresa_usuarios')(sequelize, Sequelize.DataTypes);
const estrategias = require('./estrategias')(sequelize, Sequelize.DataTypes);
const fornecedores = require('./fornecedores')(sequelize, Sequelize.DataTypes);
const fornecedores_swot = require('./fornecedores_swot')(sequelize, Sequelize.DataTypes);
const fornecedores_swot_opcoes_ameaca = require('./fornecedores_swot_opcoes_ameaca')(sequelize, Sequelize.DataTypes);
const fornecedores_swot_opcoes_oportunidade = require('./fornecedores_swot_opcoes_oportunidade')(sequelize, Sequelize.DataTypes);
const macro = require('./macro')(sequelize, Sequelize.DataTypes);
const macros_swot_opcoes_ameaca = require('./macros_swot_opcoes_ameaca')(sequelize, Sequelize.DataTypes);
const macros_swot_opcoes_oportunidade = require('./macros_swot_opcoes_oportunidade')(sequelize, Sequelize.DataTypes);
const macro_swot = require('./macro_swot')(sequelize, Sequelize.DataTypes);
const materiais_associados = require('./materiais_associados')(sequelize, Sequelize.DataTypes);
const objetivo_competencia = require('./objetivo_competencia')(sequelize, Sequelize.DataTypes);
const objetivo_custos = require('./objetivo_custos')(sequelize, Sequelize.DataTypes);
const objetivo_custos_despesa = require('./objetivo_custos_despesa')(sequelize, Sequelize.DataTypes);
const objetivo_custo_mensal = require('./objetivo_custo_mensal')(sequelize, Sequelize.DataTypes);
const objetivo_custo_mensal_fatores = require('./objetivo_custo_mensal_fatores')(sequelize, Sequelize.DataTypes);
const objetivo_eficiencia = require('./objetivo_eficiencia')(sequelize, Sequelize.DataTypes);
const objetivo_endividamento = require('./objetivo_endividamento')(sequelize, Sequelize.DataTypes);
const objetivo_engajamento = require('./objetivo_engajamento')(sequelize, Sequelize.DataTypes);
const objetivo_entrega = require('./objetivo_entrega')(sequelize, Sequelize.DataTypes);
const objetivo_estrategias = require('./objetivo_estrategias')(sequelize, Sequelize.DataTypes);
const objetivo_estrategias_comercial = require('./objetivo_estrategias_comercial')(sequelize, Sequelize.DataTypes);
const objetivo_estrategias_pessoas = require('./objetivo_estrategias_pessoas')(sequelize, Sequelize.DataTypes);
const objetivo_estrategias_processos = require('./objetivo_estrategias_processos')(sequelize, Sequelize.DataTypes);
const objetivo_inovacao = require('./objetivo_inovacao')(sequelize, Sequelize.DataTypes);
const objetivo_logistica = require('./objetivo_logistica')(sequelize, Sequelize.DataTypes);
const objetivo_marketing = require('./objetivo_marketing')(sequelize, Sequelize.DataTypes);
const objetivo_produtividade = require('./objetivo_produtividade')(sequelize, Sequelize.DataTypes);
const objetivo_qualidade = require('./objetivo_qualidade')(sequelize, Sequelize.DataTypes);
const objetivo_receitas = require('./objetivo_receitas')(sequelize, Sequelize.DataTypes);
const objetivo_relacionamento = require('./objetivo_relacionamento')(sequelize, Sequelize.DataTypes);
const objetivo_rentabilidade = require('./objetivo_rentabilidade')(sequelize, Sequelize.DataTypes);
const objetivo_retencao = require('./objetivo_retencao')(sequelize, Sequelize.DataTypes);
const objetivo_satisfacao_cliente = require('./objetivo_satisfacao_cliente')(sequelize, Sequelize.DataTypes);
const objetivo_vendas = require('./objetivo_vendas')(sequelize, Sequelize.DataTypes);
const permissions = require('./permissions')(sequelize, Sequelize.DataTypes);
const permissions_roles = require('./permissions_roles')(sequelize, Sequelize.DataTypes);
const permissions_roles_company = require('./permissions_roles_company')(sequelize, Sequelize.DataTypes);
const pessoas = require('./pessoas')(sequelize, Sequelize.DataTypes);
const pessoas_avaliacao = require('./pessoas_avaliacao')(sequelize, Sequelize.DataTypes);
const processos = require('./processos')(sequelize, Sequelize.DataTypes);
const processos_avaliacao = require('./processos_avaliacao')(sequelize, Sequelize.DataTypes);
const questionarios = require('./questionarios')(sequelize, Sequelize.DataTypes);
const questionarios_avaliacao = require('./questionarios_avaliacao')(sequelize, Sequelize.DataTypes);
const questionario_swot = require('./questionario_swot')(sequelize, Sequelize.DataTypes);
const resumo_interno = require('./resumo_interno')(sequelize, Sequelize.DataTypes);
const roles = require('./roles')(sequelize, Sequelize.DataTypes);
const roles_company = require('./roles_company')(sequelize, Sequelize.DataTypes);
const swot_ameacas = require('./swot_ameacas')(sequelize, Sequelize.DataTypes);
const Swot_FFC = require('./Swot_FFC')(sequelize, Sequelize.DataTypes);
const Swot_Forca_Fraqueza = require('./Swot_Forca_Fraqueza')(sequelize, Sequelize.DataTypes);
const swot_oportunidades = require('./swot_oportunidades')(sequelize, Sequelize.DataTypes);
const tabela_swot_interno = require('./tabela_swot_interno')(sequelize, Sequelize.DataTypes);
const tracker = require('./tracker')(sequelize, Sequelize.DataTypes);
const users_roles = require('./users_roles')(sequelize, Sequelize.DataTypes);
const users_roles_company = require('./users_roles_company')(sequelize, Sequelize.DataTypes);
const usuario_convites = require('./usuario_convites')(sequelize, Sequelize.DataTypes);
const usuario_log = require('./usuario_log')(sequelize, Sequelize.DataTypes);
const usuario_logo = require('./usuario_logo')(sequelize, Sequelize.DataTypes);
const Usuario_Migrar = require('./Usuario_Migrar')(sequelize, Sequelize.DataTypes);
const usuario_upgrade = require('./usuario_upgrade')(sequelize, Sequelize.DataTypes);
const vendas = require('./vendas')(sequelize, Sequelize.DataTypes);
const vendas_avaliacao = require('./vendas_avaliacao')(sequelize, Sequelize.DataTypes);

// Adiciona os modelos ao objeto db usando o nome correto do modelo
db[analise_dre_custo.name] = analise_dre_custo;
db[analise_objetivo_endividamento.name] = analise_objetivo_endividamento;
db[analise_objetivo_receitas.name] = analise_objetivo_receitas;
db[analise_objetivo_rentabilidade.name] = analise_objetivo_rentabilidade;
db[clientes.name] = clientes;
db[clientes_swot.name] = clientes_swot;
db[clientes_swot_opcoes_ameaca.name] = clientes_swot_opcoes_ameaca;
db[clientes_swot_opcoes_oportunidade.name] = clientes_swot_opcoes_oportunidade;
db[concorrentes.name] = concorrentes;
db[concorrentes_swot.name] = concorrentes_swot;
db[concorrentes_swot_opcoes.name] = concorrentes_swot_opcoes;
db[concorrentes_swot_opcoes_ameaca.name] = concorrentes_swot_opcoes_ameaca;
db[concorrentes_swot_opcoes_oportunidade.name] = concorrentes_swot_opcoes_oportunidade;
db[diagnostico.name] = diagnostico;
db[diagnosticoexternoavaliacao.name] = diagnosticoexternoavaliacao;
db[diretrizes_eficacia_dre.name] = diretrizes_eficacia_dre;
db[diretrizes_eficacia_levantamento.name] = diretrizes_eficacia_levantamento;
db[diretrizes_eficacia_metas_personalizadas.name] = diretrizes_eficacia_metas_personalizadas;
db[diretrizes_tarefas.name] = diretrizes_tarefas;
db[diretrizes_tarefas_atividades.name] = diretrizes_tarefas_atividades;
db[diretrizes_tarefas_responsaveis.name] = diretrizes_tarefas_responsaveis;
db[dre.name] = dre;
db[dre_despesas.name] = dre_despesas;
db[empresas.name] = empresas;
db[empresas_integracao_omie.name] = empresas_integracao_omie;
db[empresas_premium.name] = empresas_premium;
db[empresas_premium_faturamento.name] = empresas_premium_faturamento;
db[empresas_roles_company.name] = empresas_roles_company;
db[empresa_exercicios.name] = empresa_exercicios;
db[empresa_responsaveis.name] = empresa_responsaveis;
db[empresa_usuarios.name] = empresa_usuarios;
db[estrategias.name] = estrategias;
db[fornecedores.name] = fornecedores;
db[fornecedores_swot.name] = fornecedores_swot;
db[fornecedores_swot_opcoes_ameaca.name] = fornecedores_swot_opcoes_ameaca;
db[fornecedores_swot_opcoes_oportunidade.name] = fornecedores_swot_opcoes_oportunidade;
db[macro.name] = macro;
db[macros_swot_opcoes_ameaca.name] = macros_swot_opcoes_ameaca;
db[macros_swot_opcoes_oportunidade.name] = macros_swot_opcoes_oportunidade;
db[macro_swot.name] = macro_swot;
db[materiais_associados.name] = materiais_associados;
db[objetivo_competencia.name] = objetivo_competencia;
db[objetivo_custos.name] = objetivo_custos;
db[objetivo_custos_despesa.name] = objetivo_custos_despesa;
db[objetivo_custo_mensal.name] = objetivo_custo_mensal;
db[objetivo_custo_mensal_fatores.name] = objetivo_custo_mensal_fatores;
db[objetivo_eficiencia.name] = objetivo_eficiencia;
db[objetivo_endividamento.name] = objetivo_endividamento;
db[objetivo_engajamento.name] = objetivo_engajamento;
db[objetivo_entrega.name] = objetivo_entrega;
db[objetivo_estrategias.name] = objetivo_estrategias;
db[objetivo_estrategias_comercial.name] = objetivo_estrategias_comercial;
db[objetivo_estrategias_pessoas.name] = objetivo_estrategias_pessoas;
db[objetivo_estrategias_processos.name] = objetivo_estrategias_processos;
db[objetivo_inovacao.name] = objetivo_inovacao;
db[objetivo_logistica.name] = objetivo_logistica;
db[objetivo_marketing.name] = objetivo_marketing;
db[objetivo_produtividade.name] = objetivo_produtividade;
db[objetivo_qualidade.name] = objetivo_qualidade;
db[objetivo_receitas.name] = objetivo_receitas;
db[objetivo_relacionamento.name] = objetivo_relacionamento;
db[objetivo_rentabilidade.name] = objetivo_rentabilidade;
db[objetivo_retencao.name] = objetivo_retencao;
db[objetivo_satisfacao_cliente.name] = objetivo_satisfacao_cliente;
db[objetivo_vendas.name] = objetivo_vendas;
db[permissions.name] = permissions;
db[permissions_roles.name] = permissions_roles;
db[permissions_roles_company.name] = permissions_roles_company;
db[pessoas.name] = pessoas;
db[pessoas_avaliacao.name] = pessoas_avaliacao;
db[processos.name] = processos;
db[processos_avaliacao.name] = processos_avaliacao;
db[questionarios.name] = questionarios;
db[questionarios_avaliacao.name] = questionarios_avaliacao;
db[questionario_swot.name] = questionario_swot;
db[resumo_interno.name] = resumo_interno;
db[roles.name] = roles;
db[roles_company.name] = roles_company;
db[swot_ameacas.name] = swot_ameacas;
db[Swot_FFC.name] = Swot_FFC;
db[Swot_Forca_Fraqueza.name] = Swot_Forca_Fraqueza;
db[swot_oportunidades.name] = swot_oportunidades;
db[tabela_swot_interno.name] = tabela_swot_interno;
db[tracker.name] = tracker;
db[users_roles.name] = users_roles;
db[users_roles_company.name] = users_roles_company;
db[usuario_convites.name] = usuario_convites;
db[usuario_log.name] = usuario_log;
db[usuario_logo.name] = usuario_logo;
db[Usuario_Migrar.name] = Usuario_Migrar;
db[usuario_upgrade.name] = usuario_upgrade;
db[vendas.name] = vendas;
db[vendas_avaliacao.name] = vendas_avaliacao;

// Associações (se existirem)
Object.keys(db).forEach(modelName => {
  
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

console.log("Associations established for models:", Object.keys(db)); // <-- Aqui é o lugar certo
console.log("✅ Models carregados:", Object.keys(db)); // <-- Aqui é o lugar certo

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
