
import {
  apiIconDefault,
  apiIconExterno,
  apiIconInterno,
  apiIconMetas,
  configApiIcon,
} from "./api_icon";
import { stage } from "./config";

class IconAPI {
  constructor(service) {
	if (typeof service === "undefined") {
	  console.trace("Empty API Service");
	  debugger; // eslint-disable-line no-debugger
	}
	this.service = service;
	this.apiInstance = this.getApiInstance(service);
  }

  getApiInstance(service) {
	switch (service) {
	  case "externo":
		return apiIconExterno;
	  case "interno":
		return apiIconInterno;
	  case "metas":
		return apiIconMetas;
	  default:
		return apiIconDefault;
	}
  }

  post = async (path, reqData) => {
	path = path.replace(/^\/+/, "");
	const data = await this.apiInstance.post(path, reqData);
	return { data };
  };

  put = async (path, reqData) => {
	path = path.replace(/^\/+/, "");
	const data = await this.apiInstance.put(path, reqData);
	return { data };
  };

  get = async (path, query = null) => {
	path = path.replace(/^\/+/, "");
	const data = await this.apiInstance.get(path, { params: query });
	return { data };
  };
}

export default IconAPI;
