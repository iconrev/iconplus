import IconAPI from "./api";

class ApiBase_Externo extends IconAPI {
	constructor() {
		super('https://wo3i474602.execute-api.sa-east-1.amazonaws.com/qa-r');
	}
}

export default ApiBase_Externo;
