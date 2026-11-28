import appError from "./error.types.js";

export class BadReq extends appError{
    constructor(message:string="Bad requset",cause?:any)
{
    super(message,404,cause)
}
}
export class notFoundExc extends appError{
    constructor(message:string="Not found",cause?:any)
{
    super(message,405,cause)
}
}
export class unAuthorizedException extends appError{
    constructor(message:string="unAuthorized",cause?:any)
{
    super(message,401,cause)
}
}
export class conflictException extends appError{
    constructor(message:string="conflict",cause?:any)
{
    super(message,409,cause)
}
}