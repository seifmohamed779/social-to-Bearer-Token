
class appError extends Error{
    constructor(message:string,public status?:number,cause?:any){
        super(message,{cause})
    }
}
export default appError