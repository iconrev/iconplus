// Default to dev if not set
const stage =
	typeof process.env.REACT_APP_STAGE === "undefined"
		? "qa-r"
		: process.env.REACT_APP_STAGE;

const config = {
	// "prod-local": {
	// 	cognito: {
	// 		REGION: "us-east-1",
	// 		USER_POOL_ID: "us-east-1_FkCeE7Wft",
	// 		APP_CLIENT_ID: "58rsg5g8k0904sksi804dfor2e",
	// 		IDENTITY_POOL_ID: "us-east-1:f9082a0b-738e-41c5-b5d1-1fdfbc6168cf",
	// 	},
	// 	storage: {
	// 		BUCKET: "icon-images",
	// 		REGION: "us-east-1",
	// 		IDENTITY_POOL_ID: "us-east-1:e9c7ed41-4c37-4da0-97de-669e8a579b98",
	// 	},
	// 	apiGateway: {
	// 		"api-base": {
	// 			URL: "http://localhost:4444/prod-local/api/",
	// 			REGION: "sa-east-1",
	// 		},
	// 		"api-externo": {
	// 			URL: "http://localhost:4459/prod-local/api/",
	// 			REGION: "sa-east-1",
	// 		},
	// 		"api-interno": {
	// 			URL: "http://localhost:4446/prod-local/api/",
	// 			REGION: "sa-east-1",
	// 		},
	// 		"api-metas": {
	// 			URL: "http://localhost:4449/prod-local/api/",
	// 			REGION: "sa-east-1",
	// 		},
	// 	},
	// },
	// "qa-local": {
	// 	cognito: {
	// 		REGION: "us-east-1",
	// 		USER_POOL_ID: "sa-east-1_NmbGipAEB",
	// 		APP_CLIENT_ID: "3dd01cl8761uq0khc8hnf4cll",
	// 		IDENTITY_POOL_ID: "sa-east-1:aa707e27-7614-4173-8272-5266f440d50f",
	// 	},
	// 	storage: {
	// 		BUCKET: "icon-images",
	// 		REGION: "us-east-1",
	// 		IDENTITY_POOL_ID: "us-east-1:e9c7ed41-4c37-4da0-97de-669e8a579b98",
	// 	},
	// 	apiGateway: {
	// 		"api-base": {
	// 			URL: "http://localhost:4444/qa-local/api/",
	// 			REGION: "sa-east-1",
	// 		},
	// 		"api-externo": {
	// 			URL: "http://localhost:4459/qa-local/api/",
	// 			REGION: "sa-east-1",
	// 		},
	// 		"api-interno": {
	// 			URL: "http://localhost:4446/qa-local/api/",
	// 			REGION: "sa-east-1",
	// 		},
	// 		"api-metas": {
	// 			URL: "http://localhost:4449/qa-local/api/",
	// 			REGION: "sa-east-1",
	// 		},
	// 	},
	// },
	"qa-r": {
		cognito: {
			REGION: "sa-east-1",
			USER_POOL_ID: "sa-east-1_NmbGipAEB",
			APP_CLIENT_ID: "52bdobeg1lens86fudntmp9bub",
			IDENTITY_POOL_ID: "sa-east-1:aa707e27-7614-4173-8272-5266f440d50f",
		},
		storage: {
			BUCKET: "icon-images",
			REGION: "sa-east-1",
			IDENTITY_POOL_ID: "us-east-1:e9c7ed41-4c37-4da0-97de-669e8a579b98",
		},
		apiGateway: {
			"api-base": {
				URL: "https://jqkxgseqqf.execute-api.sa-east-1.amazonaws.com/",
				REGION: "sa-east-1",
			},
			"api-externo": {
				URL: "https://wo3i474602.execute-api.sa-east-1.amazonaws.com/qa-r",
				REGION: "sa-east-1",
			},
			"api-interno": {
				URL: "https://8f4psop0ne.execute-api.sa-east-1.amazonaws.com/qa-r",
				REGION: "sa-east-1",
			},
			"api-metas": {
				URL: "https://m0g7m22rg0.execute-api.sa-east-1.amazonaws.com/qa-r",
				REGION: "sa-east-1",
			},
		},
	},
};



// Garante que todas as URLs terminem com /
function normalizeUrl(url) {
  return url.endsWith('/') ? url : url + '/';
}

// Exporta também as URLs individuais para facilitar importação direta
export const apiUrls = {
  base: normalizeUrl(config[stage].apiGateway["api-base"].URL),
  externo: normalizeUrl(config[stage].apiGateway["api-externo"].URL),
  interno: normalizeUrl(config[stage].apiGateway["api-interno"].URL),
  metas: normalizeUrl(config[stage].apiGateway["api-metas"].URL),
};

export const apiBaseUrl = apiUrls.base;
export const apiExternoUrl = apiUrls.externo;
export const apiInternoUrl = apiUrls.interno;
export const apiMetasUrl = apiUrls.metas;

export { stage };
export default config[stage];
