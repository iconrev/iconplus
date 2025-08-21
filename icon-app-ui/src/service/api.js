// import { API } from "aws-amplify";
import { apiIcon, configApiIcon,apiIconExterno,apiIconInterno,apiIconMetas } from "./api_icon";
import { stage } from "./config";


class IconAPI {
	constructor(service) {
		if (typeof service === "undefined") {
			console.trace("Empty API Service");
			debugger; // eslint-disable-line no-debugger
		}
		this.service = service;
	}

	static serviceMap = {
  		externo: configApiIcon.apiIconExterno,
  		interno: configApiIcon.apiIconInterno,
  		metas: configApiIcon.apiIconMetas
};

createUrl = (path) => {
  if (stage === "qa-local") {
    if (IconAPI.serviceMap[this.service]) {
      return IconAPI.serviceMap[this.service] + path;
    }
    return configApiIcon.baseURL + "/qa-local/api/" + path;
  }
  if (IconAPI.serviceMap[this.service]) {
    return IconAPI.serviceMap[this.service] + path;
  }
  return configApiIcon.baseURL + "/api/" + path;
};


	// createUrl = (path) => {
	// 	if (stage === "qa-local") {
	// 		// eslint-disable-next-line
	// 		if (this.service === "externo") return configApiIcon.apiIconExterno + path;
	// 		// eslint-disable-next-line
	// 		if (this.service === "interno") return configApiIcon.apiIconInterno + path;
	// 		// eslint-disable-next-line
	// 		if (this.service === "metas") return configApiIcon.apiIconMetas + path;
	// 		return configApiIcon.baseURL + "/qa-local/api/" + path;
	// 	}
	// 	return configApiIcon.baseURL + "/api/" + path;
	// 	// return this.service + "/" + path;
	// };

	post = async (path, reqData) => {
	path = path.replace(/^\//g, "");

	let url = this.createUrl(path);
	let axiosInstance = apiIcon;

	if (path.includes("externo")) {
		console.debug("Forçando instância externa pelo path");
		url = configApiIcon.baseURLexterno + "/api/" + path;
		axiosInstance = apiIconExterno;
	}

	if (path.includes("interno")) {
		console.debug("Forçando instância interna pelo path");
		url = configApiIcon.baseURLinterno + "/api/" + path;
		axiosInstance = apiIconInterno;
	}

	if (path.includes("metas") || path.includes("diretrizes")) {
		console.debug("Forçando instância meta pelo path");
		url = configApiIcon.baseURLMetas + "/api/" + path;
		axiosInstance = apiIconMetas;
	}

	return new Promise(async (resolve, reject) => {
		try {
			const data = await axiosInstance.post(url, reqData);
			resolve({ data });
		} catch (error) {
			reject(error);
		}
	});
};

put = async (path, reqData) => {
	path = path.replace(/^\//g, "");

	let url = this.createUrl(path);
	let axiosInstance = apiIcon;

	if (path.includes("externo")) {
		console.debug("Forçando instância externa pelo path");
		url = configApiIcon.baseURLexterno + "/api/" + path;
		axiosInstance = apiIconExterno;
	}

	if (path.includes("interno")) {
		console.debug("Forçando instância interna pelo path");
		url = configApiIcon.baseURLinterno + "/api/" + path;
		axiosInstance = apiIconInterno;
	}

	if (path.includes("metas") || path.includes("diretrizes")) {
		console.debug("Forçando instância meta pelo path");
		url = configApiIcon.baseURLMetas + "/api/" + path;
		axiosInstance = apiIconMetas;
	}

	return new Promise(async (resolve, reject) => {
		try {
			const data = await axiosInstance.put(url, reqData);
			resolve({ data });
		} catch (error) {
			reject(error);
		}
	});
};

get = async (path, query = null) => {
	path = path.replace(/^\//g, "");

	let url = this.createUrl(path);
	let axiosInstance = apiIcon;

	if (path.includes("externo")) {
		console.debug("Forçando instância externa pelo path");
		url = configApiIcon.baseURLexterno + "/api/" + path; // FORÇA A URL CORRETA
		axiosInstance = apiIconExterno;
	}



	if (path.includes("interno")) {
		console.debug("Forçando instância interna pelo path");
		url = configApiIcon.baseURLinterno + "/api/" + path; // FORÇA A URL CORRETA
		axiosInstance = apiIconInterno;
	}


	if (path.includes("metas") || path.includes("diretrizes")) {
		console.debug("Forçando instância meta pelo path");
		url = configApiIcon.baseURLMetas + "/api/" + path; // FORÇA A URL CORRETA
		axiosInstance = apiIconMetas;
	}

  const data = await axiosInstance.get(url, { params: query });
  return { data };
};


}

export default IconAPI;