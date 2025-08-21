import IconAPI from "./api";

class ApiBase extends IconAPI {
	constructor() {
		super("https://8f4psop0ne.execute-api.sa-east-1.amazonaws.com/qa-r");
	}
}

export default ApiBase;
