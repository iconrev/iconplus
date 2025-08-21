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

		const url = this.createUrl(path);

		return new Promise(async (resolve, reject) => {
			try {
				const data = await apiIcon.post(url, reqData);
				resolve({
					data: data,
				});
			} catch (error) {
				reject(error);
			}
		});
	};

	put = async (path, reqData) => {
		path = path.replace(/^\//g, "");

		return new Promise(async (resolve, reject) => {
			try {
				const data = await apiIcon.put(this.createUrl(path), reqData);
				resolve({
					data: data,
				});
			} catch (error) {
				reject(error);
			}
		});
	};

	get = async (path, query = null) => {
		path = path.replace(/^\//g, "");

		return new Promise(async (resolve, reject) => {
			try {
				const data = await apiIcon.get(this.createUrl(path), { params: query });
				resolve({
					data: data,
				});
			} catch (error) {
				reject(error);
			}
		});
	};
}

export default IconAPI;
