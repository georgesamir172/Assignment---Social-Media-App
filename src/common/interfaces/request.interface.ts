import { IUser } from "./user.interface.js";

declare module "express"{
    interface Request{
        user:IUser
    }
}