import { CreateUserFactory } from "./CreateUserFactory";
import { NetworkAggregator } from "./NetworkAgregator";
import { CommandName } from "../DBCommandToken";
import { ICommandFactory } from "./ICommandFactory";
import { CreateAdFactory } from "./CreateAdFactory";
import { CreateAdWithAutoIdFactory } from "./CreateAdWithAutoIdFactory";
import { CreateUserWithAutoIdFactory } from "./CreateUserWithAutoIdFactory";
import { DeleteAdFactory } from "./DeleteAdFactory";
import { DeleteUserFactory } from "./DeleteUserFactory";
import { FindAdByIdFactory } from "./FindAdByIdFactory";
import { FindUserByUsernameFactory } from "./FindUserByUsernameFactory";
import { FindUserByIdFactory } from "./FindUserByIdFactory";


const factoriesMap: Record<CommandName, ICommandFactory> = {
    [CommandName.CreateAd]: new CreateAdFactory(),
    [CommandName.CreateAdWithAutoId]: new CreateAdWithAutoIdFactory(),
    [CommandName.CreateUser]: new CreateUserFactory(),
    [CommandName.CreateUserWithAutoId]: new CreateUserWithAutoIdFactory(),
    [CommandName.DeleteAd]: new DeleteAdFactory(),
    [CommandName.DeleteUser]: new DeleteUserFactory(),
    [CommandName.FindAdById]: new FindAdByIdFactory(),
    [CommandName.FindUserById]: new FindUserByIdFactory(),
    [CommandName.FindUserByUsername]: new FindUserByUsernameFactory()
    };

export const NETWORK_AGGREGATOR: NetworkAggregator = new NetworkAggregator(factoriesMap);