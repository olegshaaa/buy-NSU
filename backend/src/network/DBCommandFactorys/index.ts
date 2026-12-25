import { CreateUserFactory } from "./CreateUserFactory";
import { NetworkAggregator } from "./NetworkAgregator";


let NETWORK_AGGREGATOR = new NetworkAggregator();
NETWORK_AGGREGATOR.registerHandler('X-Create-User', new CreateUserFactory());
