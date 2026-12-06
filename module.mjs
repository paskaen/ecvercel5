// @ts-check
import { appRoot } from "@prisma/composer";
import nzwsJsService from "./service.mjs";

export default appRoot("pask", ({ provision }) => {
  provision(nzwsJsService, { id: "nzwsjs" });
});
