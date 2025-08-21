import IconAPI from "./api";

class ApiBase extends IconAPI {
	constructor() {
		super("https://m0g7m22rg0.execute-api.sa-east-1.amazonaws.com/qa-r");
	}
}

export default ApiBase;
