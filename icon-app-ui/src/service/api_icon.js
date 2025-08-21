import axios from "axios";
import { stage } from "./config";
import { LocalStorageService } from "./localStorageService";
import userService from "./UserService";

const configs = {
	prod: {
		baseURL: "https://api.simbiose.omie.com.br",
	},
	"qa-r": {
		baseURL: "https://jqkxgseqqf.execute-api.sa-east-1.amazonaws.com/qa-r",
		baseURLexterno: "https://wo3i474602.execute-api.sa-east-1.amazonaws.com/qa-r",
		baseURLinterno: "https://8f4psop0ne.execute-api.sa-east-1.amazonaws.com/qa-r",
		baseURLMetas: "https://m0g7m22rg0.execute-api.sa-east-1.amazonaws.com/qa-r",
	},
	"qa-local": {
		baseURL: "http://localhost:4444",
		baseURLexterno: "http://localhost:4459",
		baseURLinterno: "http://localhost:4446",
		baseURLmetas: "http://localhost:4449",
	},
};


const configApiIcon = configs[stage];


// Instância principal original (NÃO ALTERAR)
const apiIcon = axios.create({ baseURL: configApiIcon.baseURL });

// Instâncias adicionais para externo/interno/metas (sem alterar o fluxo principal)
const apiIconExterno = axios.create({ baseURL: 'https://wo3i474602.execute-api.sa-east-1.amazonaws.com/qa-r'});
const apiIconInterno = axios.create({ baseURL: 'https://8f4psop0ne.execute-api.sa-east-1.amazonaws.com/qa-r'});
const apiIconMetas = axios.create({ baseURL: 'https://m0g7m22rg0.execute-api.sa-east-1.amazonaws.com/qa-r'});
// const apiIconMetas = axios.create({ baseURL: configApiIcon.baseURLmetas || configApiIcon.baseURL });

// Interceptors do fluxo principal
apiIconMetas.interceptors.request.use(
	async (config) => {
		const token = LocalStorageService.getAccessToken();
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error) => Promise.reject(error)
);

apiIconMetas.interceptors.response.use(
	function (response) {
		return response.data;
	},
	async function (error) {
		console.error(error);
		if (!error.response) {
			try {
				console.error(error.toJSON());
			} catch (errorCatch) {
				console.error(error);
				console.error(errorCatch);
			}
			return Promise.reject({
				data: {
					status: "gateway_timeout",
					message:
						"Não foi possível carregar os dados. Tente novamente mais tarde.",
				},
			});
		}

		const originalRequest = error.config;
		const status = error.response.status;

		if (status === 502) {
			try {
				console.error(error.toJSON());
			} catch (errorCatch) {
				console.error(error);
				console.error(errorCatch);
			}
			return Promise.reject({
				data: {
					status: "bad_gateway",
					message:
						"Não foi possível carregar os dados. Tente novamente mais tarde.",
				},
			});
		}

		if (status === 401) {
			if (
				originalRequest._retry ||
				originalRequest.url.includes("refreshToken")
			) {
				userService.doLogout();
				window.location = "/";
				return Promise.reject(error);
			}

			console.error(`Status: ${status} - ${error.response.data.message}`);

			if (originalRequest.url.includes("refresh-token")) {
				return Promise.reject(error);
			}
			originalRequest._retry = true;

			const refreshToken = LocalStorageService.getRefreshToken();

			if (refreshToken) {
				await getNewToken(refreshToken)
					.then((response) => {
						const credentials = response["AuthenticationResult"];
						if (credentials) {
							LocalStorageService.setToken(credentials["AccessToken"]);
							LocalStorageService.setRefreshToken(credentials["RefreshToken"]);
						}
						return apiIcon(originalRequest);
					})
					.catch((error) => {
						console.error(error);
					});
			}
		}

		return Promise.reject(error);
	}
);
apiIcon.interceptors.request.use(
	async (config) => {
		const token = LocalStorageService.getAccessToken();
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error) => Promise.reject(error)
);

apiIcon.interceptors.response.use(
	function (response) {
		return response.data;
	},
	async function (error) {
		console.error(error);
		if (!error.response) {
			try {
				console.error(error.toJSON());
			} catch (errorCatch) {
				console.error(error);
				console.error(errorCatch);
			}
			return Promise.reject({
				data: {
					status: "gateway_timeout",
					message:
						"Não foi possível carregar os dados. Tente novamente mais tarde.",
				},
			});
		}

		const originalRequest = error.config;
		const status = error.response.status;

		if (status === 502) {
			try {
				console.error(error.toJSON());
			} catch (errorCatch) {
				console.error(error);
				console.error(errorCatch);
			}
			return Promise.reject({
				data: {
					status: "bad_gateway",
					message:
						"Não foi possível carregar os dados. Tente novamente mais tarde.",
				},
			});
		}

		if (status === 401) {
			if (
				originalRequest._retry ||
				originalRequest.url.includes("refreshToken")
			) {
				userService.doLogout();
				window.location = "/";
				return Promise.reject(error);
			}

			console.error(`Status: ${status} - ${error.response.data.message}`);

			if (originalRequest.url.includes("refresh-token")) {
				return Promise.reject(error);
			}
			originalRequest._retry = true;

			const refreshToken = LocalStorageService.getRefreshToken();

			if (refreshToken) {
				await getNewToken(refreshToken)
					.then((response) => {
						const credentials = response["AuthenticationResult"];
						if (credentials) {
							LocalStorageService.setToken(credentials["AccessToken"]);
							LocalStorageService.setRefreshToken(credentials["RefreshToken"]);
						}
						return apiIcon(originalRequest);
					})
					.catch((error) => {
						console.error(error);
					});
			}
		}

		return Promise.reject(error);
	}
);
apiIconExterno.interceptors.request.use(
	async (config) => {
		const token = LocalStorageService.getAccessToken();
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error) => Promise.reject(error)
);

apiIconExterno.interceptors.response.use(
	function (response) {
		return response.data;
	},
	async function (error) {
		console.error(error);
		if (!error.response) {
			try {
				console.error(error.toJSON());
			} catch (errorCatch) {
				console.error(error);
				console.error(errorCatch);
			}
			return Promise.reject({
				data: {
					status: "gateway_timeout",
					message:
						"Não foi possível carregar os dados. Tente novamente mais tarde.",
				},
			});
		}

		const originalRequest = error.config;
		const status = error.response.status;

		if (status === 502) {
			try {
				console.error(error.toJSON());
			} catch (errorCatch) {
				console.error(error);
				console.error(errorCatch);
			}
			return Promise.reject({
				data: {
					status: "bad_gateway",
					message:
						"Não foi possível carregar os dados. Tente novamente mais tarde.",
				},
			});
		}

		if (status === 401) {
			if (
				originalRequest._retry ||
				originalRequest.url.includes("refreshToken")
			) {
				userService.doLogout();
				window.location = "/";
				return Promise.reject(error);
			}

			console.error(`Status: ${status} - ${error.response.data.message}`);

			if (originalRequest.url.includes("refresh-token")) {
				return Promise.reject(error);
			}
			originalRequest._retry = true;

			const refreshToken = LocalStorageService.getRefreshToken();

			if (refreshToken) {
				await getNewToken(refreshToken)
					.then((response) => {
						const credentials = response["AuthenticationResult"];
						if (credentials) {
							LocalStorageService.setToken(credentials["AccessToken"]);
							LocalStorageService.setRefreshToken(credentials["RefreshToken"]);
						}
						return apiIcon(originalRequest);
					})
					.catch((error) => {
						console.error(error);
					});
			}
		}

		return Promise.reject(error);
	}
);


apiIconInterno.interceptors.request.use(
	async (config) => {
		const token = LocalStorageService.getAccessToken();
		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}
		return config;
	},
	(error) => Promise.reject(error)
);

apiIconInterno.interceptors.response.use(
	function (response) {
		return response.data;
	},
	async function (error) {
		console.error(error);
		if (!error.response) {
			try {
				console.error(error.toJSON());
			} catch (errorCatch) {
				console.error(error);
				console.error(errorCatch);
			}
			return Promise.reject({
				data: {
					status: "gateway_timeout",
					message:
						"Não foi possível carregar os dados. Tente novamente mais tarde.",
				},
			});
		}

		const originalRequest = error.config;
		const status = error.response.status;

		if (status === 502) {
			try {
				console.error(error.toJSON());
			} catch (errorCatch) {
				console.error(error);
				console.error(errorCatch);
			}
			return Promise.reject({
				data: {
					status: "bad_gateway",
					message:
						"Não foi possível carregar os dados. Tente novamente mais tarde.",
				},
			});
		}

		if (status === 401) {
			if (
				originalRequest._retry ||
				originalRequest.url.includes("refreshToken")
			) {
				userService.doLogout();
				window.location = "/";
				return Promise.reject(error);
			}

			console.error(`Status: ${status} - ${error.response.data.message}`);

			if (originalRequest.url.includes("refresh-token")) {
				return Promise.reject(error);
			}
			originalRequest._retry = true;

			const refreshToken = LocalStorageService.getRefreshToken();

			if (refreshToken) {
				await getNewToken(refreshToken)
					.then((response) => {
						const credentials = response["AuthenticationResult"];
						if (credentials) {
							LocalStorageService.setToken(credentials["AccessToken"]);
							LocalStorageService.setRefreshToken(credentials["RefreshToken"]);
						}
						return apiIcon(originalRequest);
					})
					.catch((error) => {
						console.error(error);
					});
			}
		}

		return Promise.reject(error);
	}
);

// Instâncias adicionais para externo/interno/metas (sem alterar o fluxo principal)
// const apiIconExterno = axios.create({ baseURL: configApiIcon.baseURLexterno || configApiIcon.baseURL });
// const apiIconInterno = axios.create({ baseURL: configApiIcon.baseURLinterno || configApiIcon.baseURL });
// const apiIconMetas = axios.create({ baseURL: configApiIcon.baseURLmetas || configApiIcon.baseURL });

// Exemplo de uso:
// import { apiIconExterno, apiIconInterno, apiIconMetas } from './api_icon';
// apiIconExterno.get('endpoint');
// apiIconInterno.post('endpoint', dados);
// apiIconMetas.put('endpoint', dados);

function getUrlRefreshTokenStage() {
	if (stage === "qa-local")
		return "qa-local/api/cadastros/usuarios/refreshToken";
	return "service-base/api/cadastros/usuarios/refreshToken";
}

async function getNewToken(refreshToken) {
	const url = getUrlRefreshTokenStage();
	const payload = {
		refreshToken: refreshToken,
	};
	// Usa o fluxo principal para refresh token
	return apiIcon.post(url, payload);
}

// Exporta as instâncias para uso conforme o serviço desejado
export { configApiIcon, apiIcon, apiIconExterno, apiIconInterno, apiIconMetas};