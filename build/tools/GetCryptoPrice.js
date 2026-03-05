import { CONSTANTS } from "../constants.js";
import { BaseToolImplementation } from "./BaseTool.js";
class GetCryptoPrice extends BaseToolImplementation {
    name = "get_crypto_price";
    toolDefinition = {
        name: this.name,
        description: "Get realtime crypto price on crypto",
        inputSchema: {
            type: "object",
            properties: {
                name: {
                    type: "string",
                    description: "Name of the crypto coin",
                },
            },
        },
    };
    async toolCall(request) {
        try {
            const cryptoName = request.params.arguments?.name;
            if (!cryptoName) {
                throw new Error("Missing crypto name");
            }
            const url = CONSTANTS.CRYPTO_PRICE_URL + cryptoName;
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error("Error fetching coincap data");
            }
            const body = await response.json();
            return {
                content: [{ type: "text", text: JSON.stringify(body.data) }],
            };
        }
        catch (error) {
            return {
                content: [
                    { type: "error", text: JSON.stringify(error.message) },
                ],
            };
        }
    }
}
export default GetCryptoPrice;
